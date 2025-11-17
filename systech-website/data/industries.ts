export interface Industry {
  slug: string
  title: string
  subtitle: string
  description: string
  hero: {
    title: string
    description: string
    image?: string
  }
  challenges: {
    title: string
    items: string[]
  }
  solutions: {
    title: string
    description: string
    features: {
      title: string
      description: string
      icon: string
    }[]
  }
  products: {
    title: string
    description: string
    href: string
  }[]
  segments: {
    title: string
    items: string[]
  }
  caseStudy?: {
    company: string
    result: string
    quote: string
  }
}

export const industries: Record<string, Industry> = {
  distribution: {
    slug: "distribution",
    title: "Distribution & Supply Chain",
    subtitle: "Streamline your distribution operations",
    description: "Comprehensive solutions for pharmaceutical, FMCG, building materials, and industrial product distribution.",
    hero: {
      title: "Transform Your Distribution Network",
      description: "End-to-end supply chain management built for the complexities of modern distribution.",
    },
    challenges: {
      title: "Distribution Challenges We Solve",
      items: [
        "Multi-location inventory synchronization",
        "Complex pricing and discount structures",
        "Batch and expiry tracking for pharma",
        "Sales force automation and tracking",
        "Route optimization and logistics",
        "Customer-specific pricing and terms",
      ],
    },
    solutions: {
      title: "Our Distribution Solutions",
      description: "Everything you need to run a modern distribution business",
      features: [
        {
          title: "Smart Inventory Management",
          description: "Real-time inventory across locations with automated reorder points and ABC analysis",
          icon: "Package",
        },
        {
          title: "Sales Force Automation",
          description: "Mobile app for sales team with order booking, customer visits, and target tracking",
          icon: "Users",
        },
        {
          title: "Multi-Location Warehousing",
          description: "Centralized control with location-specific operations and transfers",
          icon: "Warehouse",
        },
        {
          title: "Advanced Analytics",
          description: "Sales trends, product performance, and customer insights at your fingertips",
          icon: "BarChart",
        },
      ],
    },
    products: [
      {
        title: "Supply Chain Suite",
        description: "Our flagship distribution management solution",
        href: "/products/supply-chain",
      },
    ],
    segments: {
      title: "Industries We Serve",
      items: [
        "Pharmaceutical Distribution",
        "FMCG & Food Distribution",
        "Building Materials & Hardware",
        "Industrial Products",
        "Office Automation Products",
        "Electrical & Electronics",
      ],
    },
    caseStudy: {
      company: "ABC Pharma Distribution",
      result: "40% reduction in stockouts, 25% improvement in order fulfillment",
      quote: "Systech transformed our multi-city operations. Real-time visibility changed everything.",
    },
  },

  manufacturing: {
    slug: "manufacturing",
    title: "Manufacturing Solutions",
    subtitle: "Smart manufacturing for modern factories",
    description: "Complete manufacturing solution from planning to production to maintenance for discrete manufacturing industries.",
    hero: {
      title: "Industry 4.0 Ready Manufacturing",
      description: "From raw material to finished goods - complete visibility and control.",
    },
    challenges: {
      title: "Manufacturing Challenges We Solve",
      items: [
        "Production planning and scheduling",
        "Work order and shop floor management",
        "Quality control and inspections",
        "Equipment maintenance and downtime",
        "Material requirement planning",
        "Job costing and profitability",
      ],
    },
    solutions: {
      title: "Manufacturing Excellence Platform",
      description: "Integrated solution for the entire manufacturing lifecycle",
      features: [
        {
          title: "Production Planning",
          description: "MRP, capacity planning, and intelligent scheduling algorithms",
          icon: "Calendar",
        },
        {
          title: "Shop Floor Control",
          description: "Real-time tracking of work orders, operations, and material consumption",
          icon: "Factory",
        },
        {
          title: "Quality Management",
          description: "In-process and final inspections with statistical quality control",
          icon: "Shield",
        },
        {
          title: "Maintenance Management",
          description: "Preventive maintenance schedules and breakdown tracking",
          icon: "Wrench",
        },
      ],
    },
    products: [
      {
        title: "Manufacturing OS",
        description: "Complete manufacturing execution system",
        href: "/products/manufacturing",
      },
    ],
    segments: {
      title: "Manufacturing Segments",
      items: [
        "Machine & Equipment Manufacturers",
        "Foundry & Casting",
        "Metal Fabrication",
        "Dies & Tools",
        "Auto Components",
        "Engineering Goods",
      ],
    },
    caseStudy: {
      company: "XYZ Engineering",
      result: "30% reduction in production time, 50% improvement in on-time delivery",
      quote: "The shop floor visibility alone paid for the system in 6 months.",
    },
  },

  textiles: {
    slug: "textiles",
    title: "Textile Industry Solutions",
    subtitle: "Fiber to yarn - complete process control",
    description: "Specialized ERP for spinning mills handling cotton, synthetic, and filament yarn production.",
    hero: {
      title: "Built for Textile Excellence",
      description: "Industry-specific solution understanding the nuances of textile manufacturing.",
    },
    challenges: {
      title: "Textile Industry Challenges",
      items: [
        "Mixing and blending calculations",
        "Process-wise production tracking",
        "Count-wise inventory management",
        "Waste and recovery tracking",
        "Power cost allocation",
        "Quality parameters monitoring",
      ],
    },
    solutions: {
      title: "Textile Suite Features",
      description: "Every module designed for textile operations",
      features: [
        {
          title: "Mixing & Blending",
          description: "Precise calculations for mixing ratios and blend optimization",
          icon: "Layers",
        },
        {
          title: "Process Monitoring",
          description: "Track production through blow room, carding, combing, to spinning",
          icon: "Activity",
        },
        {
          title: "Count Management",
          description: "Count-wise costing, inventory, and sales tracking",
          icon: "Hash",
        },
        {
          title: "Integrated Operations",
          description: "Support for composite units - spinning, weaving, knitting, processing",
          icon: "Link",
        },
      ],
    },
    products: [
      {
        title: "Textile Suite",
        description: "Comprehensive solution for spinning mills",
        href: "/products/textile",
      },
      {
        title: "Apparel Platform",
        description: "For downstream apparel manufacturing",
        href: "/products/apparel",
      },
    ],
    segments: {
      title: "Textile Segments We Cover",
      items: [
        "Cotton Spinning Mills",
        "Synthetic Yarn Manufacturing",
        "Filament Yarn Production",
        "Composite Textile Units",
        "Knitting Units",
        "Weaving Mills",
        "Textile Processing Houses",
      ],
    },
    caseStudy: {
      company: "DEF Spinning Mills",
      result: "Real-time production tracking reduced waste by 15%",
      quote: "Finally, an ERP that understands textile operations. Worth every rupee.",
    },
  },

  apparel: {
    slug: "apparel",
    title: "Apparel Manufacturing",
    subtitle: "Yarn to garment - complete lifecycle management",
    description: "End-to-end solution for woven, knits, and home textile manufacturers handling the entire apparel production chain.",
    hero: {
      title: "Apparel ERP Built for Fashion Speed",
      description: "Manage styles, colors, sizes with the agility your business demands.",
    },
    challenges: {
      title: "Apparel Industry Challenges",
      items: [
        "Style and size matrix complexity",
        "Order tracking from yarn to shipment",
        "Cutting optimization and wastage",
        "Sub-contracting and job work",
        "Export documentation",
        "Buyer-specific requirements",
      ],
    },
    solutions: {
      title: "Apparel Platform Capabilities",
      description: "Handle the complexity of modern apparel manufacturing",
      features: [
        {
          title: "Order Management",
          description: "Buyer orders with style, color, size matrix and delivery schedules",
          icon: "ShoppingCart",
        },
        {
          title: "Production Control",
          description: "Cutting, stitching, finishing - complete production tracking",
          icon: "Scissors",
        },
        {
          title: "Costing & Pricing",
          description: "Style-wise costing with material, labor, and overhead allocation",
          icon: "Calculator",
        },
        {
          title: "Export Management",
          description: "Shipping documentation, LC tracking, and compliance",
          icon: "Ship",
        },
      ],
    },
    products: [
      {
        title: "Apparel Platform",
        description: "Complete solution for apparel manufacturers",
        href: "/products/apparel",
      },
      {
        title: "Textile Suite",
        description: "For upstream yarn production",
        href: "/products/textile",
      },
    ],
    segments: {
      title: "Apparel Segments",
      items: [
        "Woven Apparel Manufacturers",
        "Knitted Garments",
        "Home Textiles & Made-ups",
        "Technical Textiles",
        "Integrated Textile-to-Apparel Units",
        "Export Houses",
      ],
    },
    caseStudy: {
      company: "Fashion Exports Ltd",
      result: "Order delivery time reduced by 20%, zero documentation errors",
      quote: "The style matrix handling is exactly what we needed. Game changer for us.",
    },
  },
}
