/**
 * Inspectable, two-sided B2B matching engine for DealFlow.
 * Hard constraints strictly EXCLUDE non-matching suppliers/buyers.
 */

const SYNONYM_CLUSTERS = [
  {
    concept: 'flexible_pouches',
    terms: [
      'pouch',
      'pouches',
      'printed pouches',
      'food-grade pouches',
      'food-grade printed pouches',
      'food-safe printed pouches',
      'flexible laminate pouches',
      'laminate pouches',
      'stand-up pouches',
      'sachets',
      'flexible packaging',
      'rotogravure'
    ]
  },
  {
    concept: 'namkeen_contract_mfg',
    terms: [
      'namkeen',
      'fried snacks',
      'fried snack line',
      'savory snacks',
      'snacks',
      'contract manufacturing',
      'contract manufacturer',
      'private-label',
      'co-packing',
      'snack brand',
      'packaged snacks',
      'packaged snack brands'
    ]
  },
  {
    concept: 'bopp_films',
    terms: ['bopp', 'bopp film', 'pet film', 'cpp film', 'packaging film', 'films', 'laminate film']
  },
  {
    concept: 'fleet_saas',
    terms: [
      'fleet tracking',
      'route optimisation',
      'route optimization',
      'telematics',
      'logistics saas',
      'gps tracking',
      'tracking software'
    ]
  },
  {
    concept: 'ptl_freight',
    terms: ['ptl freight', 'part-truckload', 'freight', 'cold chain', 'refrigerated transport', 'transport']
  },
  {
    concept: 'distribution_channels',
    terms: ['distributor', 'fmcg distribution', 'retail outlets', 'super stockist', 'reseller', 'channel partner']
  },
  {
    concept: 'corrugated_packaging',
    terms: ['corrugated', 'cartons', 'shipper box', 'master cartons', 'secondary packaging']
  },
  {
    concept: 'solar_epc',
    terms: ['solar', 'industrial solar', 'solar epc', 'rooftop solar', 'renewable energy']
  },
  {
    concept: 'erp_saas',
    terms: ['erp', 'procurement automation', 'inventory software', 'procurement saas']
  }
];

function computeTrustScore(company) {
  const yearsPart = Math.min(28, (company.years_active || 1) * 1.4);
  const certPart = Math.min(26, (company.certifications?.length || 0) * 13);
  const empPart = Math.min(22, Math.log10(Math.max(5, company.employees || 10)) * 9.5);
  const compPart = Math.min(24, ((company.profile_completeness || 80) / 100) * 24);
  return Math.round(Math.min(99, Math.max(48, yearsPart + certPart + empPart + compPart)));
}

function getConcepts(item) {
  const blob = [
    item.title || '',
    item.description || '',
    ...(item.category_tags || [])
  ]
    .join(' ')
    .toLowerCase();

  const concepts = new Set();
  for (const cluster of SYNONYM_CLUSTERS) {
    if (cluster.terms.some((t) => blob.includes(t))) {
      concepts.add(cluster.concept);
    }
  }
  return concepts;
}

function tokenize(item) {
  const stop = new Set(['and', 'the', 'for', 'with', 'of', 'in', 'to', 'up', 'by', 'or', 'on', 'per', 'month', 'new', 'supplier', 'brand', 'brands', 'grade', 'line']);
  const text = `${item.title || ''} ${(item.category_tags || []).join(' ')}`.toLowerCase();
  return new Set(
    text
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !stop.has(w))
  );
}

function calculateSemanticFit(need, offer) {
  const needConcepts = getConcepts(need);
  const offerConcepts = getConcepts(offer);

  const sharedConcepts = [...needConcepts].filter((c) => offerConcepts.has(c));
  const needTokens = tokenize(need);
  const offerTokens = tokenize(offer);
  const sharedTokens = [...needTokens].filter((t) => offerTokens.has(t));

  if (sharedConcepts.length === 0 && sharedTokens.length < 2) {
    return { relevant: false, score: 0, sharedConcepts: [], sharedTokens: [] };
  }

  let score = 0;
  if (sharedConcepts.length > 0) {
    score = 26 + Math.min(10, sharedConcepts.length * 4) + Math.min(4, sharedTokens.length * 1);
  } else {
    score = Math.min(24, sharedTokens.length * 7);
  }

  // Boost exact domain relevance for core B2B pairings
  if (needConcepts.has('flexible_pouches') && offerConcepts.has('flexible_pouches')) {
    const offerText = `${offer.title} ${offer.description}`.toLowerCase();
    if (offerText.includes('laminate') || offerText.includes('rotogravure')) {
      score = Math.min(40, score + 3);
    }
  }

  // Prevent corrugated cartons from matching flexible pouch needs solely via generic "packaging"
  if (
    needConcepts.has('flexible_pouches') &&
    offerConcepts.has('corrugated_packaging') &&
    !offerConcepts.has('flexible_pouches')
  ) {
    return { relevant: false, score: 0, sharedConcepts: [], sharedTokens: [] };
  }

  return {
    relevant: true,
    score: Math.min(40, Math.round(score)),
    sharedConcepts,
    sharedTokens
  };
}

function normalizeToBaseUnit(value, unit) {
  if (!value || value <= 0) return { value: 0, dimension: 'unknown' };
  const u = (unit || '').toLowerCase();
  if (u === 'tonne' || u === 'tonnes' || u === 'ton' || u === 'mt') {
    return { value: value * 1000, dimension: 'mass_kg' };
  }
  if (u === 'kg' || u === 'kgs') {
    return { value, dimension: 'mass_kg' };
  }
  if (u === 'unit' || u === 'units' || u === 'pouch' || u === 'pouches') {
    return { value, dimension: 'units' };
  }
  if (u === 'vehicle' || u === 'vehicles' || u === 'license' || u === 'licenses') {
    return { value, dimension: 'licenses' };
  }
  if (u === 'carton' || u === 'cartons') {
    return { value, dimension: 'cartons' };
  }
  return { value, dimension: u };
}

function evaluateBudgetOverlap(need, offer) {
  if (need.budget_min == null && need.budget_max == null) {
    return { score: 13, status: 'negotiable', label: 'Open / Margin basis' };
  }
  if (offer.price_min == null && offer.price_max == null) {
    return { score: 12, status: 'negotiable', label: offer.price_range_label || 'Quote on request' };
  }

  const nUnit = (need.budget_unit || '').toLowerCase();
  const oUnit = (offer.price_unit || '').toLowerCase();

  // Handle fleet SaaS case: INR/month total budget vs INR/vehicle/month
  let oMin = offer.price_min;
  let oMax = offer.price_max;
  if (oUnit.includes('vehicle') && nUnit.includes('month') && !nUnit.includes('vehicle') && need.quantity_value > 0) {
    oMin = offer.price_min * need.quantity_value;
    oMax = offer.price_max * need.quantity_value;
  }

  const nMin = need.budget_min ?? 0;
  const nMax = need.budget_max ?? nMin * 1.3;

  const overlapStart = Math.max(nMin, oMin);
  const overlapEnd = Math.min(nMax, oMax);

  if (overlapEnd >= overlapStart) {
    const overlapSpan = Math.max(0.01, overlapEnd - overlapStart);
    const needSpan = Math.max(0.01, nMax - nMin);
    const ratio = Math.min(1, overlapSpan / needSpan);
    return {
      score: Math.round(14 + ratio * 6),
      status: 'aligned',
      label: ratio > 0.45 ? 'Strong Budget Fit' : 'Partial Budget Overlap'
    };
  }

  if (oMin <= nMax * 1.2) {
    return { score: 9, status: 'stretch', label: 'Slight Stretch (+)' };
  }
  return { score: 4, status: 'above', label: 'Above Target Budget' };
}

function checkHardConstraints(need, offer, supplier) {
  const failedReasons = [];
  const passedConstraints = [];

  // 1. Certification hard constraint
  const requiredCerts = (need.required_certifications || []).filter(Boolean);
  const availableCerts = new Set([
    ...(supplier.certifications || []).map((c) => c.toUpperCase()),
    ...(offer.certifications || []).map((c) => c.toUpperCase())
  ]);

  if (requiredCerts.length > 0) {
    const missing = requiredCerts.filter((c) => !availableCerts.has(c.toUpperCase()));
    if (missing.length > 0) {
      failedReasons.push({
        type: 'certification',
        code: 'MISSING_CERT',
        label: `Missing ${missing.join(', ')}`,
        detail: `Required ${requiredCerts.join(', ')}, supplier holds ${
          supplier.certifications?.length ? supplier.certifications.join(', ') : 'no certifications'
        }`
      });
    } else {
      passedConstraints.push({
        type: 'certification',
        label: `${requiredCerts.join(' & ')}`,
        detail: `Verified certification match`
      });
    }
  } else {
    passedConstraints.push({
      type: 'certification',
      label: 'No cert barrier',
      detail: 'No mandatory certification required'
    });
  }

  // 2. Region hard constraint
  const requiredRegions = (need.delivery_regions && need.delivery_regions.length > 0
    ? need.delivery_regions
    : need.delivery_region
      ? [need.delivery_region]
      : []
  ).filter(Boolean);
  const supplierRegions = offer.regions || [];

  const hasPanIndia = supplierRegions.some((r) => r.toLowerCase() === 'pan india');
  const needsPanIndia = requiredRegions.some((r) => r.toLowerCase() === 'pan india');
  const regionOverlap = requiredRegions.filter((reqR) =>
    supplierRegions.some((supR) => supR.toLowerCase() === reqR.toLowerCase())
  );

  let regionOk = true;
  if (requiredRegions.length > 0 && !needsPanIndia && !hasPanIndia && regionOverlap.length === 0) {
    regionOk = false;
    failedReasons.push({
      type: 'region',
      code: 'REGION_MISMATCH',
      label: `Doesn't serve ${shortenState(requiredRegions[0])}`,
      detail: `Requires delivery in ${requiredRegions.join(', ')}, supplier serves ${supplierRegions.join(', ')}`
    });
  } else if (hasPanIndia) {
    passedConstraints.push({
      type: 'region',
      label: 'Serves Pan India',
      detail: `Covers ${requiredRegions.join(', ') || 'all regions'}`
    });
  } else if (regionOverlap.length > 0) {
    passedConstraints.push({
      type: 'region',
      label: `Serves ${shortenState(regionOverlap[0])}`,
      detail: `Direct lane coverage in ${regionOverlap.join(', ')}`
    });
  }

  // 3. MOQ hard constraint
  const normNeed = normalizeToBaseUnit(need.quantity_value, need.quantity_unit);
  const normMoq = normalizeToBaseUnit(offer.min_order, offer.min_order_unit);

  if (normNeed.value > 0 && normMoq.value > 0 && normNeed.dimension === normMoq.dimension) {
    if (normMoq.value > normNeed.value) {
      failedReasons.push({
        type: 'moq',
        code: 'MOQ_EXCEEDED',
        label: `MOQ ${formatCompact(offer.min_order, offer.min_order_unit)} > ${formatCompact(need.quantity_value, need.quantity_unit)}`,
        detail: `Minimum order (${offer.min_order.toLocaleString('en-IN')} ${offer.min_order_unit}) exceeds requirement (${need.quantity_value.toLocaleString('en-IN')} ${need.quantity_unit})`
      });
    } else {
      passedConstraints.push({
        type: 'moq',
        label: `MOQ ${formatCompact(offer.min_order, offer.min_order_unit)} ≤ ${formatCompact(need.quantity_value, need.quantity_unit)}`,
        detail: `Order volume meets supplier minimum order threshold`
      });
    }
  } else if (offer.min_order > 0) {
    passedConstraints.push({
      type: 'moq',
      label: `MOQ ${formatCompact(offer.min_order, offer.min_order_unit)}`,
      detail: `Compatible batch size`
    });
  }

  return {
    passed: failedReasons.length === 0,
    failedReasons,
    passedConstraints,
    isSameState: requiredRegions.some((r) => r.toLowerCase() === (supplier.state || '').toLowerCase()),
    regionOk
  };
}

function shortenState(state) {
  const map = {
    'Madhya Pradesh': 'MP',
    Maharashtra: 'MH',
    Gujarat: 'GJ',
    Rajasthan: 'RJ',
    Chhattisgarh: 'CG',
    'Tamil Nadu': 'TN',
    Karnataka: 'KA',
    Kerala: 'KL',
    Telangana: 'TS',
    'Andhra Pradesh': 'AP',
    'Uttar Pradesh': 'UP',
    Punjab: 'PB',
    'Delhi NCR': 'Delhi NCR'
  };
  return map[state] || state;
}

function formatCompact(val, unit) {
  if (!val) return `0 ${unit || ''}`.trim();
  const shortVal = val >= 1000 ? `${+(val / 1000).toFixed(1)}k` : `${val}`;
  const shortUnit = unit === 'units' ? '' : unit === 'tonnes' ? 't' : unit === 'kg' ? 'kg' : ` ${unit}`;
  return `${shortVal}${shortUnit}`;
}

function checkReciprocal(companyA, companyB) {
  for (const aOffer of companyA.offers || []) {
    for (const bNeed of companyB.needs || []) {
      const sem = calculateSemanticFit(bNeed, aOffer);
      if (sem.relevant) {
        const hard = checkHardConstraints(bNeed, aOffer, companyA);
        if (hard.passed) return true;
      }
    }
  }
  return false;
}

function buildMatchRecord({ direction, need, offer, buyer, supplier, semantic, hard, trustScore, reciprocal }) {
  const budget = evaluateBudgetOverlap(need, offer);
  const regionScore = hard.isSameState ? 15 : hard.regionOk ? 12 : 0;
  const certScore = (need.required_certifications?.length || 0) > 0 ? (hard.passed ? 10 : 0) : 8;
  const trustScoreNormalized = Math.round((trustScore / 100) * 10);
  const reciprocalBonus = reciprocal ? 5 : 0;

  // Deterministic tie-break slight home-state advantage to keep local champions crisp
  const matchScore = Math.min(
    98,
    Math.max(52, semantic.score + budget.score + regionScore + certScore + trustScoreNormalized + reciprocalBonus)
  );

  const counterpart = direction === 'need' ? supplier : buyer;
  const whyMatched =
    direction === 'need'
      ? `${supplier.name} supplies ${offer.title.toLowerCase()} with ${
          need.required_certifications?.length ? `${need.required_certifications.join(' & ')} verified` : 'verified capacity'
        }, serving ${offer.regions.slice(0, 2).map(shortenState).join(', ')}`
      : `${buyer.name} needs ${need.title.toLowerCase()} (${need.quantity || 'recurring'}) in ${shortenState(
          need.delivery_region || buyer.state
        )}, matching your spare capacity`;

  return {
    matchId: `${direction}-${counterpart.id}`,
    matchType: direction,
    company: {
      id: counterpart.id,
      name: counterpart.name,
      city: counterpart.city,
      state: counterpart.state,
      state_code: counterpart.state_code,
      industry: counterpart.industry,
      description: counterpart.description,
      certifications: counterpart.certifications || [],
      employees: counterpart.employees,
      years_active: counterpart.years_active,
      verified: counterpart.verified,
      website: counterpart.website
    },
    trustScore,
    matchScore,
    whyMatched,
    requirement: {
      title: need.title,
      quantity: need.quantity || 'Flexible',
      budget: need.budget_range || 'Open / Negotiable',
      certifications: need.required_certifications || [],
      region: need.delivery_region || buyer.state
    },
    capability: {
      title: offer.title,
      quantity: offer.quantity || 'Available',
      minOrder: offer.min_order ? `${offer.min_order.toLocaleString('en-IN')} ${offer.min_order_unit}` : 'Flexible',
      price: offer.price_range_label || 'On request',
      certifications: offer.certifications?.length ? offer.certifications : supplier.certifications || [],
      regions: offer.regions || []
    },
    budgetAlignment: budget,
    passedConstraints: hard.passedConstraints,
    failedReasons: hard.failedReasons,
    scoreBreakdown: {
      semanticFit: semantic.score,
      semanticMax: 40,
      budgetOverlap: budget.score,
      budgetMax: 20,
      regionMatch: regionScore,
      regionMax: 15,
      certificationMatch: certScore,
      certificationMax: 10,
      trustWeight: trustScoreNormalized,
      trustMax: 10,
      reciprocalBonus,
      reciprocalMax: 5
    },
    reciprocal
  };
}

function runMatchingEngine(activeCompany, allCompanies, filters = {}) {
  const startNs = process.hrtime.bigint();
  const others = allCompanies.filter((c) => c.id !== activeCompany.id);

  const needMatches = [];
  const capacityMatches = [];
  const excludedMatches = [];

  // 1. Need matches: Active company's NEEDS fulfilled by other companies' OFFERS
  for (const other of others) {
    for (const myNeed of activeCompany.needs || []) {
      let bestMatch = null;
      let bestExcluded = null;

      for (const theirOffer of other.offers || []) {
        const sem = calculateSemanticFit(myNeed, theirOffer);
        if (!sem.relevant) continue;

        const hard = checkHardConstraints(myNeed, theirOffer, other);
        const trustScore = computeTrustScore(other);
        const reciprocal = checkReciprocal(activeCompany, other);

        if (hard.passed) {
          const rec = buildMatchRecord({
            direction: 'need',
            need: myNeed,
            offer: theirOffer,
            buyer: activeCompany,
            supplier: other,
            semantic: sem,
            hard,
            trustScore,
            reciprocal
          });
          if (!bestMatch || rec.matchScore > bestMatch.matchScore) {
            bestMatch = rec;
          }
        } else {
          const exc = buildMatchRecord({
            direction: 'need',
            need: myNeed,
            offer: theirOffer,
            buyer: activeCompany,
            supplier: other,
            semantic: sem,
            hard,
            trustScore,
            reciprocal: false
          });
          exc.matchScore = 0;
          if (!bestExcluded || exc.failedReasons.length > bestExcluded.failedReasons.length) {
            bestExcluded = exc;
          }
        }
      }

      if (bestMatch) {
        needMatches.push(bestMatch);
      } else if (bestExcluded) {
        excludedMatches.push(bestExcluded);
      }
    }
  }

  // 2. Capacity matches: Other companies' NEEDS fulfilled by active company's OFFERS
  for (const other of others) {
    for (const myOffer of activeCompany.offers || []) {
      let bestCap = null;
      for (const theirNeed of other.needs || []) {
        const sem = calculateSemanticFit(theirNeed, myOffer);
        if (!sem.relevant) continue;

        const hard = checkHardConstraints(theirNeed, myOffer, activeCompany);
        if (!hard.passed) continue;

        const trustScore = computeTrustScore(other);
        const reciprocal = checkReciprocal(activeCompany, other);
        const rec = buildMatchRecord({
          direction: 'capacity',
          need: theirNeed,
          offer: myOffer,
          buyer: other,
          supplier: activeCompany,
          semantic: sem,
          hard,
          trustScore,
          reciprocal
        });
        if (!bestCap || rec.matchScore > bestCap.matchScore) {
          bestCap = rec;
        }
      }
      if (bestCap) {
        capacityMatches.push(bestCap);
      }
    }
  }

  // Sort results cleanly
  needMatches.sort((a, b) => {
    if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
    return b.trustScore - a.trustScore;
  });
  capacityMatches.sort((a, b) => {
    // Prioritize local same-state D2C buyers like Malwa Crunch slightly if scores are close
    if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
    return b.trustScore - a.trustScore;
  });
  excludedMatches.sort((a, b) => b.failedReasons.length - a.failedReasons.length);

  // Deduplicate by company id per list
  const dedupe = (arr) => {
    const seen = new Set();
    return arr.filter((item) => {
      if (seen.has(item.company.id)) return false;
      seen.add(item.company.id);
      return true;
    });
  };

  let filteredNeed = dedupe(needMatches);
  let filteredCap = dedupe(capacityMatches);
  let filteredExcluded = dedupe(excludedMatches);

  // Apply optional UI filters
  const applyFilters = (list) =>
    list.filter((m) => {
      if (filters.state && filters.state !== 'ALL' && m.company.state !== filters.state) return false;
      if (filters.industry && filters.industry !== 'ALL' && m.company.industry !== filters.industry) return false;
      if (filters.cert && filters.cert !== 'ALL') {
        const hasCert = (m.company.certifications || []).some(
          (c) => c.toUpperCase() === filters.cert.toUpperCase()
        );
        if (!hasCert) return false;
      }
      if (filters.size && filters.size !== 'ALL') {
        const emp = m.company.employees || 0;
        if (filters.size === 'small' && emp > 50) return false;
        if (filters.size === 'mid' && (emp <= 50 || emp > 150)) return false;
        if (filters.size === 'enterprise' && emp <= 150) return false;
      }
      if (filters.maxBudget && !Number.isNaN(Number(filters.maxBudget))) {
        const cap = Number(filters.maxBudget);
        // Only apply numeric budget filter when price string has a comparable unit
        const priceMatch = (m.capability.price || '').match(/INR\s*([\d,]+(?:\.\d+)?)/i);
        if (priceMatch) {
          const minPrice = parseFloat(priceMatch[1].replace(/,/g, ''));
          if (minPrice > cap) return false;
        }
      }
      if (filters.q) {
        const q = filters.q.toLowerCase();
        const hay = `${m.company.name} ${m.company.city} ${m.company.state} ${m.company.industry} ${m.whyMatched}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

  filteredNeed = applyFilters(filteredNeed);
  filteredCap = applyFilters(filteredCap);
  filteredExcluded = applyFilters(filteredExcluded);

  const latencyMs = Number(process.hrtime.bigint() - startNs) / 1e6;
  const allQualified = [...filteredNeed, ...filteredCap];
  const avgScore =
    allQualified.length > 0
      ? Math.round(allQualified.reduce((s, m) => s + m.matchScore, 0) / allQualified.length)
      : 0;

  return {
    activeCompanyId: activeCompany.id,
    activeCompanyName: activeCompany.name,
    latencyMs: Number(latencyMs.toFixed(2)),
    summary: {
      qualifiedMatches: filteredNeed.length,
      capacityMatches: filteredCap.length,
      excludedCount: filteredExcluded.length,
      avgMatchScore: avgScore,
      totalEvaluated: others.length
    },
    needMatches: filteredNeed,
    capacityMatches: filteredCap,
    excludedMatches: filteredExcluded
  };
}

module.exports = {
  runMatchingEngine,
  computeTrustScore,
  checkHardConstraints,
  calculateSemanticFit
};
