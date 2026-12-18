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
    id: "kaolin",
    slug: "kaolin",
    index: "01",
    name: "China Clay / Kaolin",
    subtitle: "Industrial Clay Mineral",
    image: "/images/minerals/kaolin.jpg",
    imageAlt:
      "Natural white China Clay / Kaolin mineral specimen with fine matte clay texture",
    summary:
      "Kaolin is an industrial clay used in ceramics, paper, coatings and other manufacturing applications.",
    mineralogicalNotes:
      "General mineral information only. Contact QTM for product specifications.",
    primarySectors: [
      "Ceramics & Sanitaryware",
      "Paper & Packaging",
      "Paints & Coatings",
      "Rubber & Plastics",
      "Fiberglass & Composites",
      "Construction & Refractories",
    ],
  },
  {
    id: "bentonite",
    slug: "bentonite",
    index: "02",
    name: "Bentonite",
    subtitle: "Industrial Clay Mineral",
    image: "/images/minerals/bentonite.jpg",
    imageAlt: "Natural earthy Bentonite clay mineral specimen with layered texture",
    summary:
      "Bentonite is a versatile clay mineral used in selected foundry, industrial and other applications.",
    mineralogicalNotes:
      "General mineral information only. Contact QTM for product specifications.",
    primarySectors: [
      "Foundry & Metallurgy",
      "Construction & Refractories",
      "Agriculture & Specialty",
    ],
  },
  {
    id: "silica-sand",
    slug: "silica-sand",
    index: "03",
    name: "Silica Sand",
    subtitle: "Silica Mineral",
    image: "/images/minerals/silica-sand.jpg",
    imageAlt: "Detailed Silica Sand grains with quartz-rich sand texture",
    summary:
      "Silica sand is used in glass manufacturing, foundry operations and other industrial applications.",
    mineralogicalNotes:
      "General mineral information only. Contact QTM for product specifications.",
    primarySectors: [
      "Glass & Glazing",
      "Foundry & Metallurgy",
      "Construction & Refractories",
      "Fiberglass & Composites",
    ],
  },
  {
    id: "bauxite",
    slug: "bauxite",
    index: "04",
    name: "Bauxite",
    subtitle: "Aluminium-Bearing Mineral",
    image: "/images/minerals/bauxite.jpg",
    imageAlt: "Natural reddish-brown Bauxite ore mineral specimen on dark slate",
    summary:
      "Bauxite is an aluminium-bearing mineral resource used in alumina production and selected refractory applications.",
    mineralogicalNotes:
      "General mineral information only. Contact QTM for product specifications.",
    primarySectors: [
      "Construction & Refractories",
      "Foundry & Metallurgy",
    ],
  },
  {
    id: "ball-clay",
    slug: "ball-clay",
    index: "05",
    name: "Ball Clay",
    subtitle: "Industrial Clay Mineral",
    image: "/images/minerals/ball-clay.jpg",
    imageAlt: "Natural fine-textured Ball Clay mineral specimen on dark stone",
    summary:
      "Ball clay is a plastic clay used in ceramic bodies and related manufacturing applications.",
    mineralogicalNotes:
      "General mineral information only. Contact QTM for product specifications.",
    primarySectors: [
      "Ceramics & Sanitaryware",
      "Construction & Refractories",
    ],
  },
  {
    id: "quartz",
    slug: "quartz",
    index: "06",
    name: "Quartz",
    subtitle: "Silica Mineral",
    image: "/images/minerals/quartz.jpg",
    imageAlt: "Natural Quartz mineral specimen with detailed crystalline texture",
    summary:
      "Quartz is a silica mineral used in glass, ceramics and other industrial applications.",
    mineralogicalNotes:
      "General mineral information only. Contact QTM for product specifications.",
    primarySectors: [
      "Glass & Glazing",
      "Ceramics & Sanitaryware",
      "Paints & Coatings",
      "Rubber & Plastics",
      "Fiberglass & Composites",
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
  contextImage: string;
  contextImageAlt: string;
  contextBadge: string;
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

export interface MineralExplorerDetail {
  id: string;
  slug: string;
  index: string;
  name: string;
  category: string;
  image: string;
  imageAlt: string;
  gallerySummary: string;
  overview: string;
  applicationContextNote: string;
  typicalApplications: readonly string[];
  relatedIndustries: readonly string[];
  availableGradesNote: string;
  technicalSpecificationsNote: string;
}

export interface BrandedProductLine {
  id: string;
  index: string;
  name: string;
  applicationDomain: string;
  description: string;
}

export const QTM_MINERAL_GALLERY: readonly MineralExplorerDetail[] = [
  {
    id: "kaolin",
    slug: "kaolin",
    index: "01",
    name: "China Clay / Kaolin",
    category: "INDUSTRIAL CLAY MINERAL",
    image: "/images/minerals/kaolin.jpg",
    imageAlt:
      "Natural white China Clay / Kaolin mineral specimen with fine clay texture",
    gallerySummary:
      "Kaolin is an industrial clay used in ceramics, paper, coatings and other manufacturing applications.",
    overview:
      "Kaolin (China Clay) has been part of Quantum Terra Minerals' activity in Gujarat since 1989. Across industry generally, kaolin is utilized as an industrial clay mineral in ceramics, paper, coatings, and related manufacturing sectors. Specific material availability and parameters depend on customer requirements—contact QTM for product specifications.",
    applicationContextNote:
      "General mineral application context only; not a QTM product performance guarantee.",
    typicalApplications: [
      "Ceramics and sanitaryware manufacturing",
      "Paper and packaging manufacturing",
      "Coatings and paint formulations",
      "Other industrial manufacturing applications",
    ],
    relatedIndustries: [
      "Ceramics & Sanitaryware",
      "Paper & Packaging",
      "Paints & Coatings",
      "Rubber & Plastics",
      "Fiberglass & Composites",
      "Construction & Refractories",
    ],
    availableGradesNote: "Contact QTM for product specifications.",
    technicalSpecificationsNote: "Contact QTM for product specifications.",
  },
  {
    id: "bentonite",
    slug: "bentonite",
    index: "02",
    name: "Bentonite",
    category: "INDUSTRIAL CLAY MINERAL",
    image: "/images/minerals/bentonite.jpg",
    imageAlt:
      "Natural bentonite clay specimen with earthy mineral layers",
    gallerySummary:
      "Bentonite is a versatile clay mineral used in selected foundry, industrial and other applications.",
    overview:
      "Bentonite entered Quantum Terra Minerals' mineral portfolio during the company's 1995 expansion. Across industry generally, bentonite is recognized as a versatile clay mineral used in selected foundry, industrial, and other applications. Specific product availability and parameters vary by requirement—contact QTM for product specifications.",
    applicationContextNote:
      "General mineral application context only; not a QTM product performance guarantee.",
    typicalApplications: [
      "Selected foundry applications",
      "Selected civil and construction uses",
      "Selected industrial applications",
      "Other clay-based commercial uses",
    ],
    relatedIndustries: [
      "Foundry & Metallurgy",
      "Construction & Refractories",
      "Agriculture & Specialty",
    ],
    availableGradesNote: "Contact QTM for product specifications.",
    technicalSpecificationsNote: "Contact QTM for product specifications.",
  },
  {
    id: "silica-sand",
    slug: "silica-sand",
    index: "03",
    name: "Silica Sand",
    category: "SILICA MINERAL",
    image: "/images/minerals/silica-sand.jpg",
    imageAlt:
      "Detailed silica sand grains with quartz-rich sand texture",
    gallerySummary:
      "Silica sand is used in glass manufacturing, foundry operations and other industrial applications.",
    overview:
      "Silica sand is offered within Quantum Terra Minerals' industrial mineral range. Across general manufacturing, silica sand is used in glass manufacturing, foundry operations, and other industrial applications. Specific material options and technical parameters are supplied upon enquiry—contact QTM for product specifications.",
    applicationContextNote:
      "General mineral application context only; not a QTM product performance guarantee.",
    typicalApplications: [
      "Glass manufacturing applications",
      "Foundry operations",
      "Selected construction and building material uses",
      "Other industrial silica applications",
    ],
    relatedIndustries: [
      "Glass & Glazing",
      "Foundry & Metallurgy",
      "Construction & Refractories",
      "Fiberglass & Composites",
    ],
    availableGradesNote: "Contact QTM for product specifications.",
    technicalSpecificationsNote: "Contact QTM for product specifications.",
  },
  {
    id: "bauxite",
    slug: "bauxite",
    index: "04",
    name: "Bauxite",
    category: "ALUMINIUM-BEARING MINERAL",
    image: "/images/minerals/bauxite.jpg",
    imageAlt:
      "Natural reddish-brown bauxite ore specimen on dark slate",
    gallerySummary:
      "Bauxite is an aluminium-bearing mineral resource used in alumina production and selected refractory applications.",
    overview:
      "Bauxite is an aluminium-bearing mineral resource included in Quantum Terra Minerals' industrial mineral range. In general industrial practice, bauxite is used in alumina production and selected refractory applications. Specific material characteristics and availability are confirmed directly—contact QTM for product specifications.",
    applicationContextNote:
      "General mineral application context only; not a QTM product performance guarantee.",
    typicalApplications: [
      "Alumina production",
      "Selected refractory applications",
      "Selected industrial and metallurgical uses",
    ],
    relatedIndustries: [
      "Construction & Refractories",
      "Foundry & Metallurgy",
    ],
    availableGradesNote: "Contact QTM for product specifications.",
    technicalSpecificationsNote: "Contact QTM for product specifications.",
  },
  {
    id: "ball-clay",
    slug: "ball-clay",
    index: "05",
    name: "Ball Clay",
    category: "INDUSTRIAL CLAY MINERAL",
    image: "/images/minerals/ball-clay.jpg",
    imageAlt:
      "Natural fine-textured ball clay specimen on dark stone",
    gallerySummary:
      "Ball clay is a plastic clay used in ceramic bodies and related manufacturing applications.",
    overview:
      "Ball clay was introduced to Quantum Terra Minerals' portfolio in 1995. In general industrial practice, ball clay is a sedimentary clay mineral used in ceramic bodies and related manufacturing applications. Specific material parameters are provided on request—contact QTM for product specifications.",
    applicationContextNote:
      "General mineral application context only; not a QTM product performance guarantee.",
    typicalApplications: [
      "Ceramic bodies and sanitaryware",
      "Tile and tableware manufacturing",
      "Related ceramic and clay-body applications",
    ],
    relatedIndustries: [
      "Ceramics & Sanitaryware",
      "Construction & Refractories",
    ],
    availableGradesNote: "Contact QTM for product specifications.",
    technicalSpecificationsNote: "Contact QTM for product specifications.",
  },
  {
    id: "quartz",
    slug: "quartz",
    index: "06",
    name: "Quartz",
    category: "SILICA MINERAL",
    image: "/images/minerals/quartz.jpg",
    imageAlt:
      "Natural quartz mineral specimen with detailed crystalline texture",
    gallerySummary:
      "Quartz is a silica mineral used in glass, ceramics and other industrial applications.",
    overview:
      "Quartz is a silica mineral included in Quantum Terra Minerals' industrial mineral range. In general industry, quartz is used in glass, ceramics, and other industrial applications. Specific forms and technical documentation are provided directly—contact QTM for product specifications.",
    applicationContextNote:
      "General mineral application context only; not a QTM product performance guarantee.",
    typicalApplications: [
      "Glass manufacturing applications",
      "Ceramics and glazing applications",
      "Selected coatings and industrial filler uses",
      "Other industrial silica applications",
    ],
    relatedIndustries: [
      "Glass & Glazing",
      "Ceramics & Sanitaryware",
      "Paints & Coatings",
      "Rubber & Plastics",
      "Fiberglass & Composites",
    ],
    availableGradesNote: "Contact QTM for product specifications.",
    technicalSpecificationsNote: "Contact QTM for product specifications.",
  },
] as const;

export function getMineralBySlug(slug: string): MineralExplorerDetail | undefined {
  const normalized = slug === "china-clay-kaolin" ? "kaolin" : slug;
  return QTM_MINERAL_GALLERY.find((m) => m.slug === normalized);
}

export const QTM_BRANDED_PRODUCTS: readonly BrandedProductLine[] = [
  {
    id: "qtm-ceramelite",
    index: "01",
    name: "QTM CeramElite™",
    applicationDomain: "CERAMICS APPLICATIONS",
    description:
      "Verified QTM branded product line associated with ceramic manufacturing applications.",
  },
  {
    id: "qtm-paperbright",
    index: "02",
    name: "QTM PaperBright™",
    applicationDomain: "PAPER APPLICATIONS",
    description:
      "Verified QTM branded product line associated with paper industry applications.",
  },
  {
    id: "qtm-coatpro",
    index: "03",
    name: "QTM CoatPro™",
    applicationDomain: "COATINGS APPLICATIONS",
    description:
      "Verified QTM branded product line associated with paint and coating applications.",
  },
  {
    id: "qtm-polyshield",
    index: "04",
    name: "QTM PolyShield™",
    applicationDomain: "POLYMER APPLICATIONS",
    description:
      "Verified QTM branded product line associated with polymer and plastics applications.",
  },
  {
    id: "qtm-rubbertech",
    index: "05",
    name: "QTM RubberTech™",
    applicationDomain: "RUBBER APPLICATIONS",
    description:
      "Verified QTM branded product line associated with rubber manufacturing applications.",
  },
  {
    id: "qtm-calcinex",
    index: "06",
    name: "QTM CalcineX™",
    applicationDomain: "CALCINED MINERAL RANGE",
    description:
      "Verified QTM branded product line associated with calcined industrial mineral applications.",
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
    contextImage: "/images/editorial/gujarat-geology.jpg",
    contextImageAlt:
      "Illustrative geological strata landscape representing Kutch, Gujarat (not an actual photograph of the QTM corporate office)",
    contextBadge: "REGIONAL GEOLOGICAL CONTEXT · ILLUSTRATIVE",
    placeholderLabel: "OFFICIAL CORPORATE OFFICE PHOTOGRAPH PENDING",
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
    contextImage: "/images/minerals/kaolin.jpg",
    contextImageAlt:
      "Illustrative natural kaolin mineral specimen representing Kutch mineral processing operations (not an actual photograph of the QTM plant)",
    contextBadge: "MINERAL MATERIAL CONTEXT · ILLUSTRATIVE",
    placeholderLabel: "OFFICIAL PROCESSING PLANT PHOTOGRAPH PENDING",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Mamuara+Village+Bhuj+Kutch+Gujarat+India",
  },
] as const;
