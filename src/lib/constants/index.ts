import { Variants } from "framer-motion";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL 

export const DEFAULT_GET_API_HEADER = () => {
  return {
    "Content-Type": "application/json",
  };
};
export const DEFAULT_POST_API_HEADER = () => {
  return {
    
    "Content-Type": "application/json",
  };
};

export const DEFAULT_FORM_DATA_HEADER = () => {
  return {
    "Content-Type": "application/json",
  };
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  },
};

export const basePricing: BaseProject[] = [
  {
    projectType: "Landing Pages",
    priceRange: { inr: "₹25K – ₹50K", usd: "$800 – $1,800" },
    details: "Single page, conversion-focused layout, contact form, basic SEO"
  },
  {
    projectType: "Corporate Websites",
    priceRange: { inr: "₹50K – ₹1.2L", usd: "$1,800 – $4,000" },
    details: "Multi-page website, CMS, blog, on-page SEO, lead capture forms"
  },
  {
    projectType: "E-Commerce (Basic)",
    priceRange: { inr: "₹1L – ₹2L", usd: "$3,500 – $7,000" },
    details: "Product catalogue, cart, checkout, payment gateway, order management"
  },
  {
    projectType: "E-Commerce (Advanced)",
    priceRange: { inr: "From ₹2.5L", usd: "From $9,000" },
    details: "Multi-vendor, inventory management, custom dashboards, vendor payouts"
  },
  {
    projectType: "CRM & ERP Systems",
    priceRange: { inr: "From ₹4L", usd: "From $12,000" },
    details: "Custom business solutions, workflow automation, role-based access, reporting"
  },
  {
    projectType: "Custom SaaS MVPs",
    priceRange: { inr: "From ₹6L", usd: "From $18,000" },
    details: "Multi-tenant architecture, authentication, subscription billing, admin console"
  },
  {
    projectType: "Web Apps (Custom Software)",
    priceRange: { inr: "From ₹4L", usd: "From $12,000" },
    details: "Bespoke software built around business workflows, integrations and automation"
  }
];

// Add-ons
export const addOns: AddOnService[] = [
  {
    service: "Branding",
    pricing: { inr: "₹20K – ₹50K", usd: "$600 – $1,500" },
    details: "Logo, colour palette, typography, basic brand guidelines"
  },
  {
    service: "Advanced SEO & Content Strategy",
    pricing: { inr: "₹20K – ₹40K", usd: "$600 – $1,200" },
    details: "SEO audit, keyword research, content strategy, blog setup"
  },
  {
    service: "Marketing & Lead Generation",
    pricing: { inr: "₹30K – ₹60K", usd: "$1,000 – $2,000" },
    details: "Lead funnels, CRM integration, email automation and lead workflows"
  },
  {
    service: "Analytics & Dashboards",
    pricing: { inr: "₹30K – ₹75K", usd: "$1,000 – $2,500" },
    details: "Event tracking, conversion analytics, custom reporting dashboards"
  },
  {
    service: "AI & Automation Features",
    pricing: { inr: "From ₹75K", usd: "From $2,500" },
    details: "AI chatbots, lead scoring, document processing, predictive analytics"
  },
  {
    service: "Cloud Scaling & DB Optimization",
    pricing: { inr: "₹40K – ₹1L", usd: "$1,200 – $3,500" },
    details: "Query optimization, caching, infrastructure scaling and performance improvements"
  },
  {
    service: "DevOps & CI/CD Pipelines",
    pricing: { inr: "₹30K – ₹75K", usd: "$1,000 – $2,500" },
    details: "Automated deployments, infrastructure setup, monitoring and CI/CD pipelines"
  },
  {
    service: "Mobile App (React Native/Flutter)",
    pricing: { inr: "From ₹2L", usd: "From $6,000" },
    details: "iOS and Android companion application for your web product"
  }
];

// Bundles
export const smartBundles: BundlePackage[] = [
  {
    bundle: "Startup Booster",
    includes: "Business Website + Branding + SEO & Content Strategy",
    discountedPrice: { inr: "From ₹78K (Save ₹12K)", usd: "From $2,600 (Save $400)" }
  },
  {
    bundle: "E-Com Pro",
    includes: "E-Commerce Store + Analytics & Dashboards + Lead Generation",
    discountedPrice: { inr: "From ₹1.4L (Save ₹20K)", usd: "From $4,800 (Save $700)" }
  },
  {
    bundle: "Business Ops Suite",
    includes: "Custom Web App + Marketing Automation + AI Features",
    discountedPrice: { inr: "From ₹4.5L (Save ₹55K)", usd: "From $14,000 (Save $1,500)" }
  },
  {
    bundle: "SaaS Growth Pack",
    includes: "SaaS MVP + DevOps & CI/CD + Performance Optimization",
    discountedPrice: { inr: "From ₹6L (Save ₹70K)", usd: "From $18,000 (Save $2,200)" }
  }
];


export const CONTAINER_ANIMATION:Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};