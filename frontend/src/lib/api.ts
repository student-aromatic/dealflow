import type {
  Company,
  ConnectionRecord,
  IntakeParseResponse,
  MatchResponse,
  MetricsResponse,
  NeedItem,
  OfferItem,
} from "@/types/dealflow";

function getApiBase(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
  if (configured) return configured;
  if (
    typeof window !== "undefined" &&
    window.location.hostname.endsWith(".vercel.app")
  ) {
    return "https://dealflow-mauve-gamma.vercel.app";
  }
  return "http://localhost:5000";
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${getApiBase()}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    let message = `API error ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.error) message = errBody.error;
    } catch {
      // ignore json parse error
    }
    throw new Error(message);
  }

  return res.json();
}

export async function fetchCompanies(): Promise<{
  storage: string;
  count: number;
  companies: Company[];
}> {
  return apiFetch("/api/companies");
}

export async function fetchCompany(id: string): Promise<Company> {
  return apiFetch(`/api/companies/${encodeURIComponent(id)}`);
}

export async function updateCompanyProfile(
  id: string,
  payload: { offers: OfferItem[]; needs: NeedItem[] }
): Promise<{ ok: boolean; company: Company }> {
  return apiFetch(`/api/companies/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function parseIntake(text: string): Promise<IntakeParseResponse> {
  return apiFetch("/api/intake/parse", {
    method: "POST",
    body: JSON.stringify({ text }),
  });
}

export async function fetchMatches(
  companyId: string,
  filters?: Record<string, string>
): Promise<MatchResponse> {
  const params = new URLSearchParams();
  if (filters) {
    Object.entries(filters).forEach(([k, v]) => {
      if (v && v !== "ALL") params.set(k, v);
    });
  }
  const qs = params.toString();
  return apiFetch(`/api/matches/${encodeURIComponent(companyId)}${qs ? `?${qs}` : ""}`);
}

export async function generateIntro(payload: {
  fromCompanyId: string;
  toCompanyId: string;
  matchType: "need" | "capacity";
  requirement: {
    title: string;
    quantity: string;
    budget: string;
    certifications: string[];
    region: string;
  };
  capability: {
    title: string;
    quantity: string;
    minOrder: string;
    price: string;
    certifications: string[];
    regions: string[];
  };
}): Promise<{ message: string }> {
  return apiFetch("/api/intro/generate", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fetchConnections(companyId: string): Promise<{
  incoming: ConnectionRecord[];
  sent: ConnectionRecord[];
  all: ConnectionRecord[];
}> {
  return apiFetch(`/api/connections?companyId=${encodeURIComponent(companyId)}`);
}

export async function createConnectionRequest(payload: {
  fromCompanyId: string;
  toCompanyId: string;
  matchType: "need" | "capacity";
  matchScore: number;
  matchReason: string;
  matchedItem: string;
  passedConstraints: string[];
  message: string;
}): Promise<{ ok: boolean; connection: ConnectionRecord }> {
  return apiFetch("/api/connections", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateConnectionStatus(
  id: string,
  status: "Requested" | "In Discussion" | "Closed"
): Promise<{ ok: boolean; connection: ConnectionRecord }> {
  return apiFetch(`/api/connections/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function fetchMetrics(): Promise<MetricsResponse> {
  return apiFetch("/api/metrics");
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
  defaultCompanyId: string;
  expiresAt?: string;
}

export async function loginRequest(
  email: string,
  password: string
): Promise<{ ok: boolean; token: string; user: AuthUser; expiresAt: string }> {
  return apiFetch("/api/auth/login", {
    method: "POST",
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
}

export async function fetchCurrentUser(
  token?: string | null
): Promise<{ ok: boolean; user: AuthUser }> {
  return apiFetch("/api/auth/me", {
    credentials: "include",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
}

export async function logoutRequest(token?: string | null): Promise<{ ok: boolean }> {
  return apiFetch("/api/auth/logout", {
    method: "POST",
    credentials: "include",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
}
