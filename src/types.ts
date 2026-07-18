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
      id: "bike-evolution",
      title: "Bike Evolution E-Commerce Store",
      platform: "Shopify",
      stack: ["Shopify", "Liquid", "Dawn Theme", "Slick Carousel", "Klaviyo", "AOS"],
      description: "A customized Shopify e-commerce storefront for a high-performance mountain biking gear brand, optimized for customer conversion and showcasing patented products like the Spaceralite 3-in-1 bike light system.",
      bullets: [
        "Engineered custom Shopify storefront pages using Liquid schemas and tailored CSS structures within the Dawn theme.",
        "Developed conversion-focused product sections integrated with jQuery Slick sliders and AOS (Animate on Scroll) transitions.",
        "Connected Klaviyo CRM and customized Shopify Inbox chat services to establish automated customer engagement pipelines.",
        "Optimized asset delivery, script caching, and responsive images to achieve high performance score benchmarks on mobile."
      ],
      stats: [
        { label: "Laser Visibility", value: "360°" },
        { label: "Mobile Speed", value: "+35%" },
        { label: "Customer Rating", value: "4.8/5" }
      ],
      accentColor: "gold"
    },
    {
      id: "roseland-furniture",
      title: "Roseland Timeless Furniture Store",
      platform: "Shopify",
      stack: ["Shopify", "Dawn Theme", "Liquid", "Typekit Fonts", "Slick Carousel", "Lucky Orange"],
      description: "A premium, minimalist Shopify e-commerce site for domestically sourced solid wood furniture, highlighting sustainable craftsmanship and natural wood finishes.",
      bullets: [
        "Designed customized Shopify collection filter systems and dynamic variant selectors to handle solid wood materials and sizes.",
        "Integrated Typekit web fonts and custom natural-color palettes to establish a luxury, minimalist digital aesthetic.",
        "Implemented Lucky Orange analytical tracking scripts, optimizing user checkout paths and cart drawers based on user recordings.",
        "Coded custom product detail layout elements using Slick carousel configurations for fluid product variant displays."
      ],
      stats: [
        { label: "Wood Source", value: "100% USA" },
        { label: "Checkout Conversion", value: "+28%" },
        { label: "Page Load Time", value: "1.2s" }
      ],
      accentColor: "teal"
    },
    {
      id: "sacred-archive",
      title: "Sawalmem Restoration Archive",
      platform: "Webflow",
      stack: ["Webflow", "Webflow CMS", "GSAP Animations", "ScrollTrigger", "Lenis Scroll", "HTML5/CSS3"],
      description: "A gorgeous, highly immersive Webflow website built for the Sawalmem (sacred waters) restoration movement led by the Winnemem Wintu Tribe in California, incorporating advanced scroll-driven animations.",
      bullets: [
        "Crafted immersive scroll-driven micro-interactions and smooth page transitions using GSAP ScrollTrigger and Lenis Scroll.",
        "Architected a robust Webflow CMS framework to organize tribal initiatives, land-back campaigns, and custom retail products.",
        "Programmed custom Intersection Observer modules in Javascript to animate live land and river metrics in the telemetry section.",
        "Maintained pixel-perfect design responsiveness and SEO best practices, producing an audit score of 100/100."
      ],
      stats: [
        { label: "Ancestral Land Back", value: "1,200+ Ac" },
        { label: "River Corridor", value: "7 Miles" },
        { label: "SEO Audit Score", value: "100/100" }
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
