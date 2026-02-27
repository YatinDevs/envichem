// import {
//   industrialServices as seoIndustrial,
//   financialServices as seoFinancial,
// } from "@/utils/seoConfig";

// Industrial Services Detailed Data
export async function getIndustrialServiceData(slug) {
  const seoData = seoIndustrial[slug];

  if (!seoData) return null;

  // This could come from a CMS or database
  const serviceDetails = {
    "industrial-project-planning": {
      name: "Industrial Project Planning",
      fullDesc:
        "With 26+ years of experience, we provide end-to-end industrial project planning services. From initial site selection to final execution, we handle all aspects of your industrial project.",
      detailedDesc:
        "Our comprehensive project pla0nning service includes site feasibility studies, MIDC approval assistance, detailed project report preparation, budget planning, timeline management, and regulatory compliance. We ensure your project is completed on time and within budget.",
      features: [
        "Site Feasibility Study",
        "MIDC Approval Assistance",
        "Project Report Preparation",
        "Budget Planning",
        "Timeline Management",
        "Regulatory Compliance",
      ],
      benefits: [
        {
          title: "Expert Team",
          desc: "Led by Milind Rajhans, our team has 26+ years of combined experience in industrial consulting.",
        },
        {
          title: "Proven Track Record",
          desc: "Successfully handled 1000+ MIDC projects with 100% client satisfaction rate.",
        },
        {
          title: "End-to-End Support",
          desc: "We handle everything from documentation to final approvals, saving you time and effort.",
        },
      ],
    },
    "bank-auction-deals-sarfaesi": {
      name: "Bank Auction Deals (SARFAESI)",
      fullDesc:
        "Expert guidance on SARFAESI Act bank auction deals. We help you identify profitable industrial plots and navigate the auction process successfully.",
      detailedDesc:
        "We provide complete assistance in identifying, evaluating, and bidding on SARFAESI Act bank auction properties. Our team conducts thorough due diligence, handles legal documentation, and provides strategic bidding advice.",
      features: [
        "Auction Property Identification",
        "Due Diligence",
        "Bidding Strategy",
        "Legal Documentation",
        "Post-Auction Support",
        "Title Clearance",
      ],
      benefits: [
        {
          title: "Expert Team",
          desc: "Specialized knowledge in SARFAESI Act and auction procedures.",
        },
        {
          title: "Proven Track Record",
          desc: "Successfully helped clients acquire prime industrial properties.",
        },
        {
          title: "End-to-End Support",
          desc: "Complete assistance from identification to possession.",
        },
      ],
    },
    // Add all other services similarly...
  };

  // Default fallback for services not in detailed list
  return (
    serviceDetails[slug] || {
      name: seoData.title.split("|")[0].trim(),
      fullDesc: seoData.description,
      detailedDesc: seoData.description,
      features: [
        "Expert Consultation",
        "Documentation Support",
        "Government Liaison",
        "Fast Processing",
        "Compliance Assurance",
        "Post-Service Support",
      ],
      benefits: [
        {
          title: "Expert Team",
          desc: "Led by Milind Rajhans, our team has 26+ years of combined experience.",
        },
        {
          title: "Proven Track Record",
          desc: "Successfully handled 1000+ projects with 100% client satisfaction.",
        },
        {
          title: "End-to-End Support",
          desc: "We handle everything from start to finish.",
        },
      ],
    }
  );
}

// Financial Services Detailed Data
export async function getFinancialServiceData(slug) {
  const seoData = seoFinancial[slug];

  if (!seoData) return null;

  const serviceDetails = {
    "term-loans": {
      name: "Term Loans",
      fullDesc:
        "Assistance in securing term loans for industrial projects. We help you get the best terms from banks and financial institutions.",
      detailedDesc:
        "We provide complete assistance in securing term loans for industrial projects. Our services include loan assessment, documentation preparation, bank negotiation, interest optimization, and quick approval processing.",
      features: [
        "Loan Assessment",
        "Documentation",
        "Bank Negotiation",
        "Interest Optimization",
        "Quick Approval",
        "Disbursement Support",
      ],
      benefits: [
        {
          title: "Expert Team",
          desc: "Specialized knowledge in industrial project finance.",
        },
        {
          title: "Proven Track Record",
          desc: "Successfully secured loans for 500+ industrial projects.",
        },
        {
          title: "End-to-End Support",
          desc: "Complete assistance from application to disbursement.",
        },
      ],
    },
    // Add all other financial services...
  };

  return (
    serviceDetails[slug] || {
      name: seoData.title.split("|")[0].trim(),
      fullDesc: seoData.description,
      detailedDesc: seoData.description,
      features: [
        "Expert Consultation",
        "Documentation Support",
        "Bank Liaison",
        "Fast Processing",
        "Compliance Assurance",
        "Post-Service Support",
      ],
      benefits: [
        {
          title: "Expert Team",
          desc: "Led by Milind Rajhans, our team has 26+ years of experience.",
        },
        {
          title: "Proven Track Record",
          desc: "Successfully handled 1000+ projects with 100% client satisfaction.",
        },
        {
          title: "End-to-End Support",
          desc: "We handle everything from start to finish.",
        },
      ],
    }
  );
}

// Get all industrial services for listing
export async function getAllIndustrialServices() {
  return Object.entries(seoIndustrial).map(([slug, data]) => ({
    slug,
    name: data.title.split("|")[0].trim(),
    description: data.description,
    keywords: data.keywords,
  }));
}

// Get all financial services for listing
export async function getAllFinancialServices() {
  return Object.entries(seoFinancial).map(([slug, data]) => ({
    slug,
    name: data.title.split("|")[0].trim(),
    description: data.description,
    keywords: data.keywords,
  }));
}
// lib/data.js — Envichem Speciality Chemicals & Polymers Pvt Ltd
// Central data store for all site content

// ─── Company Info ────────────────────────────────────────────────────────────
export const companyInfo = {
  name: "Envichem Speciality Chemicals & Polymers Pvt Ltd",
  shortName: "Envichem",
  tagline: "Proven Science, Trusted Chemistry",
  phone: "+91-XXXXXXXXXX",
  email: "info@envichem.in",
  website: "https://envichem.in",
  address: "Nashik Ambad MIDC, Industrial Belt, Nashik, Maharashtra, India",
  postalCode: "422010",
  foundingYear: "2015",
  gstNo: "XXXXXXXXXXXXXXX",
  panNo: "XXXXXXXXXXX",
  socialLinks: {
    facebook: "#",
    twitter: "#",
    linkedin: "#",
    youtube: "#",
  },
};

// ─── About / Who We Are ──────────────────────────────────────────────────────
export const aboutData = {
  whoWeAre: {
    title: "Who We Are",
    subtitle: "Proven Science, Trusted Chemistry",
    paragraphs: [
      "Envichem is working with various chemical products such as Water Treatment Formulation Chemicals, Basic Polymers, Biocides, Sugar Process Chemicals, Paints Additives, and Waste Water Treatment Chemicals.",
      "Envichem has been providing services such as professional services, consultancy services, technical services, etc. to its clients and partners. No matter whether they are located in India, the Asian region, or abroad! We are working in offices all over India.",
      "Promoting Green Chemistry is Envichem's major motto.",
      "Envichem is also engaged in contract manufacturing of chemicals on the private label basis.",
      "Envichem can offer an extensive range of products as well as tailor-made solutions to cover every specific application. Which help you to optimize the efficiency of your water processes, in a result which will achieve the greatest economy and long term operational reliability.",
      "Envichem provides various water treatments chemicals such as Polymers, Cooling Water Treatment Chemicals, Boiler Water Treatment Chemicals, Biocides, Descalent, Reverse Osmosis Treatment Chemicals, etc. We manufacture and trade high-quality products as well as incorporating the latest technological researches.",
    ],
    highlights: [
      {
        label: "Products",
        value: "60+",
        description: "Specialty Chemical Products",
      },
      { label: "Industries", value: "10+", description: "Industries Served" },
      {
        label: "Presence",
        value: "Pan India",
        description: "Offices Across India",
      },
      { label: "Chemistry", value: "Green", description: "Eco-Friendly Focus" },
    ],
  },

  qualityPolicy: {
    title: "Quality Policy",
    description:
      "We are committed to provide specialty chemicals to our customers that fulfill their requirements. For this, we generate quality awareness among all our employees. We provide skills and knowledge training to our employees to maintain the quality of our products and services. We promise to achieve this through great teamwork, improvement and quality maintenance.",
  },

  mission: {
    title: "Our Mission",
    description:
      "Our mission is to be a major provider of sustainable solutions and technical services in the Asian Region. We can achieve it through long term partnerships with our Technical Service Providers. It will be beneficial to our clients, employees, communities, and the environment too.",
  },

  vision: {
    title: "Our Vision",
    description:
      "To become a globally recognized leader in specialty chemicals and green chemistry, delivering innovative and sustainable solutions that transform industrial water treatment and chemical processes across Asia and beyond.",
  },

  coreValues: [
    {
      title: "Innovation",
      description:
        "Continuous product innovation driven by Science × Technology × Culture.",
      icon: "Microscope",
    },
    {
      title: "Quality",
      description:
        "GMP norms, QC-tested batches, certificate of analysis with every dispatch.",
      icon: "Award",
    },
    {
      title: "Sustainability",
      description:
        "Promoting green chemistry as our major motto for environmental responsibility.",
      icon: "Leaf",
    },
    {
      title: "Customer First",
      description:
        "Technical knowledge sharing, on-site training, and solutions at customer sites.",
      icon: "Users",
    },
    {
      title: "Integrity",
      description:
        "Transparent business practices and long-term partnerships built on trust.",
      icon: "Shield",
    },
    {
      title: "Excellence",
      description:
        "Commitment to highest standards in manufacturing, R&D, and service delivery.",
      icon: "Star",
    },
  ],
};

// ─── Facility ────────────────────────────────────────────────────────────────
export const facilityData = {
  title: "Our Manufacturing Facility",
  subtitle: "State-of-the-Art Infrastructure at Nashik Ambad MIDC",
  description:
    "Envichem has a state of art manufacturing facility available in growing industrial belt at Nashik Ambad (Maharashtra), having Accessibility to various transport & Required facilities.",
  highlights: [
    {
      title: "Location",
      description:
        "Nashik Ambad MIDC — growing industrial belt of Maharashtra with excellent transport connectivity.",
    },
    {
      title: "Contract Manufacturing",
      description:
        "Complete contract manufacturing facility available for private label and custom formulations.",
    },
    {
      title: "GMP Compliant",
      description:
        "Manufacturing follows standard GMP procedures. Raw materials & finished goods tested and validated.",
    },
    {
      title: "Quality Control Lab",
      description:
        "In-house QC department tests every batch before dispatch. Certificate of analysis generated with each consignment.",
    },
    {
      title: "Counter Samples",
      description:
        "Counter samples kept for defined periods for reassurance and traceability.",
    },
    {
      title: "Storage & Logistics",
      description:
        "Adequate storage capacity with proper chemical handling and dispatch infrastructure.",
    },
  ],
  capabilities: [
    "Water Treatment Chemical Formulation",
    "Polymer Synthesis & Blending",
    "Biocide Manufacturing",
    "Custom Chemical Formulation",
    "Private Label Manufacturing",
    "Batch & Continuous Processing",
    "Quality Testing & Certification",
    "Packaging & Dispatch",
  ],
};

// ─── Research & Development ──────────────────────────────────────────────────
export const rndData = {
  title: "Research & Development",
  subtitle: "Science × Technology × Culture",
  description:
    "Our approach to R&D lies in the multiplier effect of Science × Technology × Culture. The continuous product innovation according to the applications is a real strength — this leads to product customization as per customer need.",
  focus: [
    {
      title: "Application-Specific Innovation",
      description:
        "Products developed and customized for specific industrial applications and water chemistry.",
    },
    {
      title: "Green Chemistry Research",
      description:
        "Developing eco-friendly formulations that reduce environmental impact while maintaining performance.",
    },
    {
      title: "Process Optimization",
      description:
        "Helping customers optimize their water treatment processes for maximum economy and reliability.",
    },
    {
      title: "New Product Development",
      description:
        "Continuous pipeline of new specialty chemicals addressing emerging industry needs.",
    },
  ],
};

// ─── Capabilities / Strengths ────────────────────────────────────────────────
export const capabilitiesData = {
  title: "Our Strengths",
  subtitle: "Why Choose Envichem",
  strengths: [
    {
      title: "Infrastructure",
      description:
        "Envichem has a state of art manufacturing facility available in growing industrial belt at Nashik Ambad (Maharashtra), having Accessibility to various transport & Required facilities.",
      icon: "Factory",
    },
    {
      title: "Product Quality & Assurance",
      description:
        "The Product manufactured at Envichem follows the standard procedures according to GMP norms. Raw materials & finished goods are tested, validated & assured with quality assurance plan. The counter samples are kept for certain period for reassurance. Every Batch of chemicals is tested by QC department before dispatch. Certificate of analysis is generated alongwith.",
      icon: "ShieldCheck",
    },
    {
      title: "Research & Development",
      description:
        "Our approach to R&D Lies in the multiplier effect of Science × Technology × Culture. The continuous product innovation according to the applications is a real strength this leads to product customization as per customer need.",
      icon: "Microscope",
    },
    {
      title: "Customer Support",
      description:
        "Our major strength lies in our technical knowledge, experience in application which we always share with our customer by training and providing solutions even at their customer sights.",
      icon: "HeadphonesIcon",
    },
    {
      title: "Green Chemistry",
      description:
        "Promoting Green Chemistry is Envichem's major motto. We develop eco-friendly formulations that minimize environmental impact while maximizing performance and operational efficiency.",
      icon: "Leaf",
    },
    {
      title: "Contract Manufacturing",
      description:
        "Complete contract manufacturing facility available for private label chemicals. From formulation development to finished product packaging — end-to-end manufacturing services.",
      icon: "Handshake",
    },
  ],
  certifications: [
    "GMP Compliant Manufacturing",
    "ISO Quality Standards",
    "QC Tested & Certified Batches",
    "Certificate of Analysis with Every Dispatch",
  ],
};

// ─── Products — Complete Catalog from PDF ────────────────────────────────────
export const productCategories = [
  {
    slug: "polymers",
    name: "Polymers",
    shortDescription:
      "High-performance industrial polymers for water treatment and scale inhibition.",
    description:
      "Envichem manufactures a comprehensive range of industrial polymers including Polymaleic Acid, Acrylic Acid Homopolymer, various copolymers and terpolymers used extensively in water treatment, scale inhibition, and dispersant applications.",
    icon: "FlaskConical",
    products: [
      {
        code: "POLY 200",
        name: "Polymaleic Acid (PMA)",
        description:
          "Scale inhibitor for cooling water and boiler systems. Effective calcium carbonate and calcium sulfate scale prevention.",
      },
      {
        code: "POLY 1000",
        name: "Acrylic Acid Homopolymer",
        description:
          "Dispersant and scale inhibitor. Used in cooling water treatment, boiler water treatment and as a threshold inhibitor.",
      },
      {
        code: "POLY 2000",
        name: "AA/AMPS Copolymer",
        description:
          "High-performance scale and corrosion inhibitor for cooling water and RO systems. Excellent calcium phosphate inhibition.",
      },
      {
        code: "POLY 2001",
        name: "AA/HPA Copolymer",
        description:
          "Copolymer of acrylic acid and hydroxypropyl acrylate for scale and deposit control in cooling systems.",
      },
      {
        code: "POLY 3100",
        name: "Carboxylate Sulphonate / Non Ionic Terpolymer",
        description:
          "Multi-functional terpolymer providing scale inhibition, dispersion, and crystal modification in water systems.",
      },
      {
        code: "POLY 5000",
        name: "AA/AMPS/MA Terpolymer",
        description:
          "High-performance terpolymer for severe scaling conditions. Effective against calcium carbonate, sulfate, and phosphate scales.",
      },
      {
        code: "POLY 500",
        name: "Sodium Polyacrylate",
        description:
          "Excellent dispersant for suspended solids, iron oxide, and clay in cooling and boiler water treatment systems.",
      },
      {
        code: "POLY 416",
        name: "Phosphinopolycarboxylic Acid (PCA)",
        description:
          "Green chemistry scale inhibitor. Phosphorus-free alternative for environmentally sensitive applications.",
      },
    ],
  },
  {
    slug: "biocides",
    name: "Biocides",
    shortDescription:
      "Microbiological control for cooling towers, process water, and industrial water systems.",
    description:
      "Industrial biocides for controlling bacteria, algae, and fungi in cooling towers, process water, industrial water systems, and various manufacturing processes.",
    icon: "Shield",
    products: [
      {
        code: "Envi-Quat 50",
        name: "BKC-50% (Benzalkonium Chloride)",
        description:
          "50% Benzalkonium Chloride. Non-oxidizing biocide for cooling towers, paper mills, and industrial water treatment.",
      },
      {
        code: "Envi-Quat 80",
        name: "BKC-80% (Benzalkonium Chloride)",
        description:
          "80% Benzalkonium Chloride. Concentrated non-oxidizing biocide for heavy microbial contamination applications.",
      },
      {
        code: "Envi-Iso 1.5",
        name: "CIT / MIT, Isothiazoline 1.5%",
        description:
          "1.5% Isothiazoline (CIT/MIT). Broad-spectrum biocide effective against bacteria, fungi, and algae at low dosages.",
      },
      {
        code: "Envi-Carba 40",
        name: "Sodium Dimethyl Dithio Carbamate Compound Based 40% [SDMDC-40%]",
        description:
          "40% SDMDC-based biocide. Non-oxidizing biocide particularly effective against sulfate-reducing bacteria (SRB).",
      },
    ],
  },
  {
    slug: "cooling-water-treatment",
    name: "Cooling Water Treatment",
    shortDescription:
      "Complete cooling water treatment chemical solutions for industrial cooling systems.",
    description:
      "Comprehensive cooling water treatment chemical solutions including antiscalents, corrosion inhibitors, biocides, biodispersants, and specialty chemicals for open recirculating, once-through, and closed cooling systems.",
    icon: "Droplets",
    products: [
      {
        code: "CT-Anti 20",
        name: "Antiscalent",
        description:
          "Scale inhibitor for cooling water systems. Prevents calcium carbonate, calcium sulfate, and silica scale formation.",
      },
      {
        code: "CT-102",
        name: "Corrosion Inhibitor",
        description:
          "Multi-metal corrosion inhibitor for cooling water systems. Protects mild steel, copper, and aluminum alloys.",
      },
      {
        code: "CT-BIO 10",
        name: "Biocide",
        description:
          "Non-oxidizing biocide for cooling tower water treatment. Controls bacteria, algae, and fungi growth.",
      },
      {
        code: "CT-BIO 20",
        name: "Biocide",
        description:
          "Broad-spectrum non-oxidizing biocide for severe microbiological fouling in cooling systems.",
      },
      {
        code: "CT-DISP 20",
        name: "Biodispersant",
        description:
          "Biodispersant for cooling water. Penetrates and disperses biofilm, improving biocide efficacy and heat transfer.",
      },
      {
        code: "CT-BIO 66",
        name: "Oxydizing Biocide",
        description:
          "Oxidizing biocide for cooling towers. Fast-acting microbiological control with broad-spectrum activity.",
      },
      {
        code: "CL-77",
        name: "Chiller Chemical",
        description:
          "Specialty chemical for closed-loop chiller systems. Combined corrosion inhibition and microbiological control.",
      },
    ],
  },
  {
    slug: "boiler-water-treatment",
    name: "Boiler Water Treatment",
    shortDescription:
      "Boiler water treatment chemicals for scale, corrosion, and pH control.",
    description:
      "Complete range of boiler water treatment chemicals including all-in-one treatments, antiscalents, sludge conditioners, pH boosters, oxygen scavengers, and condensate treatment chemicals for low, medium, and high-pressure boilers.",
    icon: "Flame",
    products: [
      {
        code: "BT-10",
        name: "All in one for boiler",
        description:
          "Multi-functional boiler water treatment chemical combining scale inhibition, dispersant, and oxygen scavenging in a single product.",
      },
      {
        code: "BT-20",
        name: "Antiscalent",
        description:
          "Boiler antiscalent for preventing calcium, magnesium, and silica scale deposits on boiler tubes and surfaces.",
      },
      {
        code: "BT-21",
        name: "Antiscalent cum Sludge conditioner",
        description:
          "Combined antiscalent and sludge conditioner. Prevents scale formation and conditions sludge for easy blowdown removal.",
      },
      {
        code: "BT-SC",
        name: "Sludge Conditioner",
        description:
          "Sludge conditioner for boiler water treatment. Modifies sludge characteristics for easy removal through blowdown.",
      },
      {
        code: "BT-14",
        name: "pH booster caustic based",
        description:
          "Caustic-based pH booster for boiler water alkalinity maintenance. Maintains optimum pH range for corrosion prevention.",
      },
      {
        code: "BT-15",
        name: "pH booster Morphiline based",
        description:
          "Morpholine-based pH booster. Volatile amine treatment for condensate pH control and return line corrosion prevention.",
      },
      {
        code: "BT-30",
        name: "SMBS based Oxygen Scavenger",
        description:
          "Sodium metabisulphite-based oxygen scavenger. Removes dissolved oxygen to prevent oxygen pitting corrosion in boilers.",
      },
      {
        code: "BT-31",
        name: "Hydrazine Hydrate based Oxygen Scavenger",
        description:
          "Hydrazine hydrate-based oxygen scavenger for medium and high-pressure boilers. Reacts with dissolved oxygen and passivates metal surfaces.",
      },
      {
        code: "BT-32",
        name: "Condensate return line chemical",
        description:
          "Condensate return line treatment chemical. Prevents corrosion in condensate piping systems caused by CO2 and oxygen.",
      },
      {
        code: "BT-18",
        name: "Fire side chemicals",
        description:
          "Fireside treatment chemicals for boilers. Prevents high-temperature corrosion, slag deposits, and fireside fouling.",
      },
    ],
  },
  {
    slug: "boiler-fireside-treatment",
    name: "Boiler Fireside Treatment",
    shortDescription:
      "Fireside chemicals to prevent high-temperature corrosion and slag deposits.",
    description:
      "Specialized fireside treatment chemicals for boilers that prevent high-temperature corrosion, slag deposits, and fireside fouling, improving boiler efficiency and extending tube life.",
    icon: "Flame",
    products: [
      {
        code: "BT-18",
        name: "Fire side chemicals",
        description:
          "Comprehensive fireside treatment for boilers. Reduces slagging, fouling, and high-temperature corrosion on boiler tubes and superheaters. Improves heat transfer efficiency and extends equipment life.",
      },
    ],
  },
  {
    slug: "reverse-osmosis-treatment",
    name: "Reverse Osmosis Treatment",
    shortDescription:
      "RO antiscalents, biocides, and membrane cleaners for RO systems.",
    description:
      "Complete range of reverse osmosis treatment chemicals including antiscalents for various water chemistries, RO biocides, and acidic/alkaline membrane cleaners for maintaining optimal RO system performance.",
    icon: "Layers",
    products: [
      {
        code: "RO-ANTI 30",
        name: "Regular RO Alkaline Antiscalent",
        description:
          "Alkaline antiscalent for standard RO applications. Prevents calcium carbonate, calcium sulfate, and barium sulfate scaling.",
      },
      {
        code: "RO-ANTI 20",
        name: "High Silica Antiscalent",
        description:
          "Specialty antiscalent for high-silica feed water. Prevents silica and silicate scaling in RO membranes.",
      },
      {
        code: "RO-ANTI 10A",
        name: "Acidic RO Antiscalent",
        description:
          "Acidic antiscalent for high-hardness and high-alkalinity feed water. Provides excellent scale control with pH reduction.",
      },
      {
        code: "RO-BIO 05",
        name: "RO Biocide - DBNPA based",
        description:
          "DBNPA-based biocide for RO systems. Fast-acting, non-oxidizing biocide compatible with polyamide RO membranes.",
      },
      {
        code: "RO-CLEAN A01",
        name: "Acidic Membrane Cleaner",
        description:
          "Acidic membrane cleaner for removing inorganic scale (calcium carbonate, iron oxide, silica) from RO membranes.",
      },
      {
        code: "RO-CLEAN B01",
        name: "Alkaline Membrane Cleaner",
        description:
          "Alkaline membrane cleaner for removing organic fouling, biofilm, and colloidal deposits from RO membranes.",
      },
    ],
  },
  {
    slug: "descalent",
    name: "Descalent",
    shortDescription:
      "Industrial descaling chemicals for boilers, heat exchangers, and equipment.",
    description:
      "Safe and effective industrial descaling chemicals for removing scale deposits from boilers, heat exchangers, condensers, cooling towers, and industrial piping systems.",
    icon: "Beaker",
    products: [
      {
        code: "DS-14",
        name: "HCL + Rhodine Based",
        description:
          "HCL and Rhodine-based descalent with built-in corrosion inhibitor. Safe for use on mild steel, cast iron, and copper equipment.",
      },
      {
        code: "DS-10",
        name: "Sulphamic Based",
        description:
          "Sulphamic acid-based descalent. Safer alternative to HCL-based products. Suitable for stainless steel and copper alloy equipment.",
      },
      {
        code: "DS-30",
        name: "Descalent Polymer based",
        description:
          "Polymer-based descalent for gentle scale removal. Ideal for delicate equipment and where acid-based products cannot be used.",
      },
    ],
  },
  {
    slug: "effluent-water-treatment",
    name: "Effluent Water Treatment",
    shortDescription:
      "Flocculants, coagulants, and color removal agents for ETP/STP.",
    description:
      "Complete range of effluent and waste water treatment chemicals including anionic, cationic, and non-ionic flocculants, coagulants for ETP and swimming pools, and color removal agents for textile and sugar industries.",
    icon: "Droplets",
    products: [],
    subcategories: [
      {
        name: "Anionic Flocculants",
        products: [
          {
            code: "Envifloc 160",
            name: "High Charge Anionic Flocculant",
            charge: "High",
            viscosity: "3000 - 4000 CPS",
            ph: "7.5 ± 1.0",
            molecularWeight: "15 - 18 Million",
            applications: "Dewatering: Mineral Processing & Oilfield",
          },
          {
            code: "Envifloc 161",
            name: "High-Medium Charge Anionic Flocculant",
            charge: "High-Medium",
            viscosity: "1400 - 3000 CPS",
            ph: "7.5 ± 1.0",
            molecularWeight: "12 - 15 Million",
            applications:
              "For ETP: Chemical, Textile, Pharma & Paper Industries",
          },
          {
            code: "Envifloc 162",
            name: "Medium-Low Charge Anionic Flocculant",
            charge: "Medium-Low",
            viscosity: "900 - 1600 CPS",
            ph: "7.5 ± 1.0",
            molecularWeight: "10 - 12 Million",
            applications: "Water Treatment & Mining",
          },
          {
            code: "Envifloc 163",
            name: "Low Charge Anionic Flocculant",
            charge: "Low",
            viscosity: "300 - 600 CPS",
            ph: "7.5 ± 1.0",
            molecularWeight: "8 - 10 Million",
            applications: "Water Treatment & Mining",
          },
        ],
      },
      {
        name: "Cationic Flocculants",
        products: [
          {
            code: "Envifloc 498",
            name: "High Charge Cationic Flocculant",
            charge: "High",
            ph: "4 ± 1.0",
            applications: "ETP & STP Dewatering",
          },
          {
            code: "Envifloc 496",
            name: "High-Medium Charge Cationic Flocculant",
            charge: "High-Medium",
            ph: "4 ± 1.0",
            applications: "ETP & STP Dewatering",
          },
          {
            code: "Envifloc 494",
            name: "Medium-Low Charge Cationic Flocculant",
            charge: "Medium-Low",
            ph: "4 ± 1.0",
            applications: "ETP & STP Dewatering",
          },
          {
            code: "Envifloc 492",
            name: "Low Charge Cationic Flocculant",
            charge: "Low",
            ph: "4 ± 1.0",
            applications: "ETP & STP, Sludge Dewatering, Paper Machine as RDF",
          },
        ],
      },
      {
        name: "Non-Ionic Flocculants",
        products: [
          {
            code: "Envifloc 100",
            name: "Non-Ionic Flocculant",
            charge: "60 - 100",
            ph: "7.5 ± 1.0",
            applications: "Mining & Water Treatment",
          },
        ],
      },
      {
        name: "Color Removal Agents",
        products: [
          {
            code: "CR-45 (POLYDCDA)",
            name: "Color Removal Agent 45%",
            solid: "45%",
            ph: "4.0 ± 1.0",
            applications: "Color Removal",
          },
          {
            code: "CR-50 (POLYDCDA)",
            name: "Color Removal Agent 50%",
            solid: "50%",
            ph: "4.0 ± 1.0",
            applications: "Color Removal",
          },
          {
            code: "POLYDADMAC - 40%",
            name: "POLYDADMAC 40%",
            solid: "40%",
            ph: "(10% solution in water) - 4.5 to 5.5",
            applications:
              "Colour Precipitant/Decolouriser / Viscosity Booster / Cationic Polyelectrolyte",
          },
          {
            code: "Polyamine 50%",
            name: "Polyamine 50%",
            solid: "50%",
            ph: "4 ± 1.0",
            applications: "Color removal in sugar",
          },
        ],
      },
      {
        name: "Coagulants",
        products: [
          {
            code: "Envifloc 231",
            name: "Coagulant 231",
            solid: "44 ± 2",
            viscosity: "44 - 200",
            ph: "3.2 ± 2.0",
            applications: "ETP & Swimming Pool",
          },
          {
            code: "Envifloc 234",
            name: "Coagulant 234",
            solid: "33 ± 2",
            viscosity: "100 - 500",
            ph: "3.2 ± 2.0",
            applications: "ETP & Swimming Pool",
          },
          {
            code: "Envifloc 331",
            name: "Coagulant 331",
            solid: "50 ± 2",
            viscosity: "100 - 400",
            ph: "3.2 ± 2.0",
            applications: "ETP & Swimming Pool",
          },
          {
            code: "Envifloc 237",
            name: "Coagulant 237",
            solid: "29 ± 2",
            viscosity: "25 - 150",
            ph: "3.2 ± 2.0",
            applications: "ETP & Swimming Pool",
          },
          {
            code: "Envifloc 236",
            name: "Coagulant 236",
            solid: "36 ± 2",
            viscosity: "150 - 550",
            ph: "3.2 ± 2.0",
            applications: "ETP & Swimming Pool",
          },
        ],
      },
    ],
  },
  {
    slug: "antifoamers-and-defoamers",
    name: "Antifoamers & Defoamers",
    shortDescription:
      "Silicon, non-silicon, glycol-based, and powder defoamers for industrial applications.",
    description:
      "Complete range of silicon and non-silicon defoamers including glycol-based and powder defoamers. Custom defoamers for construction, agriculture, and other applications manufactured on demand.",
    icon: "FlaskConical",
    products: [],
    subcategories: [
      {
        name: "Silicon Defoamers",
        products: [
          {
            code: "DF-05",
            name: "Silicon Defoamer 5%",
            activeContent: "5%",
            description:
              "5% active silicon-based defoamer for general industrial use.",
          },
          {
            code: "DF-10",
            name: "Silicon Defoamer 10%",
            activeContent: "10%",
            description:
              "10% active silicon-based defoamer for moderate foam control.",
          },
          {
            code: "DF-20",
            name: "Silicon Defoamer 20%",
            activeContent: "20%",
            description:
              "20% active silicon-based defoamer for demanding applications.",
          },
          {
            code: "DF-30",
            name: "Silicon Defoamer 30%",
            activeContent: "30%",
            description:
              "30% active silicon-based defoamer for heavy foam applications.",
          },
          {
            code: "SDP 30",
            name: "Silicon Based Paper Defoamer 30%",
            activeContent: "30%",
            description:
              "30% silicon-based defoamer specifically formulated for paper manufacturing processes.",
          },
        ],
      },
      {
        name: "Non-Silicon & Glycol Based Defoamers",
        products: [
          {
            code: "NS-DF 10",
            name: "Non-Silicon Defoamer 10%",
            activeContent: "10%",
            description:
              "10% active non-silicon defoamer for silicone-sensitive applications.",
          },
          {
            code: "NS-DF 20",
            name: "Non-Silicon Defoamer 20%",
            activeContent: "20%",
            description:
              "20% active non-silicon defoamer for moderate foam in sensitive processes.",
          },
          {
            code: "NS-GNDF 30",
            name: "Glycol Non-Silicon Defoamer 30%",
            activeContent: "30%",
            description:
              "30% glycol-based non-silicon defoamer for high-performance foam control.",
          },
          {
            code: "PW-100",
            name: "Powder Defoamer",
            activeContent: "Powder",
            description:
              "Powder defoamer for dry applications, cementitious products, and construction chemicals.",
          },
        ],
      },
    ],
    additionalInfo:
      "Defoamers for Construction, Agriculture and other applications are manufactured on demand.",
  },
  {
    slug: "sugar-process-chemicals",
    name: "Sugar Process Chemicals",
    shortDescription:
      "Specialty chemicals for sugar refining, color removal, and process optimization.",
    description:
      "Specialty chemicals for the sugar industry including color removal agents, viscosity boosters, and polyelectrolytes. Optimizing sugar processing efficiency with proven formulations.",
    icon: "Factory",
    products: [
      {
        code: "POLYDADMAC - 40%",
        name: "POLYDADMAC 40%",
        description:
          "Cationic polyelectrolyte for color removal, viscosity boosting, and decolourization in sugar processing. 40% solid content.",
      },
      {
        code: "Polyamine 50%",
        name: "Polyamine 50%",
        description:
          "50% Polyamine for color removal in sugar refining. Effective precipitant for color bodies in sugar syrup.",
      },
      {
        code: "CR-45 (POLYDCDA)",
        name: "Color Removal Agent 45%",
        description:
          "45% POLYDCDA color removal agent for sugar juice and syrup decolorization.",
      },
      {
        code: "CR-50 (POLYDCDA)",
        name: "Color Removal Agent 50%",
        description:
          "50% POLYDCDA color removal agent. Higher concentration for severe color removal requirements in sugar processing.",
      },
    ],
  },
];

// ─── Industries Served ───────────────────────────────────────────────────────
export const industriesServed = [
  {
    name: "Water Treatment",
    icon: "Droplets",
    description:
      "Cooling towers, boilers, RO systems, and process water treatment.",
  },
  {
    name: "Mining & Mineral Processing",
    icon: "Mountain",
    description:
      "Flocculants and coagulants for dewatering and mineral processing.",
  },
  {
    name: "Textile Industry",
    icon: "Shirt",
    description: "ETP chemicals, color removal, and process water treatment.",
  },
  {
    name: "Pharmaceutical",
    icon: "Pill",
    description: "Pure water systems, ETP treatment, and process chemicals.",
  },
  {
    name: "Paper & Pulp",
    icon: "FileText",
    description: "Defoamers, retention aids, and waste water treatment.",
  },
  {
    name: "Sugar Industry",
    icon: "Factory",
    description:
      "Color removal, decolorization, and process optimization chemicals.",
  },
  {
    name: "Construction",
    icon: "Building2",
    description:
      "Defoamers for cementitious products and construction chemicals.",
  },
  {
    name: "Agriculture",
    icon: "Leaf",
    description:
      "Custom defoamers and specialty chemicals for agricultural applications.",
  },
  {
    name: "Oil & Gas",
    icon: "Fuel",
    description:
      "Flocculants for oilfield dewatering and produced water treatment.",
  },
  {
    name: "Food & Beverage",
    icon: "Coffee",
    description:
      "Water treatment for food processing and boiler treatment chemicals.",
  },
];

// ─── Clients (Dummy) ─────────────────────────────────────────────────────────
export const clientsData = {
  title: "Our Trusted Clients",
  subtitle: "Serving Industries Across India & Asia",
  description:
    "Envichem is trusted by leading industrial establishments across India and the Asian region for their water treatment and specialty chemical needs.",
  testimonials: [
    {
      name: "Rajesh Kumar",
      designation: "Plant Manager",
      company: "Industrial Client 1",
      text: "Envichem's cooling water treatment chemicals have significantly reduced our scaling issues and improved heat exchanger efficiency. Their technical support team is always responsive.",
      rating: 5,
    },
    {
      name: "Suresh Patil",
      designation: "ETP Manager",
      company: "Textile Company",
      text: "We have been using Envichem's flocculants for our ETP plant and the results are excellent. The color removal agents work remarkably well for our textile effluent.",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      designation: "Operations Head",
      company: "Sugar Mill",
      text: "The sugar process chemicals from Envichem have improved our color removal efficiency significantly. Their team provided excellent on-site support during implementation.",
      rating: 5,
    },
    {
      name: "Amit Deshmukh",
      designation: "Maintenance Head",
      company: "Manufacturing Plant",
      text: "We switched to Envichem for boiler water treatment and have seen a noticeable improvement in boiler efficiency. Their all-in-one BT-10 product is very convenient.",
      rating: 4,
    },
  ],
  clientLogos: [
    // TODO: Add actual client logos
    { name: "Client 1", logo: "/clients/client-1.png" },
    { name: "Client 2", logo: "/clients/client-2.png" },
    { name: "Client 3", logo: "/clients/client-3.png" },
    { name: "Client 4", logo: "/clients/client-4.png" },
    { name: "Client 5", logo: "/clients/client-5.png" },
    { name: "Client 6", logo: "/clients/client-6.png" },
    { name: "Client 7", logo: "/clients/client-7.png" },
    { name: "Client 8", logo: "/clients/client-8.png" },
  ],
};

// ─── Blog Posts (Dummy) ──────────────────────────────────────────────────────
export const blogPosts = [
  {
    slug: "importance-of-cooling-water-treatment",
    title: "Why Cooling Water Treatment Is Critical for Industrial Efficiency",
    excerpt:
      "Untreated cooling water leads to scale, corrosion, and biological fouling that can reduce heat exchanger efficiency by up to 30%. Learn how proper chemical treatment can save your plant money.",
    author: "Envichem Team",
    date: "2025-01-15",
    category: "Cooling Water",
    image: "/blog/cooling-water.jpg",
    readTime: "5 min",
  },
  {
    slug: "understanding-ro-membrane-fouling",
    title: "Understanding RO Membrane Fouling: Causes, Prevention & Cleaning",
    excerpt:
      "RO membrane fouling is the number one cause of reduced system performance. This guide covers the four types of fouling and how antiscalents and cleaners can prevent costly membrane replacements.",
    author: "Envichem Team",
    date: "2025-01-28",
    category: "RO Treatment",
    image: "/blog/ro-fouling.jpg",
    readTime: "7 min",
  },
  {
    slug: "green-chemistry-water-treatment",
    title: "Green Chemistry in Water Treatment: Envichem's Approach",
    excerpt:
      "Discover how Envichem is leading the way in developing eco-friendly water treatment chemicals that deliver high performance while reducing environmental impact.",
    author: "Envichem Team",
    date: "2025-02-10",
    category: "Green Chemistry",
    image: "/blog/green-chemistry.jpg",
    readTime: "4 min",
  },
  {
    slug: "boiler-water-treatment-best-practices",
    title: "Boiler Water Treatment Best Practices for Maximum Efficiency",
    excerpt:
      "Proper boiler water treatment can extend boiler life by years and reduce fuel costs by up to 10%. Learn the essential chemical treatments for your boiler system.",
    author: "Envichem Team",
    date: "2025-02-20",
    category: "Boiler Treatment",
    image: "/blog/boiler-treatment.jpg",
    readTime: "6 min",
  },
];

// ─── FAQs ────────────────────────────────────────────────────────────────────
export const faqs = {
  general: [
    {
      question: "What does Envichem specialize in?",
      answer:
        "Envichem specializes in manufacturing specialty chemicals and polymers for water treatment applications including cooling water, boiler water, RO systems, effluent treatment, and industrial process chemicals.",
    },
    {
      question: "Where is Envichem's manufacturing facility?",
      answer:
        "Our state-of-the-art manufacturing facility is located in Nashik Ambad MIDC, Maharashtra, India — one of the growing industrial belts with excellent transport connectivity.",
    },
    {
      question: "Does Envichem offer contract manufacturing?",
      answer:
        "Yes, Envichem offers complete contract manufacturing facility for private label chemicals. From formulation development to finished product packaging — we provide end-to-end manufacturing services.",
    },
    {
      question: "What industries does Envichem serve?",
      answer:
        "We serve water treatment, mining, textile, pharmaceutical, paper & pulp, sugar, construction, agriculture, oil & gas, and food & beverage industries across India and the Asian region.",
    },
    {
      question: "Does Envichem provide on-site technical support?",
      answer:
        "Yes, our major strength lies in sharing technical knowledge and application experience with customers. We provide training and solutions even at customer sites.",
    },
    {
      question: "Are Envichem products tested for quality?",
      answer:
        "Yes, every batch is manufactured following GMP norms and tested by our QC department before dispatch. A Certificate of Analysis is generated with each consignment.",
    },
  ],
  products: [
    {
      question: "What types of polymers does Envichem manufacture?",
      answer:
        "We manufacture Polymaleic Acid (PMA), Acrylic Acid Homopolymers, AA/AMPS Copolymers, AA/HPA Copolymers, Carboxylate Sulphonate Terpolymers, Sodium Polyacrylate, and Phosphinopolycarboxylic Acid (PCA).",
    },
    {
      question: "Which biocides does Envichem offer?",
      answer:
        "Our biocide range includes Benzalkonium Chloride (BKC) in 50% and 80% concentrations, CIT/MIT Isothiazoline 1.5%, and SDMDC-40% for various industrial water treatment applications.",
    },
    {
      question: "Can Envichem customize products for specific applications?",
      answer:
        "Absolutely. Our R&D team specializes in application-specific product customization. We develop formulations tailored to your specific water chemistry and process requirements.",
    },
    {
      question: "What RO chemicals does Envichem offer?",
      answer:
        "We offer RO Alkaline Antiscalent (RO-ANTI 30), High Silica Antiscalent (RO-ANTI 20), Acidic Antiscalent (RO-ANTI 10A), DBNPA-based RO Biocide (RO-BIO 05), and Acidic/Alkaline Membrane Cleaners.",
    },
  ],
};

// ─── Navigation helpers ──────────────────────────────────────────────────────
export function getProductBySlug(slug) {
  return productCategories.find((cat) => cat.slug === slug);
}

export function getAllProductSlugs() {
  return productCategories.map((cat) => cat.slug);
}

export function getBlogBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
