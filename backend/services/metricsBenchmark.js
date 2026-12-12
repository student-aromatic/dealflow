const { runMatchingEngine } = require('./matchingEngine');
const { deterministicParse } = require('./intakeParser');

const BENCHMARK_QUERIES = [
  {
    id: 'q01',
    label: 'Sharma Foods — Food-grade pouches in MP',
    companyId: 'c001',
    expectTopId: 'c002',
    mustExcludeIds: ['c003'],
    intakeText: 'We need 20,000 food-grade printed pouches per month in Madhya Pradesh, budget INR 2.5-4.0/unit, FSSAI required.',
    expectedFields: { hasQty: true, hasBudget: true, hasCert: true, hasRegion: true }
  },
  {
    id: 'q02',
    label: 'Sharma Foods — Reverse capacity match (Namkeen)',
    companyId: 'c001',
    expectCapacityId: 'c004',
    intakeText: 'We offer 8 tonnes/month spare capacity for contract manufacturing of namkeen and snacks in MP, MH, CG.',
    expectedFields: { hasQty: true, hasBudget: false, hasCert: false, hasRegion: true }
  },
  {
    id: 'q03',
    label: 'Narmada Flexipack — BOPP film supplier',
    companyId: 'c002',
    expectTopId: 'c008',
    intakeText: 'We require 5 tonnes/month BOPP film supplier in Madhya Pradesh with ISO 9001 certification, budget INR 145-185/kg.',
    expectedFields: { hasQty: true, hasBudget: true, hasCert: true, hasRegion: true }
  },
  {
    id: 'q04',
    label: 'Malwa Crunch — Contract manufacturer namkeen',
    companyId: 'c004',
    expectCapacityAny: true,
    intakeText: 'Looking for contract manufacturer for fried snacks / namkeen, 2 tonnes/month in MP, FSSAI mandatory.',
    expectedFields: { hasQty: true, hasBudget: false, hasCert: true, hasRegion: true }
  },
  {
    id: 'q05',
    label: 'Vindhya Logistics — Fleet tracking software',
    companyId: 'c005',
    expectTopId: 'c006',
    intakeText: 'Need fleet tracking software for 75 vehicles, budget INR 40,000-90,000/month, ISO 27001 preferred.',
    expectedFields: { hasQty: true, hasBudget: true, hasCert: true, hasRegion: false }
  },
  {
    id: 'q06',
    label: 'RouteGrid — Tier-2 channel reseller partners',
    companyId: 'c006',
    intakeText: 'We offer fleet tracking & route optimisation platform Pan India at INR 600-1100/vehicle/month.',
    expectedFields: { hasQty: false, hasBudget: true, hasCert: false, hasRegion: true }
  },
  {
    id: 'q07',
    label: 'Deccan Distributors — FSSAI packaged snack brands',
    companyId: 'c007',
    intakeText: 'Seeking new packaged snack brands, 500 cartons/month in Telangana, FSSAI required.',
    expectedFields: { hasQty: true, hasBudget: false, hasCert: true, hasRegion: true }
  },
  {
    id: 'q08',
    label: 'PolyFilm Industries — BOPP & PET film supply',
    companyId: 'c008',
    intakeText: 'We supply 120 tonnes/month BOPP and PET films in Gujarat, Maharashtra, MP, Rajasthan.',
    expectedFields: { hasQty: true, hasBudget: false, hasCert: false, hasRegion: true }
  },
  {
    id: 'q09',
    label: 'MP Packaging Converter — Foil laminate sourcing',
    companyId: 'c009',
    intakeText: 'Need 4 tonnes/month BOPP film in Gujarat, ISO 9001 required, budget INR 140-190/kg.',
    expectedFields: { hasQty: true, hasBudget: true, hasCert: true, hasRegion: true }
  },
  {
    id: 'q10',
    label: 'Snack Co-packer — Retail pouches in GJ',
    companyId: 'c025',
    intakeText: 'Looking for 15,000 food-grade printed pouches/month in Gujarat, FSSAI mandatory, budget INR 2.5-4.5/unit.',
    expectedFields: { hasQty: true, hasBudget: true, hasCert: true, hasRegion: true }
  },
  {
    id: 'q11',
    label: 'PTL Freight operator — GPS telematics',
    companyId: 'c041',
    intakeText: 'Need fleet tracking software for 50 vehicles in Maharashtra, budget INR 35,000-85,000/month, ISO 27001.',
    expectedFields: { hasQty: true, hasBudget: true, hasCert: true, hasRegion: true }
  },
  {
    id: 'q12',
    label: 'Food processor — Namkeen spare line',
    companyId: 'c026',
    intakeText: 'We offer 6 tonnes/month spare capacity for namkeen and snacks in Rajasthan and MP.',
    expectedFields: { hasQty: true, hasBudget: false, hasCert: false, hasRegion: true }
  },
  {
    id: 'q13',
    label: 'Raw material supplier — PTL freight',
    companyId: 'c056',
    intakeText: 'Need 25 tonnes/month part-truckload freight in Gujarat, budget INR 5-13/kg, ISO 9001.',
    expectedFields: { hasQty: true, hasBudget: true, hasCert: true, hasRegion: true }
  },
  {
    id: 'q14',
    label: 'FMCG distributor — Ethnic snack brands',
    companyId: 'c086',
    intakeText: 'Seeking packaged snack brands, 300 cartons/month in Madhya Pradesh, FSSAI required.',
    expectedFields: { hasQty: true, hasBudget: false, hasCert: true, hasRegion: true }
  },
  {
    id: 'q15',
    label: 'Coastal Pack — South India audit case',
    companyId: 'c003',
    intakeText: 'We offer stand-up pouches and sachets in Tamil Nadu, Karnataka, Kerala, MOQ 50,000 units.',
    expectedFields: { hasQty: true, hasBudget: false, hasCert: false, hasRegion: true }
  },
  {
    id: 'q16',
    label: 'Packaging converter — Solventless adhesive',
    companyId: 'c012',
    intakeText: 'Need 3 tonnes/month rotogravure inks and adhesives in Maharashtra, ISO 9001.',
    expectedFields: { hasQty: true, hasBudget: false, hasCert: true, hasRegion: true }
  },
  {
    id: 'q17',
    label: 'Cold chain operator — Stretch wrap supply',
    companyId: 'c044',
    intakeText: 'Require 2 tonnes/month stretch film and pallets in Karnataka, budget INR 120-165/kg.',
    expectedFields: { hasQty: true, hasBudget: true, hasCert: false, hasRegion: true }
  },
  {
    id: 'q18',
    label: 'Edible oil supplier — Outbound freight',
    companyId: 'c059',
    intakeText: 'We need 20 tonnes/month part-truckload freight in UP, ISO 9001 required.',
    expectedFields: { hasQty: true, hasBudget: false, hasCert: true, hasRegion: true }
  },
  {
    id: 'q19',
    label: 'SaaS ERP vendor — Tier-2 resellers',
    companyId: 'c072',
    intakeText: 'Looking for 3 reseller partners in Madhya Pradesh, Rajasthan and UP for SME ERP SaaS.',
    expectedFields: { hasQty: true, hasBudget: false, hasCert: false, hasRegion: true }
  },
  {
    id: 'q20',
    label: 'D2C snack buyer — Co-packer with FSSAI',
    companyId: 'c030',
    intakeText: 'We need 2 tonnes/month contract manufacturing namkeen in MP, budget INR 110-175/kg, FSSAI required.',
    expectedFields: { hasQty: true, hasBudget: true, hasCert: true, hasRegion: true }
  }
];

function runMetricsBenchmark(allCompanies) {
  const map = new Map(allCompanies.map((c) => [c.id, c]));

  let totalReturnedMatches = 0;
  let constraintViolations = 0;
  let totalLatencyMs = 0;
  let firstQualifiedMs = 0;
  let fieldChecksTotal = 0;
  let fieldChecksPassed = 0;

  const queryResults = BENCHMARK_QUERIES.map((q) => {
    const company = map.get(q.companyId) || allCompanies[0];
    const result = runMatchingEngine(company, allCompanies);

    totalLatencyMs += result.latencyMs;
    if (firstQualifiedMs === 0 && result.needMatches.length > 0) {
      firstQualifiedMs = result.latencyMs;
    }

    // Verify zero returned matches violate hard constraints
    const returned = [...result.needMatches, ...result.capacityMatches];
    totalReturnedMatches += returned.length;
    const violations = returned.filter((m) => m.failedReasons && m.failedReasons.length > 0).length;
    constraintViolations += violations;

    // Verify explicit exclusion expectations (e.g. Coastal Pack excluded for Sharma Foods)
    let exclusionCheckPassed = true;
    if (q.mustExcludeIds) {
      const returnedNeedIds = new Set(result.needMatches.map((m) => m.company.id));
      const excludedIds = new Set(result.excludedMatches.map((m) => m.company.id));
      for (const excId of q.mustExcludeIds) {
        if (returnedNeedIds.has(excId) || !excludedIds.has(excId)) {
          exclusionCheckPassed = false;
          constraintViolations += 1;
        }
      }
    }

    let topMatchCheck = true;
    if (q.expectTopId) {
      topMatchCheck = result.needMatches[0]?.company?.id === q.expectTopId;
    }
    if (q.expectCapacityId) {
      topMatchCheck = result.capacityMatches.some((m) => m.company.id === q.expectCapacityId);
    }

    // Evaluate deterministic intake extraction accuracy
    const parsed = deterministicParse(q.intakeText);
    const items = [...parsed.needs, ...parsed.offers];
    const primary = items[0] || {};
    const qtyHit = (primary.quantity_value || 0) > 0;
    const budgetHit =
      Boolean(primary.budget_range && !primary.budget_range.includes('Open')) || primary.price_min !== null;
    const certHit =
      (primary.required_certifications && primary.required_certifications.length > 0) ||
      (primary.certifications && primary.certifications.length > 0);
    const regionHit =
      (primary.delivery_region && primary.delivery_region !== 'Pan India') ||
      (primary.regions && primary.regions.length > 0);

    const checks = [
      [q.expectedFields.hasQty, qtyHit],
      [q.expectedFields.hasBudget, budgetHit],
      [q.expectedFields.hasCert, certHit],
      [q.expectedFields.hasRegion, regionHit]
    ];
    let qPassed = 0;
    let qExpected = 0;
    for (const [exp, actual] of checks) {
      if (exp) {
        qExpected += 1;
        fieldChecksTotal += 1;
        if (actual) {
          qPassed += 1;
          fieldChecksPassed += 1;
        }
      }
    }

    return {
      id: q.id,
      label: q.label,
      companyName: company.name,
      qualifiedCount: result.needMatches.length,
      capacityCount: result.capacityMatches.length,
      excludedCount: result.excludedMatches.length,
      latencyMs: result.latencyMs,
      constraintPass: violations === 0 && exclusionCheckPassed,
      topMatchCheck,
      extractionScore: qExpected > 0 ? Math.round((qPassed / qExpected) * 100) : 100,
      topMatchName: q.expectCapacityId
        ? result.capacityMatches.find((m) => m.company.id === q.expectCapacityId)?.company?.name || 'N/A'
        : result.needMatches[0]?.company?.name || 'None'
    };
  });

  const constraintAccuracy =
    totalReturnedMatches === 0
      ? 100
      : Math.max(0, Number((((totalReturnedMatches - constraintViolations) / totalReturnedMatches) * 100).toFixed(1)));
  const extractionAccuracy =
    fieldChecksTotal === 0 ? 100 : Math.round((fieldChecksPassed / fieldChecksTotal) * 100);
  const avgLatencyMs = Number((totalLatencyMs / BENCHMARK_QUERIES.length).toFixed(2));

  return {
    timestamp: new Date().toISOString(),
    datasetSize: allCompanies.length,
    totalQueries: BENCHMARK_QUERIES.length,
    totalReturnedMatches,
    constraintViolations,
    constraintAccuracy,
    timeToFirstMatchMs: firstQualifiedMs || avgLatencyMs,
    avgLatencyMs,
    extractionAccuracy,
    queryResults
  };
}

module.exports = { runMetricsBenchmark };
