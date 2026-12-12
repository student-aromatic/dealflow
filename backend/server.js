require('dotenv').config();
const express = require('express');
const cors = require('cors');
const {
  initStore,
  getStorageMode,
  getAllCompanies,
  getCompanyById,
  updateCompanyById,
  getConnectionsForCompany,
  createConnection,
  updateConnectionStatus
} = require('./data/store');
const { parseIntakeText } = require('./services/intakeParser');
const { runMatchingEngine, computeTrustScore } = require('./services/matchingEngine');
const { generateIntroMessage } = require('./services/introGenerator');
const { runMetricsBenchmark } = require('./services/metricsBenchmark');
const {
  SESSION_COOKIE,
  SESSION_TTL_MS,
  authenticateCredentials,
  getAuthenticatedUser,
  revokeSession
} = require('./services/authService');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: true,
    credentials: true
  })
);
app.use(express.json({ limit: '2mb' }));

// Ensure store is initialized before handling requests (crucial on Vercel serverless cold starts)
let storeInitPromise = null;
function ensureStoreReady() {
  if (!storeInitPromise) {
    storeInitPromise = initStore();
  }
  return storeInitPromise;
}

app.use(async (_req, _res, next) => {
  await ensureStoreReady();
  next();
});

// Root route
app.get('/', async (_req, res) => {
  const companies = await getAllCompanies();
  res.json({
    ok: true,
    service: 'DealFlow B2B Matchmaking API',
    storage: getStorageMode(),
    companiesCount: companies.length,
    endpoints: [
      'GET /api/health',
      'POST /api/auth/login',
      'GET /api/companies',
      'GET /api/matches/:companyId',
      'GET /api/connections',
      'GET /api/metrics'
    ]
  });
});

// Health check
app.get('/api/health', async (_req, res) => {
  const companies = await getAllCompanies();
  res.json({
    ok: true,
    service: 'DealFlow API',
    storage: getStorageMode(),
    companiesCount: companies.length,
    timestamp: new Date().toISOString()
  });
});

// Secure Auth Routes (scrypt salted hashes + HMAC-SHA256 sessions)
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  const clientIp = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'local';
  const result = authenticateCredentials(email, password, String(clientIp));
  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }

  const isProd = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';
  res.cookie(SESSION_COOKIE, result.token, {
    httpOnly: true,
    sameSite: isProd ? 'none' : 'lax',
    secure: isProd,
    maxAge: SESSION_TTL_MS,
    path: '/'
  });

  res.json({
    ok: true,
    token: result.token,
    user: result.user,
    expiresAt: result.expiresAt
  });
});

app.get('/api/auth/me', (req, res) => {
  const user = getAuthenticatedUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  res.json({ ok: true, user });
});

app.post('/api/auth/logout', (req, res) => {
  revokeSession(req);
  res.clearCookie(SESSION_COOKIE, { path: '/' });
  res.json({ ok: true });
});

// List all companies (compact + full data)
app.get('/api/companies', async (req, res) => {
  try {
    let companies = await getAllCompanies();
    const { q, industry, state } = req.query;

    if (industry && industry !== 'ALL') {
      companies = companies.filter((c) => c.industry === industry);
    }
    if (state && state !== 'ALL') {
      companies = companies.filter((c) => c.state === state);
    }
    if (q) {
      const needle = String(q).toLowerCase();
      companies = companies.filter((c) =>
        `${c.name} ${c.city} ${c.state} ${c.industry}`.toLowerCase().includes(needle)
      );
    }

    const enriched = companies.map((c) => ({
      ...c,
      trustScore: computeTrustScore(c)
    }));

    res.json({
      storage: getStorageMode(),
      count: enriched.length,
      companies: enriched
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Single company profile
app.get('/api/companies/:id', async (req, res) => {
  try {
    const company = await getCompanyById(req.params.id);
    if (!company) return res.status(404).json({ error: 'Company not found' });
    res.json({ ...company, trustScore: computeTrustScore(company) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Save parsed profile (offers/needs) back to company
app.put('/api/companies/:id', async (req, res) => {
  try {
    const { offers, needs, description } = req.body || {};
    const patch = {};
    if (Array.isArray(offers)) patch.offers = offers;
    if (Array.isArray(needs)) patch.needs = needs;
    if (typeof description === 'string') patch.description = description;

    const updated = await updateCompanyById(req.params.id, patch);
    if (!updated) return res.status(404).json({ error: 'Company not found' });

    res.json({
      ok: true,
      company: { ...updated, trustScore: computeTrustScore(updated) }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Smart Intake Parser
app.post('/api/intake/parse', async (req, res) => {
  try {
    const { text } = req.body || {};
    const parsed = await parseIntakeText(text || '');
    res.json(parsed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Inspectable two-sided matching engine
app.get('/api/matches/:companyId', async (req, res) => {
  try {
    const activeCompany = await getCompanyById(req.params.companyId);
    if (!activeCompany) return res.status(404).json({ error: 'Company not found' });

    const allCompanies = await getAllCompanies();
    const filters = {
      state: req.query.state,
      industry: req.query.industry,
      size: req.query.size,
      maxBudget: req.query.maxBudget,
      cert: req.query.cert,
      q: req.query.q
    };

    const result = runMatchingEngine(activeCompany, allCompanies, filters);
    res.json({
      ...result,
      storage: getStorageMode()
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Editable AI intro generator
app.post('/api/intro/generate', async (req, res) => {
  try {
    const { fromCompanyId, toCompanyId, matchType, requirement, capability } = req.body || {};
    const fromCompany = await getCompanyById(fromCompanyId);
    const toCompany = await getCompanyById(toCompanyId);

    if (!fromCompany || !toCompany) {
      return res.status(404).json({ error: 'Company not found' });
    }

    const message = generateIntroMessage({
      fromCompany,
      toCompany,
      matchType: matchType || 'need',
      requirement,
      capability
    });

    res.json({ message });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Connections / Deal Pipeline
app.get('/api/connections', async (req, res) => {
  try {
    const companyId = req.query.companyId ? String(req.query.companyId) : '';
    const all = await getConnectionsForCompany(companyId);

    const incoming = companyId ? all.filter((c) => c.toCompanyId === companyId) : [];
    const sent = companyId ? all.filter((c) => c.fromCompanyId === companyId) : all;

    res.json({
      incoming,
      sent,
      all
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/connections', async (req, res) => {
  try {
    const payload = req.body || {};
    if (!payload.fromCompanyId || !payload.toCompanyId || !payload.message) {
      return res.status(400).json({ error: 'fromCompanyId, toCompanyId, and message are required' });
    }

    const fromCompany = await getCompanyById(payload.fromCompanyId);
    const toCompany = await getCompanyById(payload.toCompanyId);
    if (!fromCompany || !toCompany) {
      return res.status(404).json({ error: 'Referenced company not found' });
    }

    const created = await createConnection({
      fromCompanyId: fromCompany.id,
      fromCompanyName: fromCompany.name,
      fromLocation: `${fromCompany.city}, ${fromCompany.state_code}`,
      toCompanyId: toCompany.id,
      toCompanyName: toCompany.name,
      toLocation: `${toCompany.city}, ${toCompany.state_code}`,
      matchType: payload.matchType || 'need',
      matchScore: payload.matchScore || 0,
      matchReason: payload.matchReason || 'Qualified B2B match',
      matchedItem: payload.matchedItem || '',
      passedConstraints: payload.passedConstraints || [],
      message: payload.message,
      status: 'Requested'
    });

    res.status(201).json({ ok: true, connection: created });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/connections/:id', async (req, res) => {
  try {
    const { status } = req.body || {};
    if (!['Requested', 'In Discussion', 'Closed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const updated = await updateConnectionStatus(req.params.id, status);
    if (!updated) return res.status(404).json({ error: 'Connection not found' });
    res.json({ ok: true, connection: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Live 20-query Judge Verification & Transparency Benchmark
app.get('/api/metrics', async (_req, res) => {
  try {
    const companies = await getAllCompanies();
    const metrics = runMetricsBenchmark(companies);
    res.json({
      ...metrics,
      storage: getStorageMode()
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

if (require.main === module) {
  ensureStoreReady().then(() => {
    app.listen(PORT, () => {
      console.log(`[DealFlow] API listening on http://localhost:${PORT} (mode: ${getStorageMode()})`);
    });
  });
}

module.exports = app;
