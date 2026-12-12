/**
 * Deterministic B2B intake parser with optional Gemini LLM enhancement
 * when GEMINI_API_KEY is configured in environment variables.
 */

const KNOWN_REGIONS = [
  'Madhya Pradesh',
  'Maharashtra',
  'Gujarat',
  'Rajasthan',
  'Chhattisgarh',
  'Tamil Nadu',
  'Karnataka',
  'Kerala',
  'Telangana',
  'Andhra Pradesh',
  'Uttar Pradesh',
  'Punjab',
  'Delhi NCR',
  'West Bengal',
  'Odisha',
  'Bihar',
  'Goa',
  'Pan India'
];

const REGION_ALIASES = {
  mp: 'Madhya Pradesh',
  'm.p.': 'Madhya Pradesh',
  mh: 'Maharashtra',
  gj: 'Gujarat',
  rj: 'Rajasthan',
  cg: 'Chhattisgarh',
  tn: 'Tamil Nadu',
  ka: 'Karnataka',
  kl: 'Kerala',
  ts: 'Telangana',
  ap: 'Andhra Pradesh',
  up: 'Uttar Pradesh',
  pb: 'Punjab',
  delhi: 'Delhi NCR',
  ncr: 'Delhi NCR',
  'pan india': 'Pan India',
  'all india': 'Pan India',
  'central india': 'Madhya Pradesh'
};

const KNOWN_CERTS = ['FSSAI', 'ISO 9001', 'ISO 14001', 'ISO 22000', 'ISO 27001', 'GMP', 'HACCP', 'GDP'];

const TAG_LEXICON = [
  { pattern: /(pouch|pouches|laminate|flexible packaging|sachet|rotogravure)/i, tags: ['food-grade pouches', 'printed pouches', 'laminate pouches', 'flexible packaging', 'packaging'] },
  { pattern: /(namkeen|savory|fried snack|bhujia|mixture|sev|snacks)/i, tags: ['namkeen', 'fried snacks', 'snacks', 'contract manufacturing', 'food processing'] },
  { pattern: /(contract manufactur|co-?pack|private label|spare capacity|production line)/i, tags: ['contract manufacturing', 'food processing'] },
  { pattern: /(bopp|pet film|cpp film|packaging film|polymer film)/i, tags: ['bopp film', 'pet film', 'packaging film', 'raw materials', 'plastics'] },
  { pattern: /(fleet|gps|route optim|telematics|tracking software)/i, tags: ['fleet tracking', 'route optimisation', 'logistics saas', 'saas'] },
  { pattern: /(ptl|part-?truckload|freight|transport|cold chain|cargo)/i, tags: ['ptl freight', 'part-truckload', 'logistics', 'transport'] },
  { pattern: /(distribut|retail outlet|super stockist|channel partner|reseller)/i, tags: ['fmcg distribution', 'distributor', 'channel partner'] },
  { pattern: /(corrugat|carton|shipper box|master box)/i, tags: ['corrugated boxes', 'cartons', 'packaging'] },
  { pattern: /(solar|rooftop|epc)/i, tags: ['industrial solar', 'solar epc', 'renewable energy'] },
  { pattern: /(edible oil|spices|masala|seasoning)/i, tags: ['edible oil', 'spices', 'seasonings', 'raw materials'] }
];

function extractRegions(text) {
  const lower = text.toLowerCase();
  const found = new Set();

  for (const r of KNOWN_REGIONS) {
    if (lower.includes(r.toLowerCase())) {
      found.add(r);
    }
  }
  for (const [alias, canonical] of Object.entries(REGION_ALIASES)) {
    const regex = new RegExp(`\\b${alias.replace('.', '\\.')}\\b`, 'i');
    if (regex.test(lower)) {
      found.add(canonical);
    }
  }
  return Array.from(found);
}

function extractCertifications(text) {
  const found = new Set();
  for (const cert of KNOWN_CERTS) {
    const escaped = cert.replace(/\s+/g, '\\s*');
    if (new RegExp(`\\b${escaped}\\b`, 'i').test(text)) {
      found.add(cert);
    }
  }
  if (/food[- ]?(grade|safe|contact)/i.test(text)) {
    found.add('FSSAI');
  }
  return Array.from(found);
}

function extractQuantity(text) {
  const m = text.match(/([\d,]+(?:\.\d+)?)\s*(k|thousand|lakh)?\s*(units?|pouches?|tonnes?|tons?|mt|kg|kgs?|kilograms?|vehicles?|trucks?|cartons?|outlets?|kw|licenses?|orders?)(?:\s*\/\s*(month|mo|week|day|year))?/i);
  if (!m) {
    return { label: '', value: 0, unit: 'units' };
  }
  let raw = parseFloat(m[1].replace(/,/g, ''));
  const mult = (m[2] || '').toLowerCase();
  if (mult === 'k' || mult === 'thousand') raw *= 1000;
  if (mult === 'lakh') raw *= 100000;

  let unit = m[3].toLowerCase();
  if (unit.startsWith('pouch')) unit = 'units';
  else if (unit === 'tons' || unit === 'ton' || unit === 'mt') unit = 'tonnes';
  else if (unit === 'kgs' || unit === 'kilogram' || unit === 'kilograms') unit = 'kg';
  else if (unit === 'truck' || unit === 'trucks') unit = 'vehicles';

  const period = m[4] ? `/${m[4].replace('mo', 'month')}` : '';
  return {
    label: `${raw.toLocaleString('en-IN')} ${unit}${period}`,
    value: raw,
    unit
  };
}

function extractBudget(text) {
  // Matches e.g. "INR 2.5-4.0/unit", "Rs 40,000-90,000/month", "₹2.5 to 4/unit", "under INR 5/unit"
  const rangeMatch = text.match(/(?:inr|rs\.?|₹)\s*([\d,]+(?:\.\d+)?)\s*(k|lakh|cr)?\s*(?:-|–|to)\s*(?:inr|rs\.?|₹)?\s*([\d,]+(?:\.\d+)?)\s*(k|lakh|cr)?(?:\s*\/\s*([a-zA-Z/]+))?/i);
  if (rangeMatch) {
    const scale = (u) => {
      if (!u) return 1;
      const l = u.toLowerCase();
      if (l === 'k') return 1000;
      if (l === 'lakh') return 100000;
      if (l === 'cr') return 10000000;
      return 1;
    };
    const min = parseFloat(rangeMatch[1].replace(/,/g, '')) * scale(rangeMatch[2] || rangeMatch[4]);
    const max = parseFloat(rangeMatch[3].replace(/,/g, '')) * scale(rangeMatch[4]);
    const unit = rangeMatch[5] ? `INR/${rangeMatch[5].toLowerCase()}` : 'INR/unit';
    const cleanMin = rangeMatch[1];
    const cleanMax = rangeMatch[3];
    const suffix = rangeMatch[4] ? ` ${rangeMatch[4]}` : '';
    return {
      min,
      max,
      unit,
      label: `INR ${cleanMin}-${cleanMax}${suffix}${rangeMatch[5] ? `/${rangeMatch[5].toLowerCase()}` : ''}`
    };
  }

  const singleMatch = text.match(/(?:budget|price|under|up to|max|around)\s*(?:of\s*)?(?:inr|rs\.?|₹)?\s*([\d,]+(?:\.\d+)?)\s*(k|lakh|cr)?(?:\s*\/\s*([a-zA-Z/]+))?/i);
  if (singleMatch) {
    const max = parseFloat(singleMatch[1].replace(/,/g, ''));
    const unit = singleMatch[3] ? `INR/${singleMatch[3].toLowerCase()}` : 'INR/unit';
    return {
      min: Number((max * 0.7).toFixed(2)),
      max,
      unit,
      label: `Up to INR ${singleMatch[1]}${singleMatch[2] ? ` ${singleMatch[2]}` : ''}${singleMatch[3] ? `/${singleMatch[3].toLowerCase()}` : ''}`
    };
  }

  return { min: null, max: null, unit: 'INR/unit', label: '' };
}

function extractTags(text) {
  const tags = new Set();
  for (const rule of TAG_LEXICON) {
    if (rule.pattern.test(text)) {
      rule.tags.forEach((t) => tags.add(t));
    }
  }
  return Array.from(tags);
}

function cleanTitle(sentence, fallback) {
  let s = sentence
    .replace(/^(we|our company|i)\s+(also\s+)?(need|needs|are looking for|want|require|seek|buy|source|offer|have|provide|supply|run|operate)\s*/i, '')
    .replace(/\b(to|in|across|for)\s+(madhya pradesh|maharashtra|gujarat|rajasthan|mp|mh|gj|pan india).*$/i, '')
    .replace(/\b(budget|price|around|approx|at|under)\s*(inr|rs\.?|₹).*$/i, '')
    .replace(/\b(with|requiring|must have)\s+(fssai|iso).*$/i, '')
    .replace(/[.;,]+$/, '')
    .trim();

  if (!s || s.length < 4) return fallback;
  return s.charAt(0).toUpperCase() + s.slice(1, 78);
}

function deterministicParse(rawText) {
  const text = (rawText || '').trim();
  if (!text) {
    return {
      offers: [],
      needs: [],
      confidence: 0,
      parser_mode: 'deterministic',
      detected_entities: 0
    };
  }

  // Split into clauses / sentences to separate offers vs needs cleanly
  const clauses = text
    .split(/(?<=[.!?\n;])\s+|\s+(?:also|and we|while we|additionally)\s+/i)
    .map((c) => c.trim())
    .filter((c) => c.length > 5);

  const globalRegions = extractRegions(text);
  const offers = [];
  const needs = [];

  for (const clause of clauses) {
    const isOffer = /\b(offer|spare capacity|we manufacture|we supply|we provide|can produce|available capacity|we have.*capacity|contract manufacturing.*available|our plant|we run|we operate|we distribute)\b/i.test(clause);
    const isNeed = /\b(need|looking for|require|want to buy|seeking|looking to source|sourcing|procure|budget|must be|buyer|searching for)\b/i.test(clause);

    const qty = extractQuantity(clause);
    const budget = extractBudget(clause);
    const certs = extractCertifications(clause);
    const regions = extractRegions(clause);
    const tags = extractTags(clause);
    const resolvedRegions = regions.length > 0 ? regions : globalRegions;

    if (isNeed && !isOffer) {
      needs.push({
        title: cleanTitle(clause, 'B2B Requirement'),
        description: clause,
        quantity: qty.label || 'Not specified',
        quantity_value: qty.value,
        quantity_unit: qty.unit,
        budget_min: budget.min,
        budget_max: budget.max,
        budget_unit: budget.unit,
        budget_range: budget.label || 'Open / Negotiable',
        required_certifications: certs,
        delivery_region: resolvedRegions[0] || 'Pan India',
        delivery_regions: resolvedRegions.length > 0 ? resolvedRegions : ['Pan India'],
        category_tags: tags.length > 0 ? tags : ['general b2b']
      });
    } else if (isOffer) {
      offers.push({
        title: cleanTitle(clause, 'B2B Capacity / Offer'),
        description: clause,
        quantity: qty.label || 'Capacity available',
        quantity_value: qty.value,
        quantity_unit: qty.unit,
        min_order: Math.max(0, Math.round(qty.value * 0.1)) || 500,
        min_order_unit: qty.unit === 'tonnes' ? 'kg' : qty.unit,
        price_min: budget.min,
        price_max: budget.max,
        price_unit: budget.unit,
        price_range_label: budget.label || 'On request',
        regions: resolvedRegions.length > 0 ? resolvedRegions : ['Pan India'],
        certifications: certs,
        category_tags: tags.length > 0 ? tags : ['general b2b'],
        is_spare_capacity: true
      });
    }
  }

  // Fallback if user wrote a single sentence without explicit offer/need verb
  if (needs.length === 0 && offers.length === 0) {
    const qty = extractQuantity(text);
    const budget = extractBudget(text);
    const certs = extractCertifications(text);
    const tags = extractTags(text);
    needs.push({
      title: cleanTitle(text, 'B2B Sourcing Request'),
      description: text,
      quantity: qty.label || 'Not specified',
      quantity_value: qty.value,
      quantity_unit: qty.unit,
      budget_min: budget.min,
      budget_max: budget.max,
      budget_unit: budget.unit,
      budget_range: budget.label || 'Open / Negotiable',
      required_certifications: certs,
      delivery_region: globalRegions[0] || 'Pan India',
      delivery_regions: globalRegions.length > 0 ? globalRegions : ['Pan India'],
      category_tags: tags.length > 0 ? tags : ['general b2b']
    });
  }

  // Compute explainable confidence score based on extracted structured fields
  const allItems = [...needs, ...offers];
  let fieldsHit = 0;
  let fieldsTotal = allItems.length * 4;
  for (const item of allItems) {
    if (item.quantity_value > 0) fieldsHit += 1;
    if ((item.budget_range && !item.budget_range.includes('Open') && !item.budget_range.includes('request')) || item.price_min !== null) fieldsHit += 1;
    if ((item.required_certifications && item.required_certifications.length > 0) || (item.certifications && item.certifications.length > 0)) fieldsHit += 1;
    if ((item.delivery_region && item.delivery_region !== 'Pan India') || (item.regions && item.regions.length > 0 && item.regions[0] !== 'Pan India')) fieldsHit += 1;
  }

  const tagBonus = allItems.some((i) => i.category_tags && i.category_tags[0] !== 'general b2b') ? 14 : 0;
  const confidence = Math.min(98, Math.max(58, Math.round(52 + (fieldsHit / Math.max(1, fieldsTotal)) * 34 + tagBonus)));

  return {
    offers,
    needs,
    confidence,
    parser_mode: 'deterministic',
    detected_entities: fieldsHit + allItems.length
  };
}

async function parseIntakeText(rawText) {
  const baseResult = deterministicParse(rawText);
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || !rawText || rawText.trim().length < 15) {
    return baseResult;
  }

  // Optional Gemini LLM enhancement if key is provided
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Extract B2B offers and needs from this text as JSON with keys { offers: [], needs: [] }. Each item must include title, quantity, quantity_value (number), quantity_unit, budget_range, required_certifications (array), delivery_region, category_tags (array). Text: "${rawText}"`
                }
              ]
            }
          ],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.1 }
        })
      }
    );

    if (!response.ok) return baseResult;
    const data = await response.json();
    const jsonText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!jsonText) return baseResult;

    const parsed = JSON.parse(jsonText);
    if (Array.isArray(parsed.offers) && Array.isArray(parsed.needs) && (parsed.offers.length || parsed.needs.length)) {
      return {
        ...baseResult,
        offers: parsed.offers.length ? parsed.offers : baseResult.offers,
        needs: parsed.needs.length ? parsed.needs : baseResult.needs,
        confidence: Math.max(baseResult.confidence, 92),
        parser_mode: 'gemini+deterministic'
      };
    }
  } catch {
    // Gracefully fall back to deterministic core
  }

  return baseResult;
}

module.exports = { parseIntakeText, deterministicParse };
