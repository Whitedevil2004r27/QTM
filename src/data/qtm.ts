export interface MineralCategory {
  id: string;
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  summary: string;
  mineralogicalNotes: string;
  primarySectors: readonly string[];
}

export interface IndustrySector {
  id: string;
  slug: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  keyMinerals: readonly string[];
}

export interface CapabilityStage {
  id: string;
  index: string;
  name: string;
  stageLabel: string;
  description: string;
}

export const QTM_CONTACT = {
  companyName: "Quantum Terra Minerals™",
  officeTitle: "Corporate Office",
  address:
    "B-206, 2nd Floor, JV Business Park, Opposite Smritivan, Madhapar, Bhuj, Kutch District, Gujarat – 370020, India",
  email: "info@qtmminerals.com",
  phoneDisplay: "+91 93163 66530",
  phoneHref: "tel:+919316366530",
  website: "https://qtmminerals.com",
} as const;

export const HOMEPAGE_NAV_LINKS = [
  { label: "Home", href: "#explore-qtm", id: "explore-qtm" },
  { label: "About", href: "#about", id: "about" },
  { label: "Minerals", href: "#minerals", id: "minerals" },
  { label: "Industries", href: "#industries", id: "industries" },
  { label: "Capabilities", href: "#capabilities", id: "capabilities" },
  { label: "Sustainability", href: "#sustainability", id: "sustainability" },
] as const;

export const QTM_MINERALS: readonly MineralCategory[] = [
  {
    id: "china-clay-kaolin",
    slug: "china-clay-kaolin",
    index: "01",
    name: "China Clay / Kaolin",
    subtitle: "Hydrous & Calcined Kaolin Heritage",
    image: "/images/minerals/kaolin.jpg",
    imageAlt: "Raw high-purity chalky white China Clay / Kaolin specimen on dark slate",
    summary:
      "QTM's foundational mineral since 1989 in Gujarat—processed into consistent hydrous and calcined grades for demanding industrial formulations.",
    mineralogicalNotes:
      "A fine-grained aluminosilicate clay mineral valued across manufacturing for whiteness, controlled particle morphology, chemical inertness, and thermal stability.",
    primarySectors: [
      "Ceramics & Sanitaryware",
      "Paper & Packaging",
      "Paints & Coatings",
      "Rubber & Elastomers",
      "Fiberglass & Composites",
      "Construction & Cement",
    ],
  },
  {
    id: "bentonite",
    slug: "bentonite",
    index: "02",
    name: "Bentonite",
    subtitle: "Swelling Montmorillonite Clay",
    image: "/images/minerals/bentonite.jpg",
    imageAlt: "Raw textured natural Bentonite clay mineral lumps on dark stone",
    summary:
      "High-swelling absorbent clay processed for binding strength, rheological control, and sealing performance in industrial and civil applications.",
    mineralogicalNotes:
      "Composed predominantly of montmorillonite platelets capable of water absorption, thixotropic gel formation, and dependable green bonding strength.",
    primarySectors: [
      "Foundry & Metallurgy",
      "Construction & Civil Engineering",
      "Oilfield & Drilling Fluids",
      "Agriculture & Soil Conditioning",
    ],
  },
  {
    id: "silica-sand",
    slug: "silica-sand",
    index: "03",
    name: "Silica Sand",
    subtitle: "Classified Industrial Quartz Sand",
    image: "/images/minerals/silica-sand.jpg",
    imageAlt: "Washed fine crystalline Silica Sand grains on dark obsidian surface",
    summary:
      "High-purity washed and classified quartz sand tailored for glassmaking, foundry molding, and architectural building materials.",
    mineralogicalNotes:
      "Granular silicon dioxide prepared through washing, screening, and sizing to deliver consistent grain distribution and refractory stability.",
    primarySectors: [
      "Glass & Glazing",
      "Foundry & Metallurgy",
      "Construction & Engineered Mortars",
      "Filtration & Industrial Media",
    ],
  },
  {
    id: "bauxite",
    slug: "bauxite",
    index: "04",
    name: "Bauxite",
    subtitle: "Alumina-Bearing Mineral Ore",
    image: "/images/minerals/bauxite.jpg",
    imageAlt: "Natural rust-ochre pisolitic Bauxite mineral ore specimen on dark slate",
    summary:
      "Naturally occurring alumina-rich mineral sourced and prepared for high-temperature refractory, cementitious, and ceramic applications.",
    mineralogicalNotes:
      "Recognizable by its pisolitic iron-alumina matrix, selected and processed to support refractory linings, abrasive blends, and industrial cements.",
    primarySectors: [
      "Refractories & High-Temperature Linings",
      "Construction & Specialty Cement",
      "Metallurgy & Abrasives",
    ],
  },
  {
    id: "ball-clay",
    slug: "ball-clay",
    index: "05",
    name: "Ball Clay",
    subtitle: "High-Plasticity Sedimentary Clay",
    image: "/images/minerals/ball-clay.jpg",
    imageAlt: "Smooth fine-grained warm grey Ball Clay sedimentary mineral specimen",
    summary:
      "Fine-grained sedimentary clay offering exceptional plasticity, workability, and dry strength for precision ceramic and tile bodies.",
    mineralogicalNotes:
      "Blended with kaolin and silica minerals to provide green-body flexibility, clean casting behavior, and dependable firing consistency.",
    primarySectors: [
      "Ceramics & Sanitaryware",
      "Architectural Tiles",
      "Tableware & Porcelain",
      "Refractories & Insulators",
    ],
  },
  {
    id: "quartz",
    slug: "quartz",
    index: "06",
    name: "Quartz",
    subtitle: "Crystalline Industrial Silica",
    image: "/images/minerals/quartz.jpg",
    imageAlt: "Natural translucent crystalline white Quartz mineral cluster on dark slate",
    summary:
      "Lustrous crystalline silica processed into controlled lump, grit, and micronized forms for high-clarity and high-hardness industrial uses.",
    mineralogicalNotes:
      "Characterized by natural hardness, low thermal expansion, and optical clarity—suited to engineered stone, glass, paints, and electronics ceramics.",
    primarySectors: [
      "Glass & Engineered Surfaces",
      "Ceramics & Glazes",
      "Paints & Functional Coatings",
      "Foundry & Industrial Fillers",
    ],
  },
] as const;

export const QTM_INDUSTRIES: readonly IndustrySector[] = [
  {
    id: "ceramics",
    slug: "ceramics",
    index: "01",
    name: "Ceramics & Sanitaryware",
    tagline: "Body Plasticity & Fired Whiteness",
    description:
      "Consistent kaolin, ball clay, and quartz blends supporting slip casting, vitrification control, surface smoothness, and clean fired appearance.",
    keyMinerals: ["China Clay / Kaolin", "Ball Clay", "Quartz"],
  },
  {
    id: "paper",
    slug: "paper",
    index: "02",
    name: "Paper & Packaging",
    tagline: "Optical Brightness & Surface Smoothness",
    description:
      "Fine-particle hydrous and calcined kaolin grades engineered for filler uniformity, ink receptivity, and smooth sheet coating.",
    keyMinerals: ["China Clay / Kaolin"],
  },
  {
    id: "paints-coatings",
    slug: "paints-coatings",
    index: "03",
    name: "Paints & Coatings",
    tagline: "Opacity, Rheology & Scrub Resistance",
    description:
      "Micronized and calcined aluminosilicate extenders designed to balance gloss control, suspension stability, and TiO2 spacing.",
    keyMinerals: ["China Clay / Kaolin", "Quartz"],
  },
  {
    id: "rubber-polymers",
    slug: "rubber-polymers",
    index: "04",
    name: "Rubber & Plastics",
    tagline: "Reinforcing Functional Fillers",
    description:
      "Air-classified and surface-treated mineral fillers contributing dimensional stability, extrusion control, and mechanical reinforcement.",
    keyMinerals: ["China Clay / Kaolin", "Quartz"],
  },
  {
    id: "fiberglass",
    slug: "fiberglass",
    index: "05",
    name: "Fiberglass & Composites",
    tagline: "Controlled Alumina-Silica Chemistry",
    description:
      "Low-impurity mineral feedstocks tailored to melt consistency and dependable alumina-silica ratios in continuous glass fiber production.",
    keyMinerals: ["China Clay / Kaolin", "Silica Sand", "Quartz"],
  },
  {
    id: "foundry-metallurgy",
    slug: "foundry-metallurgy",
    index: "06",
    name: "Foundry & Metallurgy",
    tagline: "Green Strength & Thermal Stability",
    description:
      "Bentonite binders, classified silica sand, and bauxite feedstocks engineered for clean metal casting molds and high-temperature service.",
    keyMinerals: ["Bentonite", "Silica Sand", "Bauxite"],
  },
  {
    id: "glass",
    slug: "glass",
    index: "07",
    name: "Glass & Glazing",
    tagline: "High-Purity Silica Feedstocks",
    description:
      "Washed silica sand and crystalline quartz sized for uniform furnace melting across flat glass, container glass, and specialty glazing.",
    keyMinerals: ["Silica Sand", "Quartz"],
  },
  {
    id: "construction",
    slug: "construction",
    index: "08",
    name: "Construction & Refractories",
    tagline: "Structural Durability & Thermal Endurance",
    description:
      "Calcined clays, bauxite, bentonite, and graded silica supporting cementitious durability, refractory linings, and civil engineering barriers.",
    keyMinerals: ["Bauxite", "Bentonite", "Silica Sand", "China Clay / Kaolin"],
  },
  {
    id: "agriculture-cosmetics",
    slug: "agriculture-cosmetics",
    index: "09",
    name: "Agriculture & Specialty",
    tagline: "Natural Inert Carriers & Conditioners",
    description:
      "Clean, finely processed clay minerals serving as gentle carriers, anticaking agents, and soil conditioning inputs.",
    keyMinerals: ["China Clay / Kaolin", "Bentonite"],
  },
] as const;

export const QTM_CAPABILITIES: readonly CapabilityStage[] = [
  {
    id: "dry-wet-processing",
    index: "01",
    name: "Dry and Wet Processing",
    stageLabel: "PRIMARY BENEFICIATION",
    description:
      "Multi-stage beneficiation pathways tailored to each mineral deposit—removing natural impurities while preserving essential crystalline structure.",
  },
  {
    id: "calcination",
    index: "02",
    name: "Calcination",
    stageLabel: "THERMAL TRANSFORMATION",
    description:
      "Controlled high-temperature thermal processing to remove structural hydroxyl groups, enhancing brightness, opacity, and chemical durability.",
  },
  {
    id: "air-classification",
    index: "03",
    name: "Air Classification",
    stageLabel: "AERODYNAMIC SIZING",
    description:
      "Precision dry aerodynamic separation delivering tight top-cut control and uniform particle-size distribution without coarse contamination.",
  },
  {
    id: "micronizing",
    index: "04",
    name: "Micronizing",
    stageLabel: "FINE PARTICLE REDUCTION",
    description:
      "Ultra-fine grinding engineered to unlock high surface area, smooth dispersion, and enhanced functional performance across industrial formulations.",
  },
  {
    id: "surface-treatment",
    index: "05",
    name: "Surface Treatment",
    stageLabel: "INTERFACIAL MODIFICATION",
    description:
      "Targeted surface modification improving mineral compatibility and interfacial bonding within polymer, elastomer, and specialty coating matrices.",
  },
  {
    id: "custom-blending",
    index: "06",
    name: "Custom Blending",
    stageLabel: "APPLICATION FORMULATION",
    description:
      "Application-specific mineral combinations formulated in close collaboration with industrial customers for repeatable batch-to-batch behavior.",
  },
  {
    id: "quality-control-lab",
    index: "07",
    name: "In-House Quality-Control Laboratory",
    stageLabel: "ANALYTICAL VERIFICATION",
    description:
      "Dedicated internal laboratory verifying physical, chemical, optical, and particle characteristics from raw deposit evaluation through final dispatch.",
  },
] as const;

export interface TimelineMilestone {
  year: string;
  index: string;
  title: string;
  phase: string;
  summary: string;
}

export interface LeadershipMember {
  id: string;
  index: string;
  name: string;
  role: string;
  initials: string;
  photoAvailable: boolean;
}

export interface CompanyValue {
  id: string;
  index: string;
  name: string;
  principle: string;
}

export interface CompanyLocation {
  id: string;
  index: string;
  type: string;
  title: string;
  addressLines: readonly string[];
  regionLabel: string;
  placeholderLabel: string;
  email?: string;
  phoneDisplay?: string;
  phoneHref?: string;
  mapQuery: string;
}

export const QTM_TIMELINE: readonly TimelineMilestone[] = [
  {
    year: "1989",
    index: "01",
    title: "Foundation of the company",
    phase: "ORIGINS · GUJARAT",
    summary:
      "Quantum Terra Minerals™ was founded in Gujarat, establishing its roots in China Clay (Kaolin) extraction and industrial mineral supply.",
  },
  {
    year: "1995",
    index: "02",
    title: "Bentonite and Ball Clay expansion and first exports",
    phase: "PORTFOLIO & EXPORT",
    summary:
      "Expanded mineral operations beyond kaolin into Bentonite and Ball Clay while initiating the company's first international exports.",
  },
  {
    year: "2003",
    index: "03",
    title: "Processing plant commissioned",
    phase: "BENEFICIATION INFRASTRUCTURE",
    summary:
      "Commissioned dedicated mineral processing operations to advance beneficiation, consistency, and value-added mineral preparation.",
  },
  {
    year: "2010",
    index: "04",
    title: "Performance Minerals division",
    phase: "ENGINEERED GRADES",
    summary:
      "Established the Performance Minerals division to address specialized functional mineral requirements across modern manufacturing industries.",
  },
  {
    year: "2018",
    index: "05",
    title: "Chennai office and international market expansion",
    phase: "MARKET REACH",
    summary:
      "Opened a Chennai office and strengthened international market outreach to serve domestic and global industrial customers.",
  },
  {
    year: "2024",
    index: "06",
    title: "Branded product lines introduced",
    phase: "PRODUCT IDENTITY",
    summary:
      "Introduced dedicated branded mineral product lines aligned with distinct industrial sectors and performance expectations.",
  },
  {
    year: "2026",
    index: "07",
    title: "R&D and sustainability expansion",
    phase: "FUTURE HORIZON",
    summary:
      "Advancing research, development, and responsible mineral stewardship to support long-term industrial progress.",
  },
] as const;

export const QTM_LEADERSHIP: readonly LeadershipMember[] = [
  {
    id: "valji-bhai-chhanga",
    index: "01",
    name: "Valji Bhai Chhanga",
    role: "Founder",
    initials: "VC",
    photoAvailable: false,
  },
  {
    id: "satish-bhai-chhanga",
    index: "02",
    name: "Satish Bhai Chhanga",
    role: "Chairman",
    initials: "SC",
    photoAvailable: false,
  },
  {
    id: "ravin-bhai-chhanga",
    index: "03",
    name: "Ravin Bhai Chhanga",
    role: "Managing Director",
    initials: "RC",
    photoAvailable: false,
  },
] as const;

export const QTM_VALUES: readonly CompanyValue[] = [
  {
    id: "safety",
    index: "01",
    name: "Safety",
    principle:
      "Protecting people and workplaces through disciplined operational standards across every stage of mineral handling.",
  },
  {
    id: "integrity",
    index: "02",
    name: "Integrity",
    principle:
      "Conducting business with transparency, ethical governance, and dependable follow-through in every relationship.",
  },
  {
    id: "quality-excellence",
    index: "03",
    name: "Quality Excellence",
    principle:
      "Maintaining rigorous consistency from mineral selection through processing and laboratory verification.",
  },
  {
    id: "sustainability",
    index: "04",
    name: "Sustainability",
    principle:
      "Stewarding natural mineral resources responsibly with long-term awareness for land, operations, and communities.",
  },
  {
    id: "innovation",
    index: "05",
    name: "Innovation",
    principle:
      "Advancing mineral processing methods and product engineering to meet evolving industrial requirements.",
  },
  {
    id: "customer-focus",
    index: "06",
    name: "Customer Focus",
    principle:
      "Listening closely to industrial partners and aligning material consistency and supply to real manufacturing needs.",
  },
  {
    id: "accountability",
    index: "07",
    name: "Accountability",
    principle:
      "Taking clear ownership of commitments, quality standards, and operational reliability at every level.",
  },
  {
    id: "teamwork",
    index: "08",
    name: "Teamwork",
    principle:
      "Working collaboratively across geology, processing, quality assurance, and supply teams toward shared goals.",
  },
] as const;

export const QTM_LOCATIONS: readonly CompanyLocation[] = [
  {
    id: "corporate-office",
    index: "01",
    type: "CORPORATE HEADQUARTERS",
    title: "Corporate Office",
    addressLines: [
      "B-206, 2nd Floor, JV Business Park,",
      "Opp. Smritivan, Madhapar,",
      "Bhuj, Kutch, Gujarat 370020, India.",
    ],
    regionLabel: "BHUJ · KUTCH DISTRICT, GUJARAT",
    placeholderLabel: "CORPORATE OFFICE PHOTOGRAPH PLACEHOLDER",
    email: QTM_CONTACT.email,
    phoneDisplay: QTM_CONTACT.phoneDisplay,
    phoneHref: QTM_CONTACT.phoneHref,
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=JV+Business+Park+Madhapar+Bhuj+Gujarat+370020+India",
  },
  {
    id: "processing-plant",
    index: "02",
    type: "MANUFACTURING & PROCESSING",
    title: "Processing Plant",
    addressLines: ["Mamuara Village, Kutch,", "Bhuj, Gujarat, India."],
    regionLabel: "MAMUARA VILLAGE · KUTCH, GUJARAT",
    placeholderLabel: "PROCESSING PLANT PHOTOGRAPH PLACEHOLDER",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Mamuara+Village+Bhuj+Kutch+Gujarat+India",
  },
] as const;
