const crypto = require('crypto');

const SESSION_COOKIE = 'dealflow_session';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours
const MAX_ATTEMPTS = 8;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

// Read signing secret from env or generate a strong CSPRNG secret per boot
const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

// Active server-side session allowlist (enables immediate logout revocation)
const activeSessions = new Map();
// Per-IP failed login rate-limit tracker
const failedAttempts = new Map();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!password || !storedHash || !storedHash.includes(':')) return false;
  const [salt, originalHex] = storedHash.split(':');
  const derivedBuf = crypto.scryptSync(String(password), salt, 64);
  const originalBuf = Buffer.from(originalHex, 'hex');
  if (derivedBuf.length !== originalBuf.length) return false;
  return crypto.timingSafeEqual(derivedBuf, originalBuf);
}

// Seeded secure accounts (passwords hashed with salted scrypt at boot)
const USERS = [
  {
    id: 'u-demo-01',
    email: 'demo@dealflow.in',
    name: 'Aarav Sharma',
    role: 'Workspace Admin',
    defaultCompanyId: 'c001',
    passwordHash: hashPassword(process.env.DEMO_PASSWORD || 'DealFlow@2026')
  },
  {
    id: 'u-judge-01',
    email: 'judge@dealflow.in',
    name: 'Hackathon Judge',
    role: 'Evaluator',
    defaultCompanyId: 'c001',
    passwordHash: hashPassword(process.env.JUDGE_PASSWORD || 'Judge@2026')
  }
];

function checkRateLimit(key) {
  const now = Date.now();
  const entry = failedAttempts.get(key);
  if (!entry) return { allowed: true, remaining: MAX_ATTEMPTS };
  if (now > entry.resetAt) {
    failedAttempts.delete(key);
    return { allowed: true, remaining: MAX_ATTEMPTS };
  }
  if (entry.count >= MAX_ATTEMPTS) {
    const retryAfterSec = Math.ceil((entry.resetAt - now) / 1000);
    return { allowed: false, retryAfterSec };
  }
  return { allowed: true, remaining: MAX_ATTEMPTS - entry.count };
}

function recordFailure(key) {
  const now = Date.now();
  const entry = failedAttempts.get(key);
  if (!entry || now > entry.resetAt) {
    failedAttempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearFailures(key) {
  failedAttempts.delete(key);
}

function signPayload(payloadObj) {
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');
  return `${payloadB64}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payloadB64, sigB64] = token.split('.');
  if (!payloadB64 || !sigB64) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');

  const actualBuf = Buffer.from(sigB64);
  const expectedBuf = Buffer.from(expectedSig);
  if (actualBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(actualBuf, expectedBuf)) return null;

  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!payload.jti || !payload.exp || Date.now() > payload.exp) {
      if (payload.jti) activeSessions.delete(payload.jti);
      return null;
    }
    if (!activeSessions.has(payload.jti)) return null;
    return payload;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader) {
  const map = {};
  if (!cookieHeader) return map;
  cookieHeader.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx === -1) return;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    map[k] = decodeURIComponent(v);
  });
  return map;
}

function extractToken(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookies = parseCookies(req.headers.cookie);
  return cookies[SESSION_COOKIE] || null;
}

function authenticateCredentials(email, password, clientIp) {
  const limitKey = clientIp || 'unknown';
  const rate = checkRateLimit(limitKey);
  if (!rate.allowed) {
    return {
      ok: false,
      status: 429,
      error: `Too many failed attempts. Try again in ${rate.retryAfterSec}s.`
    };
  }

  const normalizedEmail = String(email || '').trim().toLowerCase();
  const user = USERS.find((u) => u.email.toLowerCase() === normalizedEmail);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    recordFailure(limitKey);
    return {
      ok: false,
      status: 401,
      error: 'Invalid email or password.'
    };
  }

  clearFailures(limitKey);

  const now = Date.now();
  const jti = crypto.randomBytes(16).toString('hex');
  const exp = now + SESSION_TTL_MS;
  const payload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    defaultCompanyId: user.defaultCompanyId,
    jti,
    iat: now,
    exp
  };

  activeSessions.set(jti, { userId: user.id, exp });
  const token = signPayload(payload);

  return {
    ok: true,
    token,
    expiresAt: new Date(exp).toISOString(),
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      defaultCompanyId: user.defaultCompanyId
    }
  };
}

function getAuthenticatedUser(req) {
  const token = extractToken(req);
  const payload = verifyToken(token);
  if (!payload) return null;
  return {
    id: payload.sub,
    email: payload.email,
    name: payload.name,
    role: payload.role,
    defaultCompanyId: payload.defaultCompanyId,
    expiresAt: new Date(payload.exp).toISOString()
  };
}

function revokeSession(req) {
  const token = extractToken(req);
  const payload = verifyToken(token);
  if (payload?.jti) {
    activeSessions.delete(payload.jti);
  }
}

module.exports = {
  SESSION_COOKIE,
  SESSION_TTL_MS,
  authenticateCredentials,
  getAuthenticatedUser,
  revokeSession
};
