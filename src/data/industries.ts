export type IndustryCluster =
  | "All Industries"
  | "Ceramics, Refractory & Foundry"
  | "Coatings, Paper & Inks"
  | "Polymers, Rubber & Cable"
  | "Construction & Infrastructure"
  | "Life Sciences, Care & Agri";

export const INDUSTRY_CLUSTERS: readonly IndustryCluster[] = [
  "All Industries",
  "Ceramics, Refractory & Foundry",
  "Coatings, Paper & Inks",
  "Polymers, Rubber & Cable",
  "Construction & Infrastructure",
  "Life Sciences, Care & Agri",
] as const;

export interface IndustryApplicationProfile {
  index: string;
  slug: string;
  name: string;
  cluster: Exclude<IndustryCluster, "All Industries">;
  image: string;
  imageAlt: string;
  shortIntro: string;
  overview: string;
  applicationAreas: readonly string[];
  mineralSlugs: readonly string[];
  brandedProductIds: readonly string[];
  technicalInfoNote: string;
  sourceVerified: boolean;
}

export const QTM_INDUSTRIES_CATALOG: readonly IndustryApplicationProfile[] = [
  {
    index: "01",
    slug: "ceramic",
    name: "Ceramic Industry",
    cluster: "Ceramics, Refractory & Foundry",
    image: "/images/industries/ceramic.jpg",
    imageAlt:
      "Sculptural matte bone-white ceramic vessels and unfired porcelain tiles on dark slate",
    shortIntro:
      "Mineral raw materials supporting ceramic tiles, sanitaryware, porcelain, and related ceramic manufacturing.",
    overview:
      "Quantum Terra Minerals supplies mineral raw materials used across ceramic manufacturing—including tiles, sanitaryware, and porcelain bodies. Documented mineral inputs for this sector include China Clay / Kaolin, Ball Clay, and Quartz, alongside the QTM CeramElite™ product line.",
    applicationAreas: [
      "Ceramic floor and wall tile bodies",
      "Sanitaryware casting and body formulations",
      "Porcelain and tableware manufacturing",
      "Ceramic glaze and slip preparations",
    ],
    mineralSlugs: ["kaolin", "ball-clay", "quartz"],
    brandedProductIds: ["qtm-ceramelite"],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "02",
    slug: "paper",
    name: "Paper Industry",
    cluster: "Coatings, Paper & Inks",
    image: "/images/industries/paper.webp",
    imageAlt:
      "Architectural rolls and stacked sheets of matte uncoated industrial paper catching warm brass light",
    shortIntro:
      "Industrial kaolin solutions associated with paper filling, coating, and packaging board manufacturing.",
    overview:
      "Quantum Terra Minerals serves the paper sector with mineral materials associated with paper filling and coating applications, connected to China Clay / Kaolin and the verified QTM PaperBright™ product line.",
    applicationAreas: [
      "Paper filling applications",
      "Paper coating formulations",
      "Packaging paper and board manufacturing",
      "Printing and writing paper grades",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: ["qtm-paperbright"],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "03",
    slug: "paint-coating",
    name: "Paint & Coating Industry",
    cluster: "Coatings, Paper & Inks",
    image: "/images/industries/paint-coating.jpg",
    imageAlt:
      "Creamy bone-white and mineral-grey architectural coating swirls across dark slate",
    shortIntro:
      "Mineral extenders connected with decorative emulsions, primers, and industrial coating formulations.",
    overview:
      "Quantum Terra Minerals supplies industrial minerals for decorative and industrial paint and coating applications. Documented connections include China Clay / Kaolin along with QTM CoatPro™ and QTM CalcineX™ product lines.",
    applicationAreas: [
      "Decorative architectural emulsion paints",
      "Industrial protective coatings",
      "Primers, undercoats, and matte finishes",
      "Water-based and solvent-based coating formulations",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: ["qtm-coatpro", "qtm-calcinex"],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "04",
    slug: "rubber",
    name: "Rubber Industry",
    cluster: "Polymers, Rubber & Cable",
    image: "/images/industries/rubber.jpg",
    imageAlt:
      "Molded black vulcanized rubber profiles and seals dusted lightly with pale mineral powder",
    shortIntro:
      "Mineral fillers associated with rubber compounding, molded elastomer goods, and industrial rubber products.",
    overview:
      "Quantum Terra Minerals provides mineral fillers for rubber compounding applications. Documented sector connections include China Clay / Kaolin and the QTM RubberTech™ and QTM CalcineX™ branded ranges.",
    applicationAreas: [
      "General rubber compounding",
      "Molded industrial seals, hoses, and profiles",
      "Footwear and extruded elastomer components",
      "Specialty industrial rubber goods",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: ["qtm-rubbertech", "qtm-calcinex"],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "05",
    slug: "plastic-polymer",
    name: "Plastic & Polymer Industry",
    cluster: "Polymers, Rubber & Cable",
    image: "/images/industries/plastic-polymer.jpg",
    imageAlt:
      "Smoked-graphite and bone-white engineered polymer pellets and molded industrial components on dark slate",
    shortIntro:
      "Mineral fillers connected with polymer compounding, extrusion, and engineered plastic applications.",
    overview:
      "Quantum Terra Minerals supplies functional mineral fillers associated with polymer compounding across plastics manufacturing, connected with China Clay / Kaolin and the QTM PolyShield™ and QTM CalcineX™ product ranges.",
    applicationAreas: [
      "Thermoplastic and polymer compounding",
      "Extruded profiles, films, and sheets",
      "Injection-molded industrial polymer components",
      "Masterbatch and functional filler formulations",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: ["qtm-polyshield", "qtm-calcinex"],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "06",
    slug: "calcined-kaolin",
    name: "Calcined Kaolin Industry",
    cluster: "Polymers, Rubber & Cable",
    image: "/images/industries/calcined-kaolin.webp",
    imageAlt:
      "Fine bone-white calcined mineral powder cascading on dark slate under warm amber rim light",
    shortIntro:
      "Thermally processed kaolin applications across coatings, plastics, rubber, cable compounds, and specialty uses.",
    overview:
      "QTM's calcined kaolin focus connects controlled thermal mineral processing with demanding downstream sectors including paints, plastics, rubber, cable compounds, and specialty industrial uses, represented by QTM CalcineX™.",
    applicationAreas: [
      "Paints and architectural coatings",
      "Plastics and polymer compounds",
      "Rubber and cable insulation compounds",
      "Specialty industrial mineral formulations",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: ["qtm-calcinex"],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "07",
    slug: "cable-wire",
    name: "Cable & Wire Industry",
    cluster: "Polymers, Rubber & Cable",
    image: "/images/industries/cable-wire.webp",
    imageAlt:
      "Precision cross-section of heavy-duty copper conductors nested inside sleek dark polymer cable insulation",
    shortIntro:
      "Processed kaolin minerals associated with PVC, XLPE, and specialty cable insulation compounds.",
    overview:
      "Quantum Terra Minerals supplies processed kaolin associated with PVC, XLPE, and specialty cable compound applications. QTM CalcineX™ is also documented for cable compound uses.",
    applicationAreas: [
      "PVC cable insulation and sheathing compounds",
      "XLPE medium and high-voltage cable compounds",
      "Specialty industrial wire and cable jackets",
      "Elastomeric cable compounding",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: ["qtm-calcinex"],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "08",
    slug: "fiberglass",
    name: "Fiberglass Industry",
    cluster: "Ceramics, Refractory & Foundry",
    image: "/images/industries/fiberglass.jpg",
    imageAlt:
      "Shimmering woven glass-fiber textile strands and fine spun mineral filaments on obsidian background",
    shortIntro:
      "Industrial mineral feedstocks connected with glass-fiber melting and composite manufacturing.",
    overview:
      "Fiberglass manufacturing utilizes mineral raw materials within alumina-silica batch formulations. Detailed QTM-specific product documentation for this category is confirmed directly upon enquiry—contact QTM to discuss your application requirements.",
    applicationAreas: [
      "Continuous glass fiber batch formulations",
      "Reinforcement glass wool and mat production",
      "Composite and industrial insulation materials",
    ],
    mineralSlugs: ["kaolin", "silica-sand", "quartz"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: false,
  },
  {
    index: "09",
    slug: "refractory",
    name: "Refractory Industry",
    cluster: "Ceramics, Refractory & Foundry",
    image: "/images/industries/refractory.jpg",
    imageAlt:
      "Stacked geometric terracotta-charcoal and stone-grey refractory firebricks catching warm amber rim light",
    shortIntro:
      "Mineral raw materials associated with fire bricks, castables, mortars, and kiln furniture.",
    overview:
      "Quantum Terra Minerals supplies mineral raw materials connected with refractory applications including fire bricks, castables, mortars, and kiln furniture, supported by China Clay / Kaolin and Bauxite within the mineral portfolio.",
    applicationAreas: [
      "Fire bricks and shaped refractories",
      "Refractory castables and monolithic linings",
      "Refractory mortars and bonding mixes",
      "Kiln furniture and high-temperature supports",
    ],
    mineralSlugs: ["kaolin", "bauxite"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "10",
    slug: "cement",
    name: "Cement Industry",
    cluster: "Construction & Infrastructure",
    image: "/images/industries/cement.webp",
    imageAlt:
      "Architectural cast concrete forms with fine mineral-grey cement powder and raw clinker nodules on dark slate",
    shortIntro:
      "Selected kaolin raw material applications supporting cement raw mix and specialty cement manufacturing.",
    overview:
      "Quantum Terra Minerals supplies kaolin used as a corrective raw material in cement manufacturing, covering OPC raw mix, PPC, white cement, and specialty cement operations.",
    applicationAreas: [
      "OPC raw mix corrective mineral inputs",
      "PPC and blended cement formulations",
      "White cement manufacturing",
      "Specialty cementitious applications",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "11",
    slug: "adhesives-sealants",
    name: "Adhesives & Sealants Industry",
    cluster: "Coatings, Paper & Inks",
    image: "/images/industries/adhesives-sealants.jpg",
    imageAlt:
      "Smooth bone-white industrial sealant bead bridging precision machined dark stone plates",
    shortIntro:
      "Kaolin fillers associated with water-based and solvent-based adhesive and sealant formulations.",
    overview:
      "Quantum Terra Minerals supplies kaolin fillers used in water-based and solvent-based adhesives and sealants across industrial bonding and construction sealing applications.",
    applicationAreas: [
      "Water-based industrial and construction adhesives",
      "Solvent-based bonding formulations",
      "Architectural caulks and joint sealants",
      "Gap-filling compounds and mastics",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "12",
    slug: "agriculture",
    name: "Agriculture Industry",
    cluster: "Life Sciences, Care & Agri",
    image: "/images/industries/agriculture.jpg",
    imageAlt:
      "Rich dark tilled soil clods, golden wheat stalks, and natural clay granules in low amber sunrise light",
    shortIntro:
      "Natural kaolin mineral applications for fertilizer formulations, crop protection carriers, and seed coatings.",
    overview:
      "Quantum Terra Minerals supplies natural kaolin used in agricultural formulations as a carrier, anti-caking input, seed coating medium, and crop protection mineral.",
    applicationAreas: [
      "Fertilizer conditioning and anti-caking formulations",
      "Crop protection mineral sprays and carriers",
      "Pesticide carrier formulations",
      "Seed coating applications",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "13",
    slug: "cosmetic",
    name: "Cosmetic Industry",
    cluster: "Life Sciences, Care & Agri",
    image: "/images/industries/cosmetic.jpg",
    imageAlt:
      "Silky bone-white cosmetic clay powder waves beside unbranded dark smoked-glass apothecary vessels",
    shortIntro:
      "Processed clay minerals associated with cosmetics, personal care formulations, and topical preparations.",
    overview:
      "Quantum Terra Minerals supplies finely processed kaolin associated with cosmetic and personal care manufacturing. Suitability and regulatory requirements are verified against customer specifications—contact QTM to discuss your application requirements.",
    applicationAreas: [
      "Pressed and loose cosmetic powders",
      "Clay masks and skincare formulations",
      "Personal care and toiletries preparations",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "14",
    slug: "pharmaceutical",
    name: "Pharmaceutical Industry",
    cluster: "Life Sciences, Care & Agri",
    image: "/images/industries/pharmaceutical.webp",
    imageAlt:
      "Clean borosilicate glass mortar and pestle with fine white mineral powder and clear laboratory vials on dark slate",
    shortIntro:
      "Purified kaolin applications for pharmaceutical and healthcare manufacturing subject to customer specifications.",
    overview:
      "Quantum Terra Minerals supplies purified kaolin for selected pharmaceutical and healthcare manufacturing applications, aligned with customer-defined specifications and applicable regulatory standards.",
    applicationAreas: [
      "Pharmaceutical excipient and formulation applications",
      "Healthcare and dermatological preparations",
      "Customer-specified regulated mineral applications",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "15",
    slug: "animal-feed",
    name: "Animal Feed Industry",
    cluster: "Life Sciences, Care & Agri",
    image: "/images/industries/animal-feed.jpg",
    imageAlt:
      "Golden compressed grain feed pellets beside pale natural mineral clay powder on dark slate",
    shortIntro:
      "Natural kaolin used as a flow aid, anti-caking input, and mineral ingredient in feed formulations.",
    overview:
      "Quantum Terra Minerals supplies natural kaolin developed for animal nutrition and feed applications, used as a flow aid, anti-caking agent, and functional mineral ingredient subject to applicable local regulations.",
    applicationAreas: [
      "Compound animal feed anti-caking inputs",
      "Feed premix flow-aid formulations",
      "Pelletized feed manufacturing support (subject to local regulations)",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "16",
    slug: "detergent",
    name: "Detergent Industry",
    cluster: "Life Sciences, Care & Agri",
    image: "/images/industries/detergent.jpg",
    imageAlt:
      "Crystalline bone-white granular detergent powder and micro-bubbles on dark slate catching warm light",
    shortIntro:
      "Refined kaolin minerals associated with powder detergents and household cleaning product formulations.",
    overview:
      "Quantum Terra Minerals supplies refined kaolin associated with detergent and household cleaning product manufacturing, supporting granular formulations and handling stability.",
    applicationAreas: [
      "Powder laundry detergent formulations",
      "Household cleaning compounds and scouring products",
      "Detergent cake and bar manufacturing",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "17",
    slug: "printing-ink",
    name: "Printing Ink Industry",
    cluster: "Coatings, Paper & Inks",
    image: "/images/industries/printing-ink.webp",
    imageAlt:
      "Glossy dark obsidian black and warm brass printing ink ribbons across a precision steel roller",
    shortIntro:
      "Fine-particle kaolin applications supporting printing ink formulations and pigment dispersion.",
    overview:
      "Quantum Terra Minerals supplies fine-particle kaolin associated with printing ink manufacturing across commercial printing and packaging ink applications.",
    applicationAreas: [
      "Offset and gravure printing ink formulations",
      "Flexographic packaging inks",
      "Pigment dispersion and extender applications",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "18",
    slug: "construction-chemicals",
    name: "Construction Chemicals Industry",
    cluster: "Construction & Infrastructure",
    image: "/images/industries/construction-chemicals.webp",
    imageAlt:
      "Smooth bone-white wall putty and specialty mineral mortar sculpted across a raw dark concrete slab",
    shortIntro:
      "Industrial minerals supporting concrete blends, plasters, wall putty, and specialty building materials.",
    overview:
      "Quantum Terra Minerals supplies industrial minerals connected with construction chemicals and building material formulations, including wall putty, plasters, concrete blends, and mortar systems.",
    applicationAreas: [
      "Wall putty and skim coat formulations",
      "Plasters, tile adhesives, and dry-mix mortars",
      "Concrete blends and architectural building materials",
      "Specialty construction chemical formulations",
    ],
    mineralSlugs: ["kaolin", "silica-sand"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "19",
    slug: "water-treatment",
    name: "Water Treatment Industry",
    cluster: "Construction & Infrastructure",
    image: "/images/industries/water-treatment.webp",
    imageAlt:
      "Crystal-clear water cascading over layered dark basalt gravel and pale mineral filtration media in glass chamber",
    shortIntro:
      "Refined kaolin associated with selected water treatment and industrial filtration media applications.",
    overview:
      "Quantum Terra Minerals supplies refined kaolin associated with selected water treatment and filtration media applications. Suitability depends on the specific treatment process—contact QTM to discuss your application requirements.",
    applicationAreas: [
      "Selected industrial water filtration media",
      "Process clarification and mineral treatment support",
      "Specialized water treatment applications (process-dependent)",
    ],
    mineralSlugs: ["kaolin"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
  {
    index: "20",
    slug: "foundry",
    name: "Foundry Industry",
    cluster: "Ceramics, Refractory & Foundry",
    image: "/images/industries/foundry.webp",
    imageAlt:
      "Precision dark sand-casting mold cavity catching warm molten-brass radiant light in industrial studio",
    shortIntro:
      "Mineral inputs supporting mold making, core binding, and refractory lining operations in metal casting.",
    overview:
      "Quantum Terra Minerals supplies mineral raw materials for foundry and metal casting operations—including mold making, core binding, and refractory lining applications—supported by China Clay / Kaolin, Bentonite, and Silica Sand.",
    applicationAreas: [
      "Sand casting molds and green-sand systems",
      "Foundry core binding applications",
      "Furnace and ladle refractory linings",
      "Precision ferrous and non-ferrous metal casting support",
    ],
    mineralSlugs: ["kaolin", "bentonite", "silica-sand"],
    brandedProductIds: [],
    technicalInfoNote:
      "Contact QTM to discuss your application requirements.",
    sourceVerified: true,
  },
] as const;

export function getIndustryBySlug(
  slug: string
): IndustryApplicationProfile | undefined {
  return QTM_INDUSTRIES_CATALOG.find((item) => item.slug === slug);
}
