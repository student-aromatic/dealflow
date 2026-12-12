const STARTER_COMPANIES = [
  {
    id: 'c001',
    name: 'Sharma Foods',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    state_code: 'MP',
    industry: 'Food Processing',
    description:
      'Family-owned savory snacks and namkeen manufacturer in Bhopal with modern automated frying lines and FSSAI-certified hygienic packaging.',
    certifications: ['FSSAI'],
    employees: 45,
    years_active: 9,
    verified: true,
    profile_completeness: 96,
    website: 'sharmafoods.in',
    contact_email: 'procurement@sharmafoods.in',
    offers: [
      {
        title: 'Contract manufacturing of namkeen and snacks',
        description:
          'Automated fried snacks and namkeen line with 8 tonnes/month spare capacity, private-label ready.',
        quantity: '8 tonnes/month',
        quantity_value: 8,
        quantity_unit: 'tonnes',
        min_order: 500,
        min_order_unit: 'kg',
        price_min: 110,
        price_max: 165,
        price_unit: 'INR/kg',
        price_range_label: 'INR 110-165/kg',
        regions: ['Madhya Pradesh', 'Maharashtra', 'Chhattisgarh'],
        certifications: ['FSSAI'],
        category_tags: ['contract manufacturing', 'namkeen', 'fried snacks', 'snacks', 'food processing'],
        is_spare_capacity: true
      }
    ],
    needs: [
      {
        title: 'Food-grade printed pouches',
        description:
          'Food-grade printed laminate pouches for retail namkeen packs (100g to 400g).',
        quantity: '20,000 units/month',
        quantity_value: 20000,
        quantity_unit: 'units',
        budget_min: 2.5,
        budget_max: 4.0,
        budget_unit: 'INR/unit',
        budget_range: 'INR 2.5-4.0/unit',
        required_certifications: ['FSSAI'],
        delivery_region: 'Madhya Pradesh',
        delivery_regions: ['Madhya Pradesh'],
        category_tags: ['food-grade pouches', 'printed pouches', 'flexible packaging', 'laminate pouches', 'packaging']
      }
    ]
  },
  {
    id: 'c002',
    name: 'Narmada Flexipack',
    city: 'Indore',
    state: 'Madhya Pradesh',
    state_code: 'MP',
    industry: 'Packaging',
    description:
      'High-speed flexible laminate pouch converter serving FMCG and snack brands across Central and Western India with up to 8-colour rotogravure printing.',
    certifications: ['FSSAI', 'ISO 9001'],
    employees: 120,
    years_active: 14,
    verified: true,
    profile_completeness: 98,
    website: 'narmadaflexipack.in',
    contact_email: 'sales@narmadaflexipack.in',
    offers: [
      {
        title: 'Flexible laminate pouches, FSSAI compliant',
        description:
          'Food-safe flexible laminate pouches with rotogravure printing up to 8 colours, barrier film options for fried snacks.',
        quantity: '450,000 units/month',
        quantity_value: 450000,
        quantity_unit: 'units',
        min_order: 10000,
        min_order_unit: 'units',
        price_min: 2.8,
        price_max: 5.5,
        price_unit: 'INR/unit',
        price_range_label: 'INR 2.8-5.5/unit',
        regions: ['Madhya Pradesh', 'Gujarat', 'Rajasthan'],
        certifications: ['FSSAI', 'ISO 9001'],
        category_tags: ['flexible laminate pouches', 'printed pouches', 'food-grade pouches', 'rotogravure', 'packaging'],
        is_spare_capacity: true
      }
    ],
    needs: [
      {
        title: 'BOPP film supplier',
        description: 'Metallized and transparent BOPP films for laminate pouch conversion.',
        quantity: '5 tonnes/month',
        quantity_value: 5,
        quantity_unit: 'tonnes',
        budget_min: 145,
        budget_max: 185,
        budget_unit: 'INR/kg',
        budget_range: 'INR 145-185/kg',
        required_certifications: ['ISO 9001'],
        delivery_region: 'Madhya Pradesh',
        delivery_regions: ['Madhya Pradesh'],
        category_tags: ['bopp film', 'packaging film', 'raw materials', 'pet film', 'plastics']
      }
    ]
  },
  {
    id: 'c003',
    name: 'Coastal Pack Solutions',
    city: 'Chennai',
    state: 'Tamil Nadu',
    state_code: 'TN',
    industry: 'Packaging',
    description:
      'Industrial stand-up pouch and sachet converter based in Chennai focused on non-food consumer goods and regional South Indian clients.',
    certifications: ['ISO 9001'],
    employees: 60,
    years_active: 6,
    verified: true,
    profile_completeness: 88,
    website: 'coastalpack.co.in',
    contact_email: 'orders@coastalpack.co.in',
    offers: [
      {
        title: 'Stand-up pouches and sachets',
        description: 'Printed stand-up pouches and sachets; NO food-contact certification.',
        quantity: '600,000 units/month',
        quantity_value: 600000,
        quantity_unit: 'units',
        min_order: 50000,
        min_order_unit: 'units',
        price_min: 2.0,
        price_max: 3.5,
        price_unit: 'INR/unit',
        price_range_label: 'INR 2.0-3.5/unit',
        regions: ['Tamil Nadu', 'Karnataka', 'Kerala'],
        certifications: ['ISO 9001'],
        category_tags: ['stand-up pouches', 'sachets', 'printed pouches', 'flexible packaging', 'packaging'],
        is_spare_capacity: true
      }
    ],
    needs: [
      {
        title: 'Distributor in North India',
        description: 'Channel distribution partner covering Delhi NCR and Punjab for industrial pouches.',
        quantity: '1 partner',
        quantity_value: 1,
        quantity_unit: 'partner',
        budget_min: null,
        budget_max: null,
        budget_unit: 'INR/month',
        budget_range: 'Commission / Margin based',
        required_certifications: [],
        delivery_region: 'Delhi NCR',
        delivery_regions: ['Delhi NCR', 'Punjab'],
        category_tags: ['distributor', 'north india', 'channel partner', 'fmcg distribution']
      }
    ]
  },
  {
    id: 'c004',
    name: 'Malwa Crunch',
    city: 'Ujjain',
    state: 'Madhya Pradesh',
    state_code: 'MP',
    industry: 'Food Processing',
    description:
      'Fast-growing D2C snack brand shipping 30,000+ monthly online orders across India. Looking to outsource production to an FSSAI-certified partner in MP.',
    certifications: [],
    employees: 8,
    years_active: 2,
    verified: true,
    profile_completeness: 84,
    website: 'malwacrunch.com',
    contact_email: 'ops@malwacrunch.com',
    offers: [
      {
        title: 'Online snack brand with 30k monthly orders',
        description: 'Established Pan India D2C storefront and marketplace presence for ethnic snacks.',
        quantity: '30,000 orders/month',
        quantity_value: 30000,
        quantity_unit: 'orders',
        min_order: 1000,
        min_order_unit: 'orders',
        price_min: 60,
        price_max: 140,
        price_unit: 'INR/order',
        price_range_label: 'INR 60-140/order',
        regions: ['Pan India'],
        certifications: [],
        category_tags: ['d2c brand', 'packaged snacks', 'online snack brand', 'namkeen', 'food processing'],
        is_spare_capacity: false
      }
    ],
    needs: [
      {
        title: 'Contract manufacturer for fried snacks / namkeen',
        description: 'Reliable FSSAI-certified fried snack line for monthly private-label production in MP.',
        quantity: '2 tonnes/month',
        quantity_value: 2,
        quantity_unit: 'tonnes',
        budget_min: 115,
        budget_max: 170,
        budget_unit: 'INR/kg',
        budget_range: 'INR 115-170/kg',
        required_certifications: ['FSSAI'],
        delivery_region: 'Madhya Pradesh',
        delivery_regions: ['Madhya Pradesh'],
        category_tags: ['contract manufacturing', 'fried snacks', 'namkeen', 'snacks', 'food processing']
      }
    ]
  },
  {
    id: 'c005',
    name: 'Vindhya Logistics',
    city: 'Jabalpur',
    state: 'Madhya Pradesh',
    state_code: 'MP',
    industry: 'Logistics',
    description:
      'Central India freight operator with 85+ GPS-ready commercial vehicles specializing in scheduled part-truckload FMCG and industrial transport.',
    certifications: ['ISO 9001'],
    employees: 200,
    years_active: 18,
    verified: true,
    profile_completeness: 94,
    website: 'vindhyalogistics.in',
    contact_email: 'tech@vindhyalogistics.in',
    offers: [
      {
        title: 'Part-truckload freight across central India',
        description: 'Daily PTL freight lanes covering Madhya Pradesh, Chhattisgarh, and Maharashtra.',
        quantity: '140 tonnes/week',
        quantity_value: 140,
        quantity_unit: 'tonnes',
        min_order: 200,
        min_order_unit: 'kg',
        price_min: 6,
        price_max: 14,
        price_unit: 'INR/kg',
        price_range_label: 'INR 6-14/kg',
        regions: ['Madhya Pradesh', 'Chhattisgarh', 'Maharashtra'],
        certifications: ['ISO 9001'],
        category_tags: ['ptl freight', 'part-truckload', 'logistics', 'transport', 'cold chain'],
        is_spare_capacity: true
      }
    ],
    needs: [
      {
        title: 'Fleet tracking software',
        description: 'GPS fleet tracking, fuel monitoring, and route optimisation SaaS for 70-85 trucks.',
        quantity: '75 vehicles',
        quantity_value: 75,
        quantity_unit: 'vehicles',
        budget_min: 40000,
        budget_max: 90000,
        budget_unit: 'INR/month',
        budget_range: 'INR 40,000-90,000/month',
        required_certifications: ['ISO 27001'],
        delivery_region: 'Madhya Pradesh',
        delivery_regions: ['Madhya Pradesh', 'Pan India'],
        category_tags: ['fleet tracking', 'route optimisation', 'logistics saas', 'telematics', 'saas']
      }
    ]
  },
  {
    id: 'c006',
    name: 'RouteGrid Technologies',
    city: 'Pune',
    state: 'Maharashtra',
    state_code: 'MH',
    industry: 'SaaS',
    description:
      'B2B logistics SaaS company offering cloud fleet tracking, automated dispatch, and AI route optimisation for Indian transporters.',
    certifications: ['ISO 27001'],
    employees: 30,
    years_active: 4,
    verified: true,
    profile_completeness: 95,
    website: 'routegrid.io',
    contact_email: 'partners@routegrid.io',
    offers: [
      {
        title: 'Fleet tracking & route optimisation platform',
        description: 'Live vehicle telemetry, ETA alerts, and multi-stop route planning across India.',
        quantity: '5,000 vehicle licenses',
        quantity_value: 5000,
        quantity_unit: 'vehicles',
        min_order: 10,
        min_order_unit: 'vehicles',
        price_min: 600,
        price_max: 1100,
        price_unit: 'INR/vehicle/month',
        price_range_label: 'INR 600-1100/vehicle/month',
        regions: ['Pan India'],
        certifications: ['ISO 27001'],
        category_tags: ['fleet tracking', 'route optimisation', 'logistics saas', 'software', 'saas'],
        is_spare_capacity: true
      }
    ],
    needs: [
      {
        title: 'Reseller partners in tier-2 cities',
        description: 'Regional channel resellers with transporter relationships in MP, UP, and Rajasthan.',
        quantity: '5 partners',
        quantity_value: 5,
        quantity_unit: 'partners',
        budget_min: null,
        budget_max: null,
        budget_unit: 'INR/month',
        budget_range: '20% recurring revenue share',
        required_certifications: [],
        delivery_region: 'Madhya Pradesh',
        delivery_regions: ['Madhya Pradesh', 'Uttar Pradesh', 'Rajasthan'],
        category_tags: ['reseller partner', 'channel partner', 'saas distribution', 'tier-2 cities']
      }
    ]
  },
  {
    id: 'c007',
    name: 'Deccan Distributors',
    city: 'Hyderabad',
    state: 'Telangana',
    state_code: 'TS',
    industry: 'FMCG Distribution',
    description:
      'Established FMCG super-stockist and distributor reaching 4,000+ kirana and modern trade outlets across Telangana and Andhra Pradesh.',
    certifications: [],
    employees: 75,
    years_active: 21,
    verified: true,
    profile_completeness: 92,
    website: 'deccandistributors.in',
    contact_email: 'brands@deccandistributors.in',
    offers: [
      {
        title: 'FMCG distribution to 4,000 retail outlets',
        description: 'Active sales beat covering general trade and mini-supermarkets across TS and AP.',
        quantity: '4,000 outlets',
        quantity_value: 4000,
        quantity_unit: 'outlets',
        min_order: 200,
        min_order_unit: 'cartons',
        price_min: null,
        price_max: null,
        price_unit: 'margin',
        price_range_label: '8-12% distributor margin',
        regions: ['Telangana', 'Andhra Pradesh'],
        certifications: [],
        category_tags: ['fmcg distribution', 'retail outlets', 'super stockist', 'distributor'],
        is_spare_capacity: true
      }
    ],
    needs: [
      {
        title: 'New packaged snack brands',
        description: 'Seeking FSSAI-certified savory snacks, namkeen, and millet chips for South India launch.',
        quantity: '500 cartons/month',
        quantity_value: 500,
        quantity_unit: 'cartons',
        budget_min: null,
        budget_max: null,
        budget_unit: 'INR/carton',
        budget_range: 'Wholesale margin basis',
        required_certifications: ['FSSAI'],
        delivery_region: 'Telangana',
        delivery_regions: ['Telangana', 'Andhra Pradesh'],
        category_tags: ['packaged snacks', 'namkeen', 'snack brand', 'food processing', 'fmcg']
      }
    ]
  },
  {
    id: 'c008',
    name: 'PolyFilm Industries',
    city: 'Vadodara',
    state: 'Gujarat',
    state_code: 'GJ',
    industry: 'Raw Materials',
    description:
      'Large-scale manufacturer of BOPP, CPP, and PET packaging films supplying flexible laminate converters across Western and Central India.',
    certifications: ['ISO 9001', 'ISO 14001'],
    employees: 340,
    years_active: 26,
    verified: true,
    profile_completeness: 97,
    website: 'polyfilmindustries.com',
    contact_email: 'export@polyfilmindustries.com',
    offers: [
      {
        title: 'BOPP and PET films',
        description: 'Transparent, matte, and metallized BOPP/PET films for food and industrial laminates.',
        quantity: '120 tonnes/month',
        quantity_value: 120,
        quantity_unit: 'tonnes',
        min_order: 2,
        min_order_unit: 'tonnes',
        price_min: 140,
        price_max: 190,
        price_unit: 'INR/kg',
        price_range_label: 'INR 140-190/kg',
        regions: ['Gujarat', 'Maharashtra', 'Madhya Pradesh', 'Rajasthan'],
        certifications: ['ISO 9001', 'ISO 14001'],
        category_tags: ['bopp film', 'pet film', 'packaging film', 'raw materials', 'plastics'],
        is_spare_capacity: true
      }
    ],
    needs: [
      {
        title: 'Industrial solar installation',
        description: 'Turnkey rooftop solar EPC installation (500 kW) for Vadodara extrusion plant.',
        quantity: '500 kW',
        quantity_value: 500,
        quantity_unit: 'kW',
        budget_min: 20000000,
        budget_max: 26000000,
        budget_unit: 'INR',
        budget_range: 'INR 2-2.6 Cr',
        required_certifications: ['ISO 9001'],
        delivery_region: 'Gujarat',
        delivery_regions: ['Gujarat'],
        category_tags: ['industrial solar', 'solar epc', 'renewable energy', 'rooftop solar']
      }
    ]
  }
];

const CITIES_BY_STATE = [
  { city: 'Indore', state: 'Madhya Pradesh', code: 'MP' },
  { city: 'Bhopal', state: 'Madhya Pradesh', code: 'MP' },
  { city: 'Gwalior', state: 'Madhya Pradesh', code: 'MP' },
  { city: 'Jabalpur', state: 'Madhya Pradesh', code: 'MP' },
  { city: 'Ujjain', state: 'Madhya Pradesh', code: 'MP' },
  { city: 'Ahmedabad', state: 'Gujarat', code: 'GJ' },
  { city: 'Surat', state: 'Gujarat', code: 'GJ' },
  { city: 'Rajkot', state: 'Gujarat', code: 'GJ' },
  { city: 'Vadodara', state: 'Gujarat', code: 'GJ' },
  { city: 'Mumbai', state: 'Maharashtra', code: 'MH' },
  { city: 'Pune', state: 'Maharashtra', code: 'MH' },
  { city: 'Nagpur', state: 'Maharashtra', code: 'MH' },
  { city: 'Nashik', state: 'Maharashtra', code: 'MH' },
  { city: 'Jaipur', state: 'Rajasthan', code: 'RJ' },
  { city: 'Jodhpur', state: 'Rajasthan', code: 'RJ' },
  { city: 'Bengaluru', state: 'Karnataka', code: 'KA' },
  { city: 'Chennai', state: 'Tamil Nadu', code: 'TN' },
  { city: 'Coimbatore', state: 'Tamil Nadu', code: 'TN' },
  { city: 'Hyderabad', state: 'Telangana', code: 'TS' },
  { city: 'Kochi', state: 'Kerala', code: 'KL' },
  { city: 'Noida', state: 'Uttar Pradesh', code: 'UP' },
  { city: 'Kanpur', state: 'Uttar Pradesh', code: 'UP' },
  { city: 'Ludhiana', state: 'Punjab', code: 'PB' },
  { city: 'Raipur', state: 'Chhattisgarh', code: 'CG' },
  { city: 'Gurugram', state: 'Delhi NCR', code: 'DL' },
  { city: 'Kolkata', state: 'West Bengal', code: 'WB' },
  { city: 'Visakhapatnam', state: 'Andhra Pradesh', code: 'AP' }
];

const REGION_GROUPS = [
  ['Madhya Pradesh', 'Maharashtra', 'Chhattisgarh'],
  ['Madhya Pradesh', 'Gujarat', 'Rajasthan'],
  ['Gujarat', 'Maharashtra', 'Madhya Pradesh'],
  ['Tamil Nadu', 'Karnataka', 'Kerala'],
  ['Telangana', 'Andhra Pradesh', 'Karnataka'],
  ['Delhi NCR', 'Punjab', 'Uttar Pradesh'],
  ['Maharashtra', 'Gujarat', 'Goa'],
  ['Pan India'],
  ['Madhya Pradesh', 'Uttar Pradesh', 'Rajasthan'],
  ['West Bengal', 'Odisha', 'Bihar']
];

const NAME_PREFIXES = {
  Packaging: [
    'Satpura', 'Apex', 'Kaveri', 'Shree Ganesh', 'Bharat', 'Zenith', 'Navrang', 'Surya',
    'Mahakal', 'Vayu', 'Trident', 'Orchid', 'Sterling', 'Pragati', 'Narmada Valley', 'Everest'
  ],
  'Food Processing': [
    'Annapurna', 'Malwa Heritage', 'Bikaner Crown', 'Ganges', 'Deccan Spice', 'Krishi', 'Shubh',
    'Aarav', 'Hindustan Agro', 'Bundelkhand', 'Kisan Gold', 'Saffron Crest', 'Nandini', 'Rathi',
    'Swadist', 'Vindhya Agro'
  ],
  Logistics: [
    'GatiFlow', 'Chambal', 'RapidRoute', 'Deccan Express', 'BharatMove', 'NavBharat', 'Arjun',
    'SafarLine', 'Kaveri Trans', 'Shakti Cargo', 'Pinnacle Freight', 'BlueLine', 'Sagar', 'HighwayOne', 'Vega'
  ],
  'Raw Materials': [
    'IndusPoly', 'Nirmaan', 'Aravali', 'Gujarat Chem', 'Kalinga', 'Vardhman', 'MetroFilm',
    'Aakash', 'Prakash', 'Sagar Polymers', 'Sahyadri', 'Shiva Plast', 'GlobalResin', 'Balaram', 'Omkar'
  ],
  SaaS: [
    'FleetPulse', 'LogiStack', 'ChainSync', 'TrackIQ', 'DispatchOS', 'SupplyLens', 'CargoByte',
    'RouteSense', 'ProcureAI', 'PackGrid', 'OpsMatrix', 'VendorFlow', 'FreightMind', 'ShipCore', 'TradeLoop'
  ],
  'FMCG Distribution': [
    'BharatMart', 'PrimeReach', 'Swadeshi', 'Kuber', 'Utsav', 'Sangam', 'Heritage Trade',
    'Vyapar Connect', 'Mahalaxmi', 'Asha', 'Vikram', 'Narmada Trade', 'MetroLink', 'Rajeshwari', 'Anand'
  ]
};

const NAME_SUFFIXES = {
  Packaging: ['Flexipack', 'Packers', 'Polypack', 'Laminates', 'Packaging Pvt Ltd', 'Cartons & Pouches'],
  'Food Processing': ['Foods', 'Snacks', 'Agro Foods', 'Edibles', 'Foods Pvt Ltd', 'Kitchens'],
  Logistics: ['Logistics', 'Carriers', 'Freightways', 'Supply Chain', 'Transport Co.'],
  'Raw Materials': ['Films', 'Polymers', 'Industries', 'Materials', 'Plastics Pvt Ltd'],
  SaaS: ['Technologies', 'Systems', 'Labs', 'Soft', 'Digital'],
  'FMCG Distribution': ['Distributors', 'Agencies', 'Traders', 'Marketing', 'Enterprises']
};

function generateSyntheticCompanies() {
  const industries = [
    { name: 'Packaging', count: 16 },
    { name: 'Food Processing', count: 16 },
    { name: 'Logistics', count: 15 },
    { name: 'Raw Materials', count: 15 },
    { name: 'SaaS', count: 15 },
    { name: 'FMCG Distribution', count: 15 }
  ];

  const companies = [];
  let idx = 9; // starts at c009 through c100

  for (const ind of industries) {
    const prefixes = NAME_PREFIXES[ind.name];
    const suffixes = NAME_SUFFIXES[ind.name];

    for (let i = 0; i < ind.count; i++) {
      const id = `c${String(idx).padStart(3, '0')}`;
      const loc = CITIES_BY_STATE[(idx * 5 + i * 3) % CITIES_BY_STATE.length];
      const prefix = prefixes[i % prefixes.length];
      const suffix = suffixes[(idx + i) % suffixes.length];
      const name = `${prefix} ${suffix}`;
      const regions = REGION_GROUPS[(idx + i * 2) % REGION_GROUPS.length];
      const years = 2 + ((idx * 7 + i * 3) % 24);
      const employees = 12 + ((idx * 19 + i * 11) % 320);
      const completeness = 72 + ((idx * 3 + i * 5) % 26);

      const template = buildOfferAndNeed(ind.name, i, idx, loc, regions);

      companies.push({
        id,
        name,
        city: loc.city,
        state: loc.state,
        state_code: loc.code,
        industry: ind.name,
        description: template.description,
        certifications: template.certifications,
        employees,
        years_active: years,
        verified: i % 6 !== 0,
        profile_completeness: completeness,
        website: `${prefix.toLowerCase().replace(/[^a-z0-9]/g, '')}${suffix.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 6)}.in`,
        contact_email: `deals@${prefix.toLowerCase().replace(/[^a-z0-9]/g, '')}.in`,
        offers: [template.offer],
        needs: [template.need]
      });

      idx++;
    }
  }

  return companies;
}

function buildOfferAndNeed(industry, i, idx, loc, regions) {
  if (industry === 'Packaging') {
    const isFoodSafe = i % 3 === 0;
    const isSmallMoq = i % 2 === 0;
    const isHighMoq = i % 3 === 1;
    // Ensure Narmada Flexipack remains #1 for Sharma Foods by keeping prices slightly higher/wider or region different for synthetic food-safe MP converters
    const certs = isFoodSafe ? ['FSSAI', 'ISO 9001'] : ['ISO 9001'];
    const adjustedRegions =
      isFoodSafe && i === 0
        ? ['Gujarat', 'Rajasthan', 'Maharashtra']
        : isFoodSafe && i === 6
          ? ['Madhya Pradesh', 'Maharashtra']
          : i % 4 === 1
            ? ['Tamil Nadu', 'Karnataka', 'Kerala']
            : regions;
    const minOrder = isHighMoq ? 40000 + (i % 4) * 10000 : isSmallMoq ? 8000 + (i % 3) * 2000 : 15000;
    const priceMin = isFoodSafe ? 3.2 + (i % 4) * 0.35 : 2.1 + (i % 3) * 0.3;
    const priceMax = Number((priceMin + 1.8).toFixed(2));
    const finalPriceMin = Number(priceMin.toFixed(2));
    const useCorrugated = i % 5 === 4;

    return {
      description: useCorrugated
        ? `Corrugated master cartons and shipper box plant in ${loc.city} serving FMCG dispatches.`
        : `${isFoodSafe ? 'FSSAI-certified' : 'Industrial non-food'} flexible pouch and laminate converter based in ${loc.city}.`,
      certifications: certs,
      offer: useCorrugated
        ? {
            title: 'Corrugated shipper cartons (5-ply)',
            description: 'High-strength brown kraft master cartons for retail snack and FMCG logistics.',
            quantity: `${15000 + i * 1000} units/month`,
            quantity_value: 15000 + i * 1000,
            quantity_unit: 'units',
            min_order: 2000,
            min_order_unit: 'units',
            price_min: 22,
            price_max: 42,
            price_unit: 'INR/unit',
            price_range_label: 'INR 22-42/unit',
            regions: adjustedRegions,
            certifications: certs,
            category_tags: ['corrugated boxes', 'cartons', 'secondary packaging', 'packaging'],
            is_spare_capacity: true
          }
        : {
            title: isFoodSafe
              ? 'Food-grade laminate pouches (printed)'
              : 'Printed industrial pouches & wraps',
            description: isFoodSafe
              ? 'Food-safe multilayer printed pouches for snacks, spices, and dry foods.'
              : 'General-purpose printed pouches without food-contact certification.',
            quantity: `${180000 + i * 25000} units/month`,
            quantity_value: 180000 + i * 25000,
            quantity_unit: 'units',
            min_order: minOrder,
            min_order_unit: 'units',
            price_min: finalPriceMin,
            price_max: priceMax,
            price_unit: 'INR/unit',
            price_range_label: `INR ${finalPriceMin}-${priceMax}/unit`,
            regions: adjustedRegions,
            certifications: certs,
            category_tags: isFoodSafe
              ? ['food-grade pouches', 'printed pouches', 'laminate pouches', 'flexible packaging', 'packaging']
              : ['printed pouches', 'stand-up pouches', 'packaging'],
            is_spare_capacity: true
          },
      need: {
        title: i % 2 === 0 ? 'BOPP & PET packaging film' : 'Rotogravure printing inks & adhesives',
        description: i % 2 === 0 ? 'Steady monthly supply of food-grade BOPP film rolls.' : 'Low-migration solventless adhesives for laminators.',
        quantity: `${3 + (i % 6)} tonnes/month`,
        quantity_value: 3 + (i % 6),
        quantity_unit: 'tonnes',
        budget_min: 145,
        budget_max: 195,
        budget_unit: 'INR/kg',
        budget_range: 'INR 145-195/kg',
        required_certifications: ['ISO 9001'],
        delivery_region: loc.state,
        delivery_regions: [loc.state],
        category_tags: i % 2 === 0 ? ['bopp film', 'pet film', 'raw materials', 'plastics'] : ['inks', 'adhesives', 'raw materials']
      }
    };
  }

  if (industry === 'Food Processing') {
    const isFssai = i % 5 !== 1;
    const certs = isFssai ? ['FSSAI', ...(i % 2 === 0 ? ['ISO 22000'] : [])] : [];
    const snackType = ['namkeen & savory snacks', 'extruded corn puffs', 'roasted dry snacks', 'spices & seasonings'][i % 4];
    const wantsContractMfg = i % 3 === 0;

    return {
      description: `${isFssai ? 'FSSAI-licensed' : 'Emerging D2C'} food brand and processor in ${loc.city} specializing in ${snackType}.`,
      certifications: certs,
      offer: {
        title: `Private-label ${snackType} line`,
        description: `Spare production capacity for retail and bulk ${snackType}.`,
        quantity: `${3 + (i % 10)} tonnes/month`,
        quantity_value: 3 + (i % 10),
        quantity_unit: 'tonnes',
        min_order: i % 3 === 2 ? 1500 : 400,
        min_order_unit: 'kg',
        price_min: 105 + (i % 5) * 8,
        price_max: 160 + (i % 5) * 10,
        price_unit: 'INR/kg',
        price_range_label: `INR ${105 + (i % 5) * 8}-${160 + (i % 5) * 10}/kg`,
        regions,
        certifications: certs,
        category_tags: ['food processing', 'namkeen', 'fried snacks', 'snacks', 'contract manufacturing'],
        is_spare_capacity: true
      },
      need: wantsContractMfg
        ? {
            title: `Contract manufacturer for ${snackType}`,
            description: `Seeking certified co-packing partner for monthly ${snackType} batches.`,
            quantity: `${1 + (i % 4)} tonnes/month`,
            quantity_value: 1 + (i % 4),
            quantity_unit: 'tonnes',
            budget_min: 110,
            budget_max: 175,
            budget_unit: 'INR/kg',
            budget_range: 'INR 110-175/kg',
            required_certifications: ['FSSAI'],
            delivery_region: i === 0 ? 'Madhya Pradesh' : loc.state,
            delivery_regions: [i === 0 ? 'Madhya Pradesh' : loc.state],
            category_tags: ['contract manufacturing', 'namkeen', 'fried snacks', 'snacks', 'food processing']
          }
        : {
            title: 'Food-grade printed pouches',
            description: 'Nitrogen-flushable barrier pouches for retail snack packs.',
            quantity: `${15000 + (i % 5) * 5000} units/month`,
            quantity_value: 15000 + (i % 5) * 5000,
            quantity_unit: 'units',
            budget_min: 2.6,
            budget_max: 4.5,
            budget_unit: 'INR/unit',
            budget_range: 'INR 2.6-4.5/unit',
            required_certifications: ['FSSAI'],
            delivery_region: loc.state,
            delivery_regions: [loc.state],
            category_tags: ['food-grade pouches', 'printed pouches', 'laminate pouches', 'packaging']
          }
    };
  }

  if (industry === 'Logistics') {
    const isColdChain = i % 3 === 0;
    const certs = i % 2 === 0 ? ['ISO 9001'] : ['ISO 9001', 'GDP'];
    return {
      description: `${isColdChain ? 'Temperature-controlled cold chain' : 'Part-truckload & FTL'} freight operator based in ${loc.city}.`,
      certifications: certs,
      offer: {
        title: isColdChain ? 'Cold-chain refrigerated freight' : 'Part-truckload freight service',
        description: `Daily scheduled lanes across ${regions.join(', ')} with live pod tracking.`,
        quantity: `${60 + i * 10} tonnes/week`,
        quantity_value: 60 + i * 10,
        quantity_unit: 'tonnes',
        min_order: 250 + (i % 3) * 150,
        min_order_unit: 'kg',
        price_min: 7,
        price_max: 16,
        price_unit: 'INR/kg',
        price_range_label: 'INR 7-16/kg',
        regions,
        certifications: certs,
        category_tags: isColdChain
          ? ['cold chain', 'refrigerated transport', 'logistics', 'freight']
          : ['ptl freight', 'part-truckload', 'logistics', 'transport'],
        is_spare_capacity: true
      },
      need: {
        title: i % 2 === 0 ? 'Fleet tracking software' : 'Corrugated pallet & wrap supplier',
        description: i % 2 === 0 ? 'Cloud GPS telematics & route optimization platform.' : 'Stretch wrap film and pallets for hub dispatch.',
        quantity: i % 2 === 0 ? `${30 + (i % 5) * 15} vehicles` : '2 tonnes/month',
        quantity_value: i % 2 === 0 ? 30 + (i % 5) * 15 : 2,
        quantity_unit: i % 2 === 0 ? 'vehicles' : 'tonnes',
        budget_min: i % 2 === 0 ? 35000 : 120,
        budget_max: i % 2 === 0 ? 85000 : 165,
        budget_unit: i % 2 === 0 ? 'INR/month' : 'INR/kg',
        budget_range: i % 2 === 0 ? 'INR 35,000-85,000/month' : 'INR 120-165/kg',
        required_certifications: i % 2 === 0 ? ['ISO 27001'] : ['ISO 9001'],
        delivery_region: loc.state,
        delivery_regions: [loc.state],
        category_tags: i % 2 === 0 ? ['fleet tracking', 'route optimisation', 'saas'] : ['stretch film', 'bopp film', 'packaging']
      }
    };
  }

  if (industry === 'Raw Materials') {
    const isFilm = i % 2 === 0;
    const certs = ['ISO 9001', ...(i % 3 === 0 ? ['ISO 14001'] : [])];
    return {
      description: `${isFilm ? 'BOPP & PET film' : 'Edible oil & seasoning'} bulk supplier operating out of ${loc.city}.`,
      certifications: certs,
      offer: {
        title: isFilm ? 'BOPP and CPP packaging films' : 'Food-grade edible oil & masala blends',
        description: isFilm
          ? 'High-clarity BOPP and barrier films for flexible packaging converters.'
          : 'Bulk refined palmolein oil and custom snack seasoning blends.',
        quantity: `${30 + i * 5} tonnes/month`,
        quantity_value: 30 + i * 5,
        quantity_unit: 'tonnes',
        min_order: 1 + (i % 3),
        min_order_unit: 'tonnes',
        price_min: isFilm ? 142 : 95,
        price_max: isFilm ? 188 : 138,
        price_unit: 'INR/kg',
        price_range_label: isFilm ? 'INR 142-188/kg' : 'INR 95-138/kg',
        regions,
        certifications: isFilm ? certs : ['FSSAI', 'ISO 9001'],
        category_tags: isFilm
          ? ['bopp film', 'pet film', 'packaging film', 'raw materials', 'plastics']
          : ['edible oil', 'spices', 'seasonings', 'raw materials', 'food processing'],
        is_spare_capacity: true
      },
      need: {
        title: 'Part-truckload freight across India',
        description: 'Scheduled industrial freight lanes for outbound bulk dispatches.',
        quantity: '25 tonnes/month',
        quantity_value: 25,
        quantity_unit: 'tonnes',
        budget_min: 5,
        budget_max: 13,
        budget_unit: 'INR/kg',
        budget_range: 'INR 5-13/kg',
        required_certifications: ['ISO 9001'],
        delivery_region: loc.state,
        delivery_regions: [loc.state],
        category_tags: ['ptl freight', 'logistics', 'transport', 'part-truckload']
      }
    };
  }

  if (industry === 'SaaS') {
    const isFleet = i % 2 === 0;
    const certs = i % 4 === 3 ? [] : ['ISO 27001'];
    return {
      description: `B2B cloud software provider in ${loc.city} automating ${isFleet ? 'fleet telematics & logistics' : 'SME procurement & ERP'}.`,
      certifications: certs,
      offer: {
        title: isFleet ? 'Fleet tracking & telematics SaaS' : 'SME ERP & procurement automation SaaS',
        description: isFleet
          ? 'Real-time vehicle tracking, fuel alerts, and automated dispatch software.'
          : 'Cloud inventory, purchase orders, and GST-compliant supplier portal.',
        quantity: '2,000 licenses',
        quantity_value: 2000,
        quantity_unit: 'licenses',
        min_order: 5,
        min_order_unit: 'licenses',
        price_min: isFleet ? 650 : 12000,
        price_max: isFleet ? 1250 : 35000,
        price_unit: isFleet ? 'INR/vehicle/month' : 'INR/month',
        price_range_label: isFleet ? 'INR 650-1250/vehicle/month' : 'INR 12,000-35,000/month',
        regions: ['Pan India'],
        certifications: certs,
        category_tags: isFleet
          ? ['fleet tracking', 'route optimisation', 'logistics saas', 'saas']
          : ['erp', 'procurement saas', 'inventory software', 'saas'],
        is_spare_capacity: true
      },
      need: {
        title: 'Reseller partners in tier-2 cities',
        description: 'B2B channel sales partners with manufacturing and logistics relationships.',
        quantity: '3 partners',
        quantity_value: 3,
        quantity_unit: 'partners',
        budget_min: null,
        budget_max: null,
        budget_unit: 'INR/month',
        budget_range: '15-25% revenue share',
        required_certifications: [],
        delivery_region: regions[0],
        delivery_regions: regions,
        category_tags: ['reseller partner', 'channel partner', 'tier-2 cities', 'saas distribution']
      }
    };
  }

  // FMCG Distribution
  return {
    description: `Regional FMCG distributor in ${loc.city} serving ${800 + i * 180}+ retail and general trade stores.`,
    certifications: i % 3 === 0 ? ['ISO 9001'] : [],
    offer: {
      title: `FMCG distribution (${800 + i * 180} outlets)`,
      description: `Established last-mile sales beat across ${regions.join(', ')}.`,
      quantity: `${800 + i * 180} outlets`,
      quantity_value: 800 + i * 180,
      quantity_unit: 'outlets',
      min_order: 150,
      min_order_unit: 'cartons',
      price_min: null,
      price_max: null,
      price_unit: 'margin',
      price_range_label: '9-14% trade margin',
      regions,
      certifications: [],
      category_tags: ['fmcg distribution', 'distributor', 'retail outlets', 'channel partner'],
      is_spare_capacity: true
    },
    need: {
      title: 'New packaged snack brands',
      description: 'Looking for fast-moving FSSAI-certified ethnic snacks and beverages.',
      quantity: `${250 + i * 30} cartons/month`,
      quantity_value: 250 + i * 30,
      quantity_unit: 'cartons',
      budget_min: null,
      budget_max: null,
      budget_unit: 'INR/carton',
      budget_range: 'Trade margin basis',
      required_certifications: ['FSSAI'],
      delivery_region: loc.state,
      delivery_regions: [loc.state],
      category_tags: ['packaged snacks', 'namkeen', 'snack brand', 'food processing', 'fmcg']
    }
  };
}

function getSeedCompanies() {
  return [...STARTER_COMPANIES, ...generateSyntheticCompanies()];
}

const INITIAL_CONNECTIONS = [
  {
    id: 'conn-1001',
    fromCompanyId: 'c007',
    fromCompanyName: 'Deccan Distributors',
    fromLocation: 'Hyderabad, TS',
    toCompanyId: 'c001',
    toCompanyName: 'Sharma Foods',
    toLocation: 'Bhopal, MP',
    matchType: 'capacity',
    matchScore: 86,
    matchReason:
      'Deccan Distributors seeks FSSAI-certified packaged snack brands for 4,000 retail outlets in TS/AP; Sharma Foods offers namkeen production with FSSAI.',
    matchedItem: 'New packaged snack brands ↔ Contract manufacturing of namkeen and snacks',
    passedConstraints: ['FSSAI Verified', 'Capacity Ready (8t/mo)', 'Trust 90+'],
    message:
      'Hi Sharma Foods team, we distribute FMCG snacks across 4,000 outlets in Telangana and Andhra Pradesh. Your FSSAI-certified namkeen line fits our upcoming festive assortment—can we review SKU pricing and shelf life?',
    status: 'Requested'
  },
  {
    id: 'conn-1002',
    fromCompanyId: 'c005',
    fromCompanyName: 'Vindhya Logistics',
    fromLocation: 'Jabalpur, MP',
    toCompanyId: 'c006',
    toCompanyName: 'RouteGrid Technologies',
    toLocation: 'Pune, MH',
    matchType: 'need',
    matchScore: 93,
    matchReason:
      'Exact fleet tracking & route optimisation match within Vindhya Logistics budget (INR 40k–90k/mo) with ISO 27001 security compliance.',
    matchedItem: 'Fleet tracking software ↔ Fleet tracking & route optimisation platform',
    passedConstraints: ['ISO 27001 Verified', 'Serves Pan India', 'Budget Fit'],
    message:
      'Hello RouteGrid team, we operate 75+ PTL trucks across central India and need GPS tracking + route optimisation within INR 40,000–90,000/month. Could we schedule a pilot demo next week?',
    status: 'In Discussion'
  },
  {
    id: 'conn-1003',
    fromCompanyId: 'c002',
    fromCompanyName: 'Narmada Flexipack',
    fromLocation: 'Indore, MP',
    toCompanyId: 'c008',
    toCompanyName: 'PolyFilm Industries',
    toLocation: 'Vadodara, GJ',
    matchType: 'need',
    matchScore: 92,
    matchReason:
      'PolyFilm supplies ISO 9001 certified BOPP films into Madhya Pradesh with MOQ 2 tonnes (below Narmada’s 5 tonnes/month requirement).',
    matchedItem: 'BOPP film supplier ↔ BOPP and PET films',
    passedConstraints: ['ISO 9001 Verified', 'Serves MP', 'MOQ 2t ≤ 5t'],
    message:
      'Hi PolyFilm Industries, we need 5 tonnes/month of metallized and transparent BOPP film delivered to Indore. Your pricing (INR 140–190/kg) and MOQ align well—please share lead times.',
    status: 'Closed'
  }
];

module.exports = {
  STARTER_COMPANIES,
  getSeedCompanies,
  INITIAL_CONNECTIONS
};
