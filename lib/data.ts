export interface ACChargerSpec {
  id: string;
  model: string;
  series: 'SmartCharge' | 'EasyCharge';
  power: string;
  phase: string;
  connection: string;
  accessControl: string;
  bestFor: string;
  features: string[];
}

export interface DCChargerSpec {
  id: string;
  model: string;
  powerRange: string;
  connectors: string;
  voltage: string;
  enclosure: string;
  bestFor: string;
  highlights: string[];
}

export interface PortableSpec {
  id: string;
  product: string;
  power: string;
  plug: string;
  length: string;
  rating: string;
  bestFor: string;
}

export interface PowerStationSpec {
  id: string;
  model: string;
  capacityWh: number;
  capacityLabel: string;
  ratedOutputW: number;
  ratedOutputLabel: string;
  fastCharge: string;
  solarInput: string;
  chemistry: string;
  cycles: string;
  upsSwitchover: string;
  bestFor: string;
}

export interface FAQItem {
  id: string;
  category:
    | 'Blaupunkt & PHS Energy'
    | 'EV Chargers'
    | 'Power & Backup'
    | 'Power Stations'
    | 'Costs & Buying';
  question: string;
  answer: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export interface GuideArticle {
  slug: string;
  title: string;
  pillar: string;
  targetQuery: string;
  readTime: string;
  updatedLabel: string;
  updatedAtIso: string;
  directAnswer: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedProductHref: string;
  relatedProductLabel: string;
  faqs: { question: string; answer: string }[];
}

export interface IndustrySolution {
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  recommendedHardware: string;
  electricalNote: string;
  outcomes: string[];
  ctaText: string;
  productHref: string;
}

export interface CityCoverage {
  city: string;
  areas: string;
  gridContext: string;
  commonInstall: string;
  surveyLeadTime: string;
}

export const AC_CHARGERS: ACChargerSpec[] = [
  {
    id: 'smartcharge-11-cable',
    model: 'SmartCharge 11 with Cable',
    series: 'SmartCharge',
    power: '11kW (configurable 7.4kW single-phase)',
    phase: 'Three-phase / Single-phase compatible',
    connection: 'Fixed 5m Type 2 cable',
    accessControl: 'Monta app, Wi-Fi, OCPP 1.6',
    bestFor: 'Homes that want app scheduling, energy monitoring and dynamic load balancing',
    features: [
      'Monta app remote start, stop and overnight scheduling',
      'Dynamic load balancing prevents tripping home breakers',
      'OCPP 1.6 open protocol ready',
      'Integrated DC fault protection and weather-sealed housing',
    ],
  },
  {
    id: 'smartcharge-22-socket',
    model: 'SmartCharge 22 with Socket',
    series: 'SmartCharge',
    power: '22kW',
    phase: 'Three-phase',
    connection: 'Type 2 socket (fits any Type 2 cable)',
    accessControl: 'Monta app, Wi-Fi, OCPP 1.6',
    bestFor: 'Corporate offices, boutique hotels and residential estates',
    features: [
      'Universal Type 2 socket for visitors and multi-EV households',
      'Price-dependent and off-peak charging via Monta app',
      'Dynamic load management across shared estate circuits',
      'OCPP 1.6 backend billing and access reporting',
    ],
  },
  {
    id: 'easycharge-11-cable',
    model: 'EasyCharge 11 with Cable',
    series: 'EasyCharge',
    power: '11kW (configurable 7.4kW single-phase)',
    phase: 'Three-phase / Single-phase compatible',
    connection: 'Fixed 5m Type 2 cable',
    accessControl: 'RFID card access',
    bestFor: 'Shared driveways, residential compounds and staff parking',
    features: [
      'Plug-and-charge simplicity with secure RFID card authorisation',
      'No Wi-Fi dependency for straightforward daily operation',
      'Heavy-duty fixed 5m Type 2 tethered lead',
      'Built to European safety and weather-resistance standards',
    ],
  },
  {
    id: 'easycharge-22-socket',
    model: 'EasyCharge 22 with Socket',
    series: 'EasyCharge',
    power: '22kW',
    phase: 'Three-phase',
    connection: 'Type 2 socket',
    accessControl: 'RFID card access',
    bestFor: 'Workplaces, commercial car parks and gated estates',
    features: [
      'Up to 22kW AC delivery on three-phase commercial supplies',
      'RFID card control keeps usage restricted to authorised drivers',
      'Clean wall or pedestal mounting with recessed Type 2 socket',
      'Low-maintenance German-engineered hardware',
    ],
  },
];

export const DC_CHARGERS: DCChargerSpec[] = [
  {
    id: 'dc-40kw-single',
    model: '40kW DC Single',
    powerRange: '30kW to 40kW',
    connectors: 'CCS2',
    voltage: '150V to 1000V',
    enclosure: 'IP55 Weatherproof',
    bestFor: 'Hotels, corporate offices, restaurants and smaller commercial sites',
    highlights: [
      'Compact footprint suited to hospitality car parks and office forecourts',
      '150V–1000V output supports both 400V and 800V EV battery platforms',
      'OCPP compliant for automated payment and operator dashboards',
      'Remote diagnostics and firmware maintenance',
    ],
  },
  {
    id: 'dc-160kw-dual',
    model: '160kW DC Dual',
    powerRange: '60kW to 160kW',
    connectors: 'Dual CCS2',
    voltage: '150V to 1000V',
    enclosure: 'IP55 Heavy-Duty',
    bestFor: 'Highways, shopping malls, fuel stations and commercial fleet depots',
    highlights: [
      'Charges two EVs simultaneously with dynamic power sharing',
      'Rapid 20–80% turnaround in under an hour for high-turnover sites',
      'Dynamic load balancing protects site transformers',
      'Scalable Blaupunkt DC architecture up to 400kW for flagship hubs',
    ],
  },
  {
    id: 'dc-160kw-mixed',
    model: '160kW DC Mixed (CCS2 + GB/T)',
    powerRange: '60kW to 160kW',
    connectors: 'CCS2 + GB/T',
    voltage: '150V to 1000V',
    enclosure: 'IP55 Heavy-Duty',
    bestFor: 'Public hubs and commercial sites serving both European and Chinese import EVs',
    highlights: [
      'Dedicated CCS2 and GB/T guns serve Nigeria’s diverse EV vehicle park',
      'Eliminates adapter friction for BYD, Geely, Chery and other GB/T imports',
      'OCPP 1.6/2.0 ready for per-kWh or per-session revenue billing',
      'Engineered for tropical outdoor operation with active thermal management',
    ],
  },
];

export const PORTABLE_CHARGERS: PortableSpec[] = [
  {
    id: 'portable-schuko',
    product: 'Blaupunkt Portable Charger, Schuko',
    power: '3.7kW (16A single-phase)',
    plug: 'Household Schuko socket',
    length: '6m or 8m',
    rating: 'IP65 waterproof · UL94 V-0 flame resistant',
    bestFor: 'Flexible backup charging at home, family visits or travel on a dedicated circuit',
  },
  {
    id: 'portable-red-cee',
    product: 'Blaupunkt Portable Charger, Red CEE',
    power: '11kW (16A three-phase)',
    plug: '16A Red CEE industrial socket',
    length: '6m',
    rating: 'IP65 waterproof · UL94 V-0 flame resistant',
    bestFor: 'Faster portable three-phase charging at workshops, estates or sites with CEE outlets',
  },
  {
    id: 'type-2-cable',
    product: 'Blaupunkt Type 2 Charging Cable',
    power: 'Up to 22kW (16A & 32A options)',
    plug: 'Type 2 to Type 2',
    length: '2m, 5m or 8m',
    rating: 'IP65 waterproof · 2+ ton crush resistance',
    bestFor: 'Connecting your EV to socketed AC wallboxes at offices, hotels and public stations',
  },
  {
    id: 'ev-adapters',
    product: 'EV Charging Adapters (CCS2 / GB/T)',
    power: 'Model-dependent AC & DC ratings',
    plug: 'Type 1 / Type 2 / CCS2 / GB/T options',
    length: 'Compact inline adapter',
    rating: 'Tested thermal & locking protection',
    bestFor: 'Bridging imported vehicle port standards safely with verified hardware',
  },
];

export const POWER_STATIONS: PowerStationSpec[] = [
  {
    id: 'juicebox-500',
    model: 'JuiceBox 500',
    capacityWh: 500,
    capacityLabel: '500Wh',
    ratedOutputW: 800,
    ratedOutputLabel: '800W',
    fastCharge: '0–80% under 1 hour',
    solarInput: 'Up to 200W solar',
    chemistry: 'LiFePO4',
    cycles: '3,500+ cycles (~10 yrs daily)',
    upsSwitchover: '<10ms UPS mode',
    bestFor: 'Workstations, laptops, Starlink/Wi-Fi routers, POS terminals and mobile shoots',
  },
  {
    id: 'juicebox-1000',
    model: 'JuiceBox 1000',
    capacityWh: 1024,
    capacityLabel: '1,024Wh',
    ratedOutputW: 1800,
    ratedOutputLabel: '1,800W',
    fastCharge: '0–80% under 40 mins',
    solarInput: 'Up to 500W solar',
    chemistry: 'LiFePO4',
    cycles: '3,500+ cycles (~10 yrs daily)',
    upsSwitchover: '<10ms UPS mode',
    bestFor: 'Home backup for TV, fans, lighting, routers and small office equipment during outages',
  },
  {
    id: 'juicebox-2000',
    model: 'JuiceBox 2000',
    capacityWh: 2048,
    capacityLabel: '2,048Wh',
    ratedOutputW: 2400,
    ratedOutputLabel: '2,400W',
    fastCharge: '0–80% under 1 hour',
    solarInput: 'Up to 500W solar',
    chemistry: 'LiFePO4',
    cycles: '3,500+ cycles (~10 yrs daily)',
    upsSwitchover: '<10ms UPS mode',
    bestFor: 'Extended outage coverage, small shops, outdoor events, photography rigs and site work',
  },
];

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: 'residential',
    title: 'Residential & Estates',
    shortLabel: 'Homes & Estates',
    summary:
      'Safe overnight charging for private residences and load-balanced shared charging for gated estates in Lagos, Abuja and beyond.',
    recommendedHardware: 'Blaupunkt SmartCharge 11 / 22 · EasyCharge 11',
    electricalNote:
      'Single-phase homes support up to 7.4kW; three-phase compounds unlock 11kW and 22kW. Dynamic load balancing prevents household trips.',
    outcomes: [
      'Wake up to a full battery without relying on scarce public stations',
      'Schedule charging during off-peak grid hours or daytime solar generation',
      'RFID or Monta app access control for multi-tenant estate car parks',
    ],
    ctaText: 'Find Your Home EV Charger',
    productHref: '/ev-chargers/ac-chargers',
  },
  {
    id: 'hospitality',
    title: 'Hotels & Hospitality',
    shortLabel: 'Hotels',
    summary:
      'Attract premium guests and corporate travellers with destination AC wallboxes and 40kW DC fast chargers integrated into your property.',
    recommendedHardware: 'SmartCharge 22 with Socket · 40kW DC Single',
    electricalNote:
      'Automated OCPP billing allows complimentary VIP access via RFID or paid per-kWh guest sessions without front-desk friction.',
    outcomes: [
      'Differentiate your hotel as an EV-ready hospitality destination',
      'Generate ancillary car park revenue via OCPP network software',
      'Serve visiting executives with Type 2 AC and CCS2 DC compatibility',
    ],
    ctaText: 'Request a Hospitality Consultation',
    productHref: '/ev-chargers/dc-fast-chargers',
  },
  {
    id: 'retail',
    title: 'Shopping Malls & Retail',
    shortLabel: 'Malls & Retail',
    summary:
      'Increase shopper dwell time and convert high-traffic parking bays into recurring commercial charging revenue.',
    recommendedHardware: '160kW DC Dual · 160kW DC Mixed (CCS2 + GB/T)',
    electricalNote:
      'Mixed CCS2 and GB/T configurations ensure both European EVs and Chinese imports can fast-charge while shoppers browse.',
    outcomes: [
      'Top up 20% to 80% during a standard 35–50 minute retail visit',
      'Dynamic power sharing balances dual vehicles across existing transformer limits',
      'IP55 weatherproof cabinets built for outdoor Nigerian forecourts',
    ],
    ctaText: 'Request a Commercial Assessment',
    productHref: '/business',
  },
  {
    id: 'fuel-stations',
    title: 'Fuel Stations & Highways',
    shortLabel: 'Fuel Stations',
    summary:
      'Future-proof filling station forecourts and intercity corridors with high-capacity 60kW to 160kW+ Blaupunkt DC fast charging hubs.',
    recommendedHardware: '160kW DC Mixed · Scalable DC Hubs up to 400kW',
    electricalNote:
      'PHS Energy supports site feasibility, load planning, transformer coordination, civil pads, and OCPP payment integration.',
    outcomes: [
      'Capture early-mover advantage across Nigeria’s expanding EV corridors',
      'Boost forecourt convenience store sales during rapid charging stops',
      'Remote telemetry, fault diagnostics and local spare-parts backing from PHS',
    ],
    ctaText: 'Discuss Your Forecourt Project',
    productHref: '/business',
  },
  {
    id: 'fleets',
    title: 'Corporate Offices & EV Fleets',
    shortLabel: 'Offices & Fleets',
    summary:
      'Keep executive vehicles, ride-hailing cars and commercial delivery fleets charged reliably with scheduled depot management.',
    recommendedHardware: 'EasyCharge 22 · SmartCharge 22 · 40kW–160kW DC',
    electricalNote:
      'OCPP 1.6 and load management coordinate dozens of chargers simultaneously without costly peak-demand spikes.',
    outcomes: [
      'Lower fleet operating cost per kilometre versus petrol or diesel',
      'Automated energy metering per driver or cost centre via RFID/app',
      'Single accountable local partner for hardware, commissioning and servicing',
    ],
    ctaText: 'Plan Your Fleet Charging Depot',
    productHref: '/business',
  },
  {
    id: 'government',
    title: 'Government & Public Infrastructure',
    shortLabel: 'Government',
    summary:
      'Certified, standards-compliant charging deployments for ministries, parastatals, universities and municipal mobility initiatives.',
    recommendedHardware: 'Full Blaupunkt AC & DC Ecosystem (7.4kW to 400kW)',
    electricalNote:
      'Backed by PHS (Pro Hands Supplies) logistics and verifiable manufacturer warranties aligned with Nigeria’s 60% by 2050 EV policy target.',
    outcomes: [
      'Authentic European-certified hardware with documented compliance',
      'Nationwide supply chain and installation coordination across states',
      'Training for facility engineering teams and ongoing technical support',
    ],
    ctaText: 'Discuss Institutional Procurement',
    productHref: '/contact',
  },
];

export const CITY_COVERAGE: CityCoverage[] = [
  {
    city: 'Lagos',
    areas: 'Victoria Island, Ikoyi, Lekki, Ikeja, Surulere, Magodo & Mainland',
    gridContext:
      'High concentration of Band A feeders, estate diesel/gas microgrids and hybrid solar-inverter residences.',
    commonInstall:
      'SmartCharge 11/22kW home wallboxes with dynamic load balancing, plus 40kW–160kW DC commercial hubs.',
    surveyLeadTime: '24–48 hours',
  },
  {
    city: 'Abuja',
    areas: 'Maitama, Asokoro, Wuse II, Gwarinpa, Jabi & Central Business District',
    gridContext:
      'Spacious residential compounds with three-phase availability and growing hotel, mall and institutional EV fleets.',
    commonInstall:
      '22kW three-phase AC wallboxes for compounds & offices, plus Mixed CCS2 + GB/T DC fast chargers.',
    surveyLeadTime: '48–72 hours',
  },
  {
    city: 'Port Harcourt',
    areas: 'GRA Phase 1–3, Trans-Amadi, Peter Odili Road & Corporate Estates',
    gridContext:
      'Corporate energy-sector compounds requiring surge-protected, humid-climate IP55/IP65 charging installations.',
    commonInstall:
      'Weather-sealed AC home & workplace wallboxes, plus JuiceBox LiFePO4 backup for remote site offices.',
    surveyLeadTime: '3–5 business days',
  },
  {
    city: 'Ibadan',
    areas: 'Bodija, Jericho, Oluyole, Akobo & Lagos–Ibadan Corridor',
    gridContext:
      'Emerging residential EV ownership and strategic intercity corridor linking Lagos with southwest commercial hubs.',
    commonInstall:
      'Single-phase 7.4kW residential setups, solar-integrated wallboxes and corridor commercial planning.',
    surveyLeadTime: '3–5 business days',
  },
];

export const ALL_FAQS: FAQItem[] = [
  // Blaupunkt & PHS Energy
  {
    id: 'faq-official-distributor',
    category: 'Blaupunkt & PHS Energy',
    question: 'Who is the official Blaupunkt EV distributor in Nigeria?',
    answer:
      'PHS Energy is the official distributor of Blaupunkt EV chargers and portable power stations in Nigeria. Operating as part of PHS (Pro Hands Supplies), we supply genuine AC wallboxes, DC fast chargers, portable chargers, cables and JuiceBox power stations with local stock, certified installation and after-sales support nationwide.',
    relatedHref: '/about',
    relatedLabel: 'About PHS Energy',
  },
  {
    id: 'faq-blaupunkt-brand',
    category: 'Blaupunkt & PHS Energy',
    question: 'Is Blaupunkt a good brand for EV chargers?',
    answer:
      'Yes. Blaupunkt is a German brand founded in Berlin in 1924, known globally for its blue dot quality seal across automotive electronics. Its EV charging portfolio is tested and certified to international electrical safety and performance standards, spanning 3.7kW portable units up to 400kW commercial DC stations.',
    relatedHref: '/ev-chargers',
    relatedLabel: 'Explore Blaupunkt Chargers',
  },
  {
    id: 'faq-where-to-buy',
    category: 'Blaupunkt & PHS Energy',
    question: 'Where can I buy Blaupunkt EV chargers in Lagos or Abuja?',
    answer:
      'You can buy genuine Blaupunkt EV chargers directly from PHS Energy. We hold local stock and provide site surveys, supply and certified installation across Lagos, Abuja, Port Harcourt, Ibadan and nationwide commercial sites.',
    relatedHref: '/installation',
    relatedLabel: 'View Installation Coverage',
  },
  {
    id: 'faq-warranty',
    category: 'Blaupunkt & PHS Energy',
    question: 'Do Blaupunkt chargers come with a warranty in Nigeria?',
    answer:
      'Yes. Every authentic Blaupunkt EV charger and JuiceBox power station purchased through PHS Energy carries manufacturer warranty backing supported locally in Nigeria, eliminating grey-import risks and overseas shipping delays. Exact warranty terms per product line are confirmed on your official quote.',
    relatedHref: '/contact',
    relatedLabel: 'Request Official Quote',
  },

  // EV Chargers
  {
    id: 'faq-ac-vs-dc',
    category: 'EV Chargers',
    question: 'What is the difference between AC and DC charging?',
    answer:
      'AC chargers feed mains alternating current to your car’s onboard charger and are ideal for overnight home and workplace charging. DC fast chargers convert power inside the charging cabinet and feed the battery directly, enabling rapid 20–80% sessions in tens of minutes for malls, hotels, highways and fleets.',
    relatedHref: '/ev-chargers',
    relatedLabel: 'Compare AC & DC Chargers',
  },
  {
    id: 'faq-charge-time',
    category: 'EV Chargers',
    question: 'How long does it take to charge an electric car?',
    answer:
      'Charging duration depends on your vehicle battery size, onboard AC limit and charger power. As a practical guide, a 60kWh battery takes roughly 16 hours on a 3.7kW socket charger, about 8 hours on 7.4kW, about 6 hours on 11kW, and under an hour from 20% to 80% on a 60kW or faster DC charger.',
    relatedHref: '/ev-chargers/ac-chargers',
    relatedLabel: 'See AC Wallboxes',
  },
  {
    id: 'faq-wall-socket',
    category: 'EV Chargers',
    question: 'Can I charge my EV from a normal wall socket?',
    answer:
      'Yes, using a dedicated portable EV charger such as the Blaupunkt 3.7kW Schuko charger on a properly earthed, sound dedicated circuit. However, socket charging is slow and carries higher thermal stress over long sessions; a dedicated wall-mounted AC wallbox is significantly faster and safer for everyday Nigerian home charging.',
    relatedHref: '/ev-chargers/portable-chargers',
    relatedLabel: 'View Portable Chargers',
  },
  {
    id: 'faq-home-power',
    category: 'EV Chargers',
    question: 'What charger power do I need for my home?',
    answer:
      'Most Nigerian homes have single-phase electrical supply, which supports EV wallboxes up to 7.4kW. If your residence or estate compound has three-phase power, an 11kW or 22kW Blaupunkt wallbox provides faster charging—subject to your vehicle’s onboard AC limit (commonly 7kW to 11kW). We verify both during your free site survey.',
    relatedHref: '/ev-chargers/ac-chargers',
    relatedLabel: 'Explore AC Wallboxes',
  },
  {
    id: 'faq-which-plug',
    category: 'EV Chargers',
    question: 'Which plug does my car use — Type 2, CCS2 or GB/T?',
    answer:
      'Most European, Korean and GCC-spec EVs in Nigeria use Type 2 for AC charging and CCS2 for DC fast charging. Many Chinese EV imports (such as specific BYD, Geely or Chery imports) use the GB/T standard. Always check your vehicle’s charging port; PHS Energy supplies Type 2, CCS2, Mixed CCS2 + GB/T DC stations, and verified adapters.',
    relatedHref: '/ev-chargers/dc-fast-chargers',
    relatedLabel: 'See CCS2 & GB/T Chargers',
  },
  {
    id: 'faq-any-car',
    category: 'EV Chargers',
    question: 'Does a Blaupunkt AC charger work with any electric car, including Chinese EVs?',
    answer:
      'Blaupunkt AC chargers work directly with any electric vehicle equipped with a Type 2 port, which covers the majority of EVs sold in Nigeria. For Chinese imports with a GB/T AC port or North American Type 1 imports, a properly rated adapter or matching cable configuration is used after confirming compatibility with our team.',
    relatedHref: '/contact',
    relatedLabel: 'Check Vehicle Compatibility',
  },
  {
    id: 'faq-phone-control',
    category: 'EV Chargers',
    question: 'Can I control my charger from my phone?',
    answer:
      'Yes. Blaupunkt SmartCharge wallboxes connect via Wi-Fi to the Monta app (with OCPP 1.6 support), letting you start or stop sessions remotely, schedule charging for solar hours or off-peak tariffs, and track kWh usage directly from your smartphone.',
    relatedHref: '/ev-chargers/ac-chargers',
    relatedLabel: 'View SmartCharge Series',
  },
  {
    id: 'faq-load-balancing',
    category: 'EV Chargers',
    question: 'What is dynamic load balancing?',
    answer:
      'Dynamic load balancing monitors your building’s live electrical draw and automatically scales down EV charging power when air conditioners, pumps or kitchen appliances switch on. Once household load drops, charging ramps back up—protecting your main breaker and supply from overload.',
    relatedHref: '/installation',
    relatedLabel: 'How Site Installation Works',
  },

  // Power & Backup
  {
    id: 'faq-generator',
    category: 'Power & Backup',
    question: 'Can I charge an EV with a generator in Nigeria?',
    answer:
      'Yes, provided the generator is properly sized, produces clean stable voltage and frequency with sound earthing, and the charger current is dialed down safely. Small petrol "I better pass my neighbour" generators are unsuitable and can trip or damage charging electronics. Always have a qualified electrician size your generator setup first.',
    relatedHref: '/ev-guide/charge-ev-with-generator-nigeria',
    relatedLabel: 'Read Generator Charging Guide',
  },
  {
    id: 'faq-solar',
    category: 'Power & Backup',
    question: 'Can I charge an EV with solar power?',
    answer:
      'Yes. A properly sized solar array paired with a hybrid inverter and lithium battery storage can power a Blaupunkt AC wallbox cleanly. Daytime charging directly from rooftop solar is the lowest-cost, quietest way to run an electric vehicle in Nigeria.',
    relatedHref: '/ev-guide/solar-ev-charging-nigeria',
    relatedLabel: 'Read Solar EV Guide',
  },
  {
    id: 'faq-nepa-cut',
    category: 'Power & Backup',
    question: 'What happens if NEPA takes light while my car is charging?',
    answer:
      'Charging pauses safely and automatically resumes once grid power returns or your clean backup system engages. Both your electric vehicle and Blaupunkt wallbox incorporate built-in electrical protection, though we also install dedicated surge protection (SPD) and RCBO breakers suited to Nigerian voltage fluctuations.',
    relatedHref: '/installation',
    relatedLabel: 'Installation Protection Specs',
  },

  // Power Stations
  {
    id: 'faq-what-is-power-station',
    category: 'Power Stations',
    question: 'What is a portable power station?',
    answer:
      'A portable power station is a self-contained rechargeable LiFePO4 battery with built-in AC sockets, USB ports and a pure sine wave inverter. It silently powers laptops, routers, TVs, fans and small appliances with zero fuel or fumes, recharging from the wall, a vehicle 12V port or solar panels.',
    relatedHref: '/power-stations',
    relatedLabel: 'Compare JuiceBox Models',
  },
  {
    id: 'faq-juicebox-runtime',
    category: 'Power Stations',
    question: 'How long will a JuiceBox power my home during an outage?',
    answer:
      'Runtime equals usable battery capacity (factoring roughly 85% inverter efficiency) divided by your connected appliance wattage. For example, a JuiceBox 1000 (1,024Wh) powers a 100W setup of a standing fan, Wi-Fi router and LED lighting for roughly 8 to 9 hours. Note that JuiceBox is built for selected appliances—not an entire household or EV charging.',
    relatedHref: '/power-stations',
    relatedLabel: 'Try the Runtime Calculator',
  },
  {
    id: 'faq-juicebox-solar',
    category: 'Power Stations',
    question: 'Can a JuiceBox charge from solar panels?',
    answer:
      'Yes. The Blaupunkt JuiceBox 1000 and JuiceBox 2000 accept up to 500W of solar panel input, while the compact JuiceBox 500 accepts up to 200W—allowing silent daytime recharging even during extended grid outages.',
    relatedHref: '/power-stations',
    relatedLabel: 'View JuiceBox Specs',
  },
  {
    id: 'faq-power-station-vs-gen',
    category: 'Power Stations',
    question: 'Is a portable power station better than an inverter or generator?',
    answer:
      'For desks, Wi-Fi routers, TVs, fans, POS terminals and short-to-medium outages, a JuiceBox LiFePO4 power station is cleaner, silent, fume-free, portable and requires zero wiring installation. For whole-house heavy loads or daily EV charging, combine rooftop solar, a larger inverter-battery system and a smart AC wallbox.',
    relatedHref: '/ev-guide/best-portable-power-station-nigeria',
    relatedLabel: 'Read Power Station Guide',
  },

  // Costs & Buying
  {
    id: 'faq-charger-cost',
    category: 'Costs & Buying',
    question: 'How much does an EV charger cost in Nigeria?',
    answer:
      'EV charger pricing in Nigeria depends on hardware category (3.7kW portable cable, 7.4kW–22kW AC wallbox, or 40kW–160kW commercial DC fast charger), connector configuration and site installation scope. Contact PHS Energy for current Naira pricing and a tailored quote for your vehicle and property.',
    relatedHref: '/contact',
    relatedLabel: 'Request Naira Quote',
  },
  {
    id: 'faq-install-cost',
    category: 'Costs & Buying',
    question: 'How much does EV charger installation cost?',
    answer:
      'Installation cost depends on cable run distance from your distribution board, single-phase versus three-phase supply, earthing condition, and required RCBO/surge protection upgrades. PHS Energy conducts a free site survey and provides a fixed, transparent installation quote before work begins.',
    relatedHref: '/installation',
    relatedLabel: 'Book a Free Site Survey',
  },
  {
    id: 'faq-vat-duty',
    category: 'Costs & Buying',
    question: 'Do I pay VAT or import duty on EVs in Nigeria?',
    answer:
      'Nigeria made electric vehicles VAT exempt in 2024 and reduced EV import duty from 5% to zero in 2026 under national clean-mobility policy, significantly improving ownership economics. Confirm current customs and tax treatment on charging accessories with PHS Energy at the time of quotation.',
    relatedHref: '/ev-guide',
    relatedLabel: 'Read 2026 Nigeria EV Guide',
  },
  {
    id: 'faq-commercial-revenue',
    category: 'Costs & Buying',
    question: 'Can my business earn money from EV charging?',
    answer:
      'Yes. Malls, hotels, estates, office complexes and fuel stations can monetise public and semi-public charging per kWh or per session. Blaupunkt DC fast chargers and SmartCharge AC units are OCPP compliant, connecting smoothly to commercial billing and charging network platforms.',
    relatedHref: '/business',
    relatedLabel: 'Explore Commercial Solutions',
  },
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: 'ev-charger-cost-nigeria',
    title: 'How Much Does an EV Charger Cost in Nigeria?',
    pillar: 'Home EV Charging',
    targetQuery: 'EV charger price in Nigeria',
    readTime: '6 min read',
    updatedLabel: 'Updated November 2026',
    updatedAtIso: '2026-11-28',
    directAnswer:
      'The total cost of an EV charger in Nigeria has two parts: the charging hardware (ranging from 3.7kW portable cables and 7.4kW–22kW AC home wallboxes to 40kW–160kW commercial DC stations) and certified electrical installation. PHS Energy provides transparent Naira quotes following a free site survey of your property.',
    sections: [
      {
        heading: 'What determines the price of EV charging hardware?',
        paragraphs: [
          'Not every electric car owner needs the same hardware. A homeowner driving 40–80 kilometres daily in Lagos or Abuja is well served by a Blaupunkt SmartCharge or EasyCharge AC wallbox, while a shopping mall or highway filling station requires a three-phase commercial DC fast charger rated between 40kW and 160kW.',
          'Smart connectivity also shapes hardware pricing. Blaupunkt SmartCharge models include Wi-Fi, OCPP 1.6, Monta app control and dynamic load balancing—features that protect Nigerian household breakers and allow scheduled solar or off-peak charging.',
        ],
        bullets: [
          'Portable EV Chargers (3.7kW Schuko / 11kW Red CEE): entry-level flexibility for travel or occasional backup use.',
          'AC Home & Workplace Wallboxes (7.4kW / 11kW / 22kW): the daily standard for homes, estates and offices.',
          'Commercial DC Fast Chargers (40kW Single / 160kW Dual or Mixed CCS2 + GB/T): built for revenue-generating public hubs and fleet depots.',
        ],
      },
      {
        heading: 'What affects EV charger installation cost in Lagos, Abuja and nationwide?',
        paragraphs: [
          'Hardware is only half of a safe installation. A qualified electrical installer must inspect your distribution board capacity, available voltage, single-phase versus three-phase configuration, earthing resistance, and the cable distance between your DB and garage parking bay.',
          'In Nigerian homes where grid power switches between DISCO supply, estate generators and solar inverters, dedicated Type A/B residual current protection (RCBO) and surge protection devices (SPD) are essential investments that protect both your wallbox and your vehicle’s onboard charger.',
        ],
      },
    ],
    relatedProductHref: '/ev-chargers/ac-chargers',
    relatedProductLabel: 'Explore Blaupunkt AC Wallboxes',
    faqs: [
      {
        question: 'Does PHS Energy publish fixed installation prices online?',
        answer:
          'Because cable length, earthing quality and distribution board layouts vary significantly across Nigerian homes and estates, PHS Energy provides a fixed written quote after a free site survey.',
      },
      {
        question: 'Are genuine Blaupunkt chargers cheaper in the long run than grey imports?',
        answer:
          'Yes. Official units supplied by PHS Energy carry local manufacturer warranty support, verified safety certifications and access to spare parts, avoiding costly failures caused by uncertified chargers on unstable power.',
      },
    ],
  },
  {
    slug: 'charge-electric-car-at-home-nigeria',
    title: 'How to Charge an Electric Car at Home in Nigeria',
    pillar: 'Home EV Charging',
    targetQuery: 'charge EV at home Nigeria',
    readTime: '7 min read',
    updatedLabel: 'Updated November 2026',
    updatedAtIso: '2026-11-28',
    directAnswer:
      'Most EV owners in Nigeria charge overnight at home using either a dedicated wall-mounted AC charger (7.4kW single-phase or 11kW–22kW three-phase) or a 3.7kW portable charger on a sound dedicated circuit. Installing a Blaupunkt wallbox with dynamic load balancing is faster, safer and lets you schedule charging from your phone.',
    sections: [
      {
        heading: 'Single-phase vs three-phase Nigerian residential supply',
        paragraphs: [
          'Most private residences in Nigeria run on single-phase electricity, which comfortably supports up to 7.4kW AC charging—replenishing a typical 60kWh battery in roughly 8 hours overnight. Larger homes and estates with three-phase supply can unlock 11kW (roughly 6 hours) or 22kW wallboxes.',
          'Always check your vehicle’s onboard AC charger limit as well: many EVs accept 7kW to 11kW on AC even if plugged into a 22kW wallbox. PHS Energy confirms both your house supply and car specifications during your free site survey.',
        ],
      },
      {
        heading: 'Why a dedicated wallbox beats a standard household socket',
        paragraphs: [
          'Standard 13A domestic sockets were not designed to pull maximum current continuously for 14 to 16 hours every night. Loose contacts or undersized wiring can overheat.',
          'A properly installed Blaupunkt SmartCharge or EasyCharge wallbox sits on its own dedicated circuit breaker with surge protection, proper earthing and temperature-monitored charging—giving you effortless plug-in convenience every evening.',
        ],
      },
    ],
    relatedProductHref: '/ev-chargers/ac-chargers',
    relatedProductLabel: 'Compare Home AC Wallboxes',
    faqs: [
      {
        question: 'Is a 7.4kW home charger enough for daily driving in Lagos or Abuja?',
        answer:
          'Yes. A 7.4kW wallbox adds roughly 35 to 45 kilometres of range per hour, easily topping up a full week’s urban commute in a single overnight session.',
      },
      {
        question: 'Can I install a home charger in a rented estate apartment?',
        answer:
          'With estate management permission, yes. EasyCharge RFID units prevent unauthorised neighbours from using your charger, and the wallbox can be uninstalled and relocated if you move.',
      },
    ],
  },
  {
    slug: 'charge-ev-with-generator-nigeria',
    title: 'Can You Charge an Electric Car With a Generator?',
    pillar: 'Power & Backup',
    targetQuery: 'charge EV with generator',
    readTime: '6 min read',
    updatedLabel: 'Updated November 2026',
    updatedAtIso: '2026-11-28',
    directAnswer:
      'Yes, but carefully. A generator can charge an EV if it is large enough, produces clean stable voltage with proper earthing, and the charger current is set to a lower draw. Small petrol "I better pass my neighbour" generators are not suitable. Many Nigerian owners pair a smart wallbox with solar and battery backup instead, which is quieter and cheaper to run.',
    sections: [
      {
        heading: 'Generator sizing, clean sine wave and earthing requirements',
        paragraphs: [
          'Electric vehicles and certified European wallboxes perform strict ground-fault and voltage-stability checks before closing the charging relay. Open-frame budget generators with floating neutrals or erratic frequency swings frequently cause chargers to fault and refuse to start.',
          'For 3.7kW charging, a well-maintained 8kVA–10kVA+ diesel or inverter generator with dedicated earthing and headroom for household loads is typically considered; 7.4kW charging demands substantially larger estate-grade diesel or gas generation. Never run a generator near 100% continuous load while charging an EV.',
        ],
      },
      {
        heading: 'How SmartCharge load balancing protects your home setup',
        paragraphs: [
          'When an estate generator or grid supply also runs air conditioners and bore-hole pumps, sudden load spikes can trip breakers. Blaupunkt SmartCharge wallboxes support dynamic load balancing and adjustable current limits via the Monta app, automatically stepping charging down when heavy home loads kick in.',
          'Have a qualified PHS Energy electrical engineer review your exact generator kVA rating, changeover switch and earthing bond before attempting generator EV charging.',
        ],
      },
    ],
    relatedProductHref: '/installation',
    relatedProductLabel: 'Book an Electrical Site Survey',
    faqs: [
      {
        question: 'Why did my EV charger refuse to start on my generator?',
        answer:
          'Most EV chargers detect missing earth-neutral bonding, unstable voltage, or excessive harmonic distortion on smaller generators and pause intentionally to protect your vehicle’s onboard electronics.',
      },
    ],
  },
  {
    slug: 'solar-ev-charging-nigeria',
    title: 'Solar EV Charging in Nigeria: What You Need',
    pillar: 'Power & Backup',
    targetQuery: 'solar EV charger Nigeria',
    readTime: '6 min read',
    updatedLabel: 'Updated November 2026',
    updatedAtIso: '2026-11-28',
    directAnswer:
      'You can charge an electric car cleanly using solar power in Nigeria by pairing a sufficiently sized rooftop PV array, a hybrid inverter and lithium battery storage with a Blaupunkt SmartCharge wallbox. Scheduling daytime charging directly from peak Nigerian sunlight is the cheapest, quietest way to run an EV.',
    sections: [
      {
        heading: 'Designing a solar system that handles EV loads',
        paragraphs: [
          'Charging an EV adds a meaningful energy block—adding 25kWh of range requires roughly 28kWh of solar generation after conversion losses. Instead of draining home backup batteries overnight, the smartest strategy in Lagos, Abuja or Ibadan is daytime solar charging between 10:00 AM and 4:00 PM when panels produce surplus power.',
          'With Blaupunkt SmartCharge scheduling through the Monta app, you can restrict wallbox charging to solar-peak windows and cap amperage so your hybrid inverter never trips under simultaneous household loads.',
        ],
      },
      {
        heading: 'Where JuiceBox fits alongside home solar',
        paragraphs: [
          'While Blaupunkt JuiceBox 500, 1000 and 2000 power stations are not EV chargers, they recharge from up to 200W–500W of solar panels to keep home workspaces, routers, fans and TVs running silently—freeing your main inverter system for heavier household appliances.',
        ],
      },
    ],
    relatedProductHref: '/ev-chargers/ac-chargers',
    relatedProductLabel: 'Explore SmartCharge Wallboxes',
    faqs: [
      {
        question: 'Can a 5kVA home solar inverter power a 7.4kW EV wallbox?',
        answer:
          'A 5kVA inverter typically delivers around 4kW continuous output, so a 7.4kW full-rate draw would overload it. You must either cap charger current safely (e.g., 3.2kW–3.7kW) or upgrade inverter capacity—which we assess during your site survey.',
      },
    ],
  },
  {
    slug: 'ac-vs-dc-ev-chargers',
    title: 'AC vs DC EV Chargers: Which Do You Need?',
    pillar: 'EV Charging Technology',
    targetQuery: 'AC vs DC charger',
    readTime: '5 min read',
    updatedLabel: 'Updated November 2026',
    updatedAtIso: '2026-11-28',
    directAnswer:
      'Choose an AC EV charger (7.4kW to 22kW) for homes, estates and offices where cars park for several hours; choose a DC fast charger (40kW to 160kW+) for commercial sites, hotels, malls, highways and fleet depots where drivers need 20% to 80% range in under an hour.',
    sections: [
      {
        heading: 'How AC and DC charging work inside the vehicle',
        paragraphs: [
          'Every electric vehicle battery stores direct current (DC). When you plug into an AC wallbox, the wallbox delivers alternating current safely to your vehicle’s built-in onboard charger, which converts it to DC—usually capped at 7kW, 11kW or 22kW.',
          'A DC fast charging station houses large industrial rectifiers inside the pedestal itself, bypassing the car’s onboard converter to feed high-voltage DC (150V–1000V) straight into the traction battery.',
        ],
      },
      {
        heading: 'Matching charger type to Nigerian real-world use',
        paragraphs: [
          'Because Nigeria had roughly 48 public charging stations nationwide by the end of 2025, private owners should treat an AC home wallbox as their primary daily charger, while property developers and fuel retailers can capture commercial demand with Blaupunkt 40kW Single and 160kW Dual/Mixed DC fast chargers.',
        ],
      },
    ],
    relatedProductHref: '/ev-chargers',
    relatedProductLabel: 'Compare Full Blaupunkt Range',
    faqs: [
      {
        question: 'Does daily DC fast charging wear out an EV battery faster than AC?',
        answer:
          'Modern EV thermal management protects batteries well, but regular overnight AC charging is gentler on battery longevity and far more economical per kWh than relying exclusively on high-speed DC.',
      },
    ],
  },
  {
    slug: 'type-2-ccs2-gbt-connectors-nigeria',
    title: 'Type 2, CCS2 and GB/T: EV Connectors in Nigeria Explained',
    pillar: 'EV Charging Technology',
    targetQuery: 'EV connector types Nigeria',
    readTime: '6 min read',
    updatedLabel: 'Updated November 2026',
    updatedAtIso: '2026-11-28',
    directAnswer:
      'In Nigeria, most European, Korean and export-spec electric vehicles use Type 2 for AC charging and CCS2 for DC fast charging, while many direct Chinese EV imports (such as domestic-spec BYD, Geely or Chery units) use GB/T ports. Identifying your port before buying ensures seamless home and commercial charging.',
    sections: [
      {
        heading: 'The three connector standards you will encounter in Nigeria',
        paragraphs: [
          'Type 2 (IEC 62196-2) is the European 7-pin AC standard used across Blaupunkt SmartCharge and EasyCharge wallboxes as well as public AC sockets.',
          'CCS2 (Combined Charging System 2) extends the Type 2 plug with two high-current DC pins underneath, enabling 40kW to 400kW rapid charging.',
          'GB/T is China’s national EV standard, using separate AC and DC sockets. Because Nigeria’s zero-duty EV market attracts a growing share of Chinese imports, GB/T compatibility has become essential for public charging operators.',
        ],
      },
      {
        heading: 'Why commercial hubs choose Blaupunkt 160kW DC Mixed stations',
        paragraphs: [
          'Installing a CCS2-only public charger in Lagos or Abuja risks turning away Chinese-import EV drivers. Blaupunkt’s 160kW DC Mixed station features both a CCS2 gun and a native GB/T gun on one IP55 cabinet—serving virtually every modern EV on Nigerian roads without risky third-party adapters.',
        ],
      },
    ],
    relatedProductHref: '/ev-chargers/dc-fast-chargers',
    relatedProductLabel: 'See 160kW DC Mixed CCS2 + GB/T',
    faqs: [
      {
        question: 'How can I tell if my imported EV uses CCS2 or GB/T?',
        answer:
          'Send a clear photo of your open charging port to PHS Energy via our compatibility form or WhatsApp—our engineers will confirm your exact standard and matching Blaupunkt charger within hours.',
      },
    ],
  },
  {
    slug: 'start-ev-charging-business-nigeria',
    title: 'How to Start an EV Charging Business in Nigeria',
    pillar: 'Commercial EV Charging',
    targetQuery: 'EV charging business Nigeria',
    readTime: '7 min read',
    updatedLabel: 'Updated November 2026',
    updatedAtIso: '2026-11-28',
    directAnswer:
      'Starting an EV charging business in Nigeria involves selecting a high-dwell or high-traffic site (malls, hotels, fuel stations or estates), securing three-phase power or hybrid solar-microgrid capacity, installing OCPP-compliant Blaupunkt DC fast chargers (such as 40kW Single or 160kW Mixed CCS2 + GB/T), and connecting payment software to bill drivers per kWh or session.',
    sections: [
      {
        heading: 'Why 2026 is a strategic entry window in Nigeria',
        paragraphs: [
          'With EVs VAT exempt since 2024 and EV import duty cut from 5% to zero in 2026, vehicle adoption is accelerating across Lagos, Abuja and Port Harcourt—yet Nigeria ended 2025 with only about 48 public charging stations nationwide.',
          'Early commercial sites at shopping plazas, business hotels, airport corridors and filling stations capture immediate visibility, high utilisation from ride-hailing/corporate fleets, and strong secondary footfall.',
        ],
      },
      {
        heading: 'Key technical ingredients for profitable commercial uptime',
        paragraphs: [
          'Hardware reliability decides your return on investment. Blaupunkt commercial DC stations feature IP55 outdoor enclosures, 150V–1000V broad vehicle support, dynamic load balancing, OCPP compliance for automated payment networks, and remote diagnostics—backed by PHS Energy’s local stock and engineering support.',
        ],
      },
    ],
    relatedProductHref: '/business',
    relatedProductLabel: 'Request Commercial Site Assessment',
    faqs: [
      {
        question: 'How do commercial EV charging operators collect payment in Nigeria?',
        answer:
          'OCPP-compliant Blaupunkt stations connect to charging management software supporting RFID fleet cards, mobile apps, and local digital payment gateways billed per kWh or per minute.',
      },
    ],
  },
  {
    slug: 'best-portable-power-station-nigeria',
    title: 'Best Portable Power Station for Nigerian Homes',
    pillar: 'Portable Power Stations',
    targetQuery: 'best power station Nigeria',
    readTime: '6 min read',
    updatedLabel: 'Updated November 2026',
    updatedAtIso: '2026-11-28',
    directAnswer:
      'The best portable power station for a Nigerian home uses safe LiFePO4 battery chemistry rated for 3,500+ cycles, pure sine wave AC output, fast <10ms UPS switchover and solar recharge capability. Blaupunkt’s JuiceBox 500 (500Wh), JuiceBox 1000 (1,024Wh) and JuiceBox 2000 (2,048Wh) deliver silent backup for selected appliances during NEPA outages.',
    sections: [
      {
        heading: 'Matching JuiceBox capacity honestly to your real appliances',
        paragraphs: [
          'A critical rule when buying any portable power station in Nigeria: never believe claims that a 1kWh or 2kWh unit can power an entire household including air conditioners and water heaters. Runtime depends strictly on connected wattage, usable battery capacity and inverter conversion losses (typically ~85% net efficiency).',
          'For example, a JuiceBox 1000 (1,024Wh, 1,800W output) runs a 100W essentials load—a standing fan, Starlink or Wi-Fi router and LED bulbs—for roughly 8 to 9 hours silently, then recharges from 0 to 80% in under 40 minutes when power returns or up to 500W from solar panels.',
        ],
      },
      {
        heading: 'Choosing between JuiceBox 500, 1000 and 2000',
        paragraphs: [
          'Pick JuiceBox 500 for remote workstations, laptops, routers and POS desks; JuiceBox 1000 for living-room TVs, fans, work-from-home desks and short-to-medium NEPA outages; and JuiceBox 2000 for heavier selected appliances, outdoor events, photography/film crews and small shops.',
          'Note: Blaupunkt does not design or market JuiceBox as an EV charger; for vehicle charging, pair your home with a dedicated Blaupunkt AC wallbox or portable EV cable.',
        ],
      },
    ],
    relatedProductHref: '/power-stations',
    relatedProductLabel: 'Compare JuiceBox 500, 1000 & 2000',
    faqs: [
      {
        question: 'Why does LiFePO4 battery chemistry matter in Nigeria’s warm climate?',
        answer:
          'Lithium Iron Phosphate (LiFePO4) offers superior thermal stability and delivers 3,500+ charge cycles—roughly 10 years of daily outage cycling—far outlasting older lithium-ion packs.',
      },
    ],
  },
];

export const KNOWLEDGE_PILLARS_ROADMAP = [
  {
    pillar: '01. Understanding Electric Vehicles',
    topics: [
      'What Is an Electric Vehicle? A Complete Beginner’s Guide for Nigerians',
      'How Do Electric Cars Work?',
      'Are Electric Cars Practical for Nigerian Roads?',
      'Electric Cars in Nigeria: What Buyers Need to Know (BYD, Geely, Chery, Hyundai)',
      'How Much Does It Cost to Charge an Electric Vehicle in Nigeria?',
      'Electric Vehicles vs Petrol Cars: Which Is More Economical in Nigeria?',
    ],
  },
  {
    pillar: '02. EV Charging Technology',
    topics: [
      'AC vs DC EV Charging: What Is the Difference?',
      'Understanding EV Charging Levels: Level 1, Level 2 and DC Fast Charging',
      'How Long Does It Take to Charge an Electric Vehicle?',
      'What Is a Type 2 EV Charging Connector?',
      'CCS2 vs GB/T: Understanding Electric Vehicle Charging Standards',
      'How to Choose the Right EV Charger for Your Electric Car',
    ],
  },
  {
    pillar: '03. Home EV Charging',
    topics: [
      'How to Install an EV Charger at Home in Nigeria',
      'How to Choose the Best Home EV Charger',
      '7kW vs 11kW vs 22kW EV Chargers: Which Should You Buy?',
      'Can You Charge an Electric Vehicle Using Solar Power?',
      'What Electrical Infrastructure Do You Need for Home EV Charging?',
    ],
  },
  {
    pillar: '04. Commercial EV Charging',
    topics: [
      'How to Start an EV Charging Station Business in Nigeria',
      'How Much Does It Cost to Set Up an EV Charging Station?',
      'Why Hotels and Shopping Malls Should Install EV Charging Stations',
      'EV Charging Infrastructure for Nigerian Fuel Stations',
      'How Businesses Can Generate Revenue from Public EV Charging',
      'Choosing the Right DC Fast Charger for Commercial Applications',
    ],
  },
  {
    pillar: '05. Blaupunkt Product Education',
    topics: [
      'Why Choose Blaupunkt EV Charging Solutions?',
      'Blaupunkt SmartCharge vs EasyCharge: Which Is Right for You?',
      'A Guide to Blaupunkt DC Fast Charging Stations',
      'Blaupunkt JuiceBox 500 vs 1000 vs 2000: Which Power Station Is Right for You?',
    ],
  },
  {
    pillar: '06. Portable Power Stations',
    topics: [
      'How to Choose the Best Portable Power Station in Nigeria',
      'Portable Power Station vs Generator: Which Is Better?',
      'How Long Can a 1kWh or 2kWh Portable Power Station Last?',
    ],
  },
];
