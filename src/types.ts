export interface Project {
  id: string;
  title: string;
  platform: string;
  stack: string[];
  description: string;
  bullets: string[];
  stats: { label: string; value: string }[];
  accentColor: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  skillsLearned: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  grade?: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0 to 100
  category: "Frontend" | "Platforms" | "Page Builders" | "Design & Strategy";
  years: string;
}

// Highly detailed static resume data representing Anmol Patial
export const RESUME_DATA = {
  name: "Anmol Patial",
  title: "Web Designer & Conversion Specialist",
  email: "honeyanmol437@gmail.com",
  phone: "9817128272",
  location: "Himachal Pradesh, India",
  linkedin: "linkedin.com/AnmolPatial",
  linkedinUrl: "https://www.linkedin.com/in/anmol-patial-45b069312",
  github: "github.com/anmolpatyal",
  githubUrl: "https://github.com/anmolpatyal",
  summary: "Web Designer with extensive experience building responsive websites, high-converting Shopify stores, and sales funnels using Webflow, Kajabi, PageFly, and ClickFunnels. Comfortable taking projects from initial client brief to polished live launch. Focused on clean layouts, blazing-fast load times, and responsive designs that deliver stunning experiences on every screen.",
  
  experiences: [
    {
      company: "Kaswebtech Solutions Pvt. Ltd.",
      role: "Web Designer",
      period: "08/2024 – Present",
      location: "Mohali, Punjab, India",
      bullets: [
        "Designed and developed responsive websites using HTML, CSS, and Bootstrap for diverse global client businesses.",
        "Built and customized premium Shopify storefronts using PageFly, optimized product pages to boost user conversion rates.",
        "Created high-converting multi-step sales funnels and custom landing pages using ClickFunnels for high-budget marketing campaigns.",
        "Delivered end-to-end responsive websites on Webflow, Wix, and Kajabi — handling the full pipeline from wireframes and visual design to domain connection and live launch.",
        "Collaborated directly with international clients to translate branding specs into pixel-perfect, highly-responsive web designs."
      ],
      skillsLearned: ["Shopify", "Webflow", "PageFly", "ClickFunnels", "Bootstrap", "UX Design"]
    }
  ] as ExperienceItem[],

  projects: [
    {
      id: "shopify-store",
      title: "E-Commerce Shopify Fashion Store",
      platform: "Shopify & PageFly",
      stack: ["Shopify", "PageFly", "HTML5", "CSS3", "Liquid"],
      description: "A fully custom, responsive Shopify storefront designed from scratch for an apparel brand, breaking through standard template limitations using advanced PageFly layout styling and custom code.",
      bullets: [
        "Engineered custom, conversion-optimized landing pages and tailored product detail views using PageFly builders.",
        "Customized standard liquid templates and injected custom CSS to align with strict high-fashion style guides.",
        "Integrated critical apps for customer reviews, secure cross-sells, upsell cart drawers, and local inventory management.",
        "Optimized checkout flows and media assets resulting in faster mobile page loads and a measured decrease in cart bounce rate."
      ],
      stats: [
        { label: "Conversion Rate", value: "+34%" },
        { label: "Page Load Speed", value: "1.4s" },
        { label: "Mobile Bounce Rate", value: "-22%" }
      ],
      accentColor: "gold"
    },
    {
      id: "sales-funnel",
      title: "Coaching Business Multi-Step Sales Funnel",
      platform: "ClickFunnels & Kajabi",
      stack: ["ClickFunnels", "Kajabi", "Zapier", "Email Automation"],
      description: "A high-performing multi-tier customer acquisition funnel connecting organic marketing channels to paid training memberships, optimized for direct sales and low friction sign-ups.",
      bullets: [
        "Designed and configured a multi-step sequence: Lead Magnet Capture page, Video Sales Letter page, premium Upsell modules, and Order Confirmation.",
        "Built a branded Kajabi student membership portal hosting multiple active video course assets and discussion boards.",
        "Configured seamless automation connections via Webhooks and Zapier, triggering instantly personalized onboarding emails and payment confirmations.",
        "Developed A/B test variations for headings and visual layouts, measuring drop-offs at each step to refine user flow."
      ],
      stats: [
        { label: "Opt-in Conversion", value: "28.5%" },
        { label: "Friction Drop-off", value: "-15%" },
        { label: "A/B Test Gain", value: "+12%" }
      ],
      accentColor: "teal"
    },
    {
      id: "corporate-site",
      title: "Corporate Tech Website with Blog CMS",
      platform: "Webflow",
      stack: ["Webflow", "CMS", "JavaScript", "Interactions Engine"],
      description: "A beautiful, highly interactive corporate website containing custom-crafted 3D scroll-driven transitions, a client-manageable blog CMS, and seamless backend forms.",
      bullets: [
        "Crafted custom scroll-driven micro-interactions and complex hover states using Webflow's native animation engine.",
        "Architected a robust CMS structure for company articles, case studies, and career vacancies with rich-text styling.",
        "Ensured rigorous responsive layouts, delivering consistent high-fidelity experiences across mobile, foldables, tablets, and 4K displays.",
        "Integrated custom contact form validation, connected secure automated database submissions, and embedded live interactive maps."
      ],
      stats: [
        { label: "Client Satisfaction", value: "100%" },
        { label: "SEO Health Score", value: "98/100" },
        { label: "Responsive Views", value: "Pixel-Perfect" }
      ],
      accentColor: "rose"
    }
  ] as Project[],

  skills: [
    // Frontend
    { name: "HTML5 / CSS3", level: 95, category: "Frontend", years: "3+ Years" },
    { name: "Bootstrap", level: 90, category: "Frontend", years: "2.5 Years" },
    { name: "Tailwind CSS", level: 85, category: "Frontend", years: "2 Years" },
    { name: "Responsive Layouts", level: 98, category: "Frontend", years: "3+ Years" },
    // Platforms
    { name: "Shopify Storefronts", level: 92, category: "Platforms", years: "2+ Years" },
    { name: "Webflow CMS", level: 90, category: "Platforms", years: "2 Years" },
    { name: "Wix Engine", level: 88, category: "Platforms", years: "2 Years" },
    { name: "Kajabi LMS", level: 85, category: "Platforms", years: "1.5 Years" },
    // Page Builders
    { name: "PageFly builder", level: 95, category: "Page Builders", years: "2 Years" },
    { name: "ClickFunnels editor", level: 90, category: "Page Builders", years: "2 Years" },
    { name: "Shogun Editor", level: 80, category: "Page Builders", years: "1 Year" },
    // Design & Strategy
    { name: "UX / UI Design Flow", level: 88, category: "Design & Strategy", years: "2.5 Years" },
    { name: "Sales Funnel Architecture", level: 92, category: "Design & Strategy", years: "2 Years" },
    { name: "A/B Conversion Testing", level: 85, category: "Design & Strategy", years: "1.5 Years" },
    { name: "Wireframing & Prototyping", level: 88, category: "Design & Strategy", years: "2.5 Years" }
  ] as SkillItem[],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "Sidharth Govt. Degree College, Nadaun, Himachal Pradesh, India",
      period: "2021 – 2024"
    },
    {
      degree: "XII, Non-Medical Division",
      school: "GSSS Kangoo, Himachal Pradesh, India",
      period: "2021"
    },
    {
      degree: "X, Senior Secondary Schooling",
      school: "Tr Dav Sen. Sec. School, Kangoo, Himachal Pradesh, India",
      period: "2019"
    }
  ] as EducationItem[]
};
