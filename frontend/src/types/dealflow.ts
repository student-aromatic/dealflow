export interface OfferItem {
  title: string;
  description?: string;
  quantity: string;
  quantity_value: number;
  quantity_unit: string;
  min_order: number;
  min_order_unit: string;
  price_min: number | null;
  price_max: number | null;
  price_unit: string;
  price_range_label: string;
  regions: string[];
  certifications: string[];
  category_tags: string[];
  is_spare_capacity?: boolean;
}

export interface NeedItem {
  title: string;
  description?: string;
  quantity: string;
  quantity_value: number;
  quantity_unit: string;
  budget_min: number | null;
  budget_max: number | null;
  budget_unit: string;
  budget_range: string;
  required_certifications: string[];
  delivery_region: string;
  delivery_regions: string[];
  category_tags: string[];
}

export interface Company {
  id: string;
  name: string;
  city: string;
  state: string;
  state_code: string;
  industry: string;
  description: string;
  certifications: string[];
  employees: number;
  years_active: number;
  verified: boolean;
  profile_completeness: number;
  website?: string;
  contact_email?: string;
  trustScore?: number;
  offers: OfferItem[];
  needs: NeedItem[];
}

export interface ConstraintBadge {
  type: string;
  code?: string;
  label: string;
  detail: string;
}

export interface ScoreBreakdown {
  semanticFit: number;
  semanticMax: number;
  budgetOverlap: number;
  budgetMax: number;
  regionMatch: number;
  regionMax: number;
  certificationMatch: number;
  certificationMax: number;
  trustWeight: number;
  trustMax: number;
  reciprocalBonus: number;
  reciprocalMax: number;
}

export interface MatchRecord {
  matchId: string;
  matchType: "need" | "capacity";
  company: {
    id: string;
    name: string;
    city: string;
    state: string;
    state_code: string;
    industry: string;
    description: string;
    certifications: string[];
    employees: number;
    years_active: number;
    verified: boolean;
    website?: string;
  };
  trustScore: number;
  matchScore: number;
  whyMatched: string;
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
  budgetAlignment: {
    score: number;
    status: "aligned" | "stretch" | "above" | "negotiable";
    label: string;
  };
  passedConstraints: ConstraintBadge[];
  failedReasons: ConstraintBadge[];
  scoreBreakdown: ScoreBreakdown;
  reciprocal: boolean;
}

export interface MatchResponse {
  activeCompanyId: string;
  activeCompanyName: string;
  latencyMs: number;
  storage: string;
  summary: {
    qualifiedMatches: number;
    capacityMatches: number;
    excludedCount: number;
    avgMatchScore: number;
    totalEvaluated: number;
  };
  needMatches: MatchRecord[];
  capacityMatches: MatchRecord[];
  excludedMatches: MatchRecord[];
}

export interface ConnectionRecord {
  id: string;
  fromCompanyId: string;
  fromCompanyName: string;
  fromLocation: string;
  toCompanyId: string;
  toCompanyName: string;
  toLocation: string;
  matchType: "need" | "capacity";
  matchScore: number;
  matchReason: string;
  matchedItem: string;
  passedConstraints: string[];
  message: string;
  status: "Requested" | "In Discussion" | "Closed";
  createdAt?: string;
  updatedAt?: string;
}

export interface IntakeParseResponse {
  offers: OfferItem[];
  needs: NeedItem[];
  confidence: number;
  parser_mode: string;
  detected_entities: number;
}

export interface MetricsResponse {
  timestamp: string;
  storage: string;
  datasetSize: number;
  totalQueries: number;
  totalReturnedMatches: number;
  constraintViolations: number;
  constraintAccuracy: number;
  timeToFirstMatchMs: number;
  avgLatencyMs: number;
  extractionAccuracy: number;
  queryResults: Array<{
    id: string;
    label: string;
    companyName: string;
    qualifiedCount: number;
    capacityCount: number;
    excludedCount: number;
    latencyMs: number;
    constraintPass: boolean;
    topMatchCheck: boolean;
    extractionScore: number;
    topMatchName: string;
  }>;
}
