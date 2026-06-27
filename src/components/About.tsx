import { motion } from "motion/react";
import { User, Sparkles, Compass, CheckCircle, GraduationCap, Layout } from "lucide-react";
import { RESUME_DATA } from "../types";
import Tilt3D from "./Tilt3D";

export default function About() {
  const pillars = [
    {
      icon: <Layout className="w-5 h-5 text-gold-500" />,
      title: "Clean Grid Layouts",
      desc: "Pixel-perfect positioning with responsive flexbox and grid structures. No overlap, pure alignments."
    },
    {
      icon: <Compass className="w-5 h-5 text-gold-500" />,
      title: "Conversion First",
      desc: "Creating deliberate user pathways, focal-point CTA placements, and frictionless Shopify checkouts."
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-gold-500" />,
      title: "Responsive Craft",
      desc: "Designing smoothly for ultra-wide monitors down to foldables, using relative scaling and fluid sizing."
    }
  ];

  const codeSnippet = `const webDesigner = {
  name: "Anmol Patial",
  specialties: ["Shopify Storefronts", "Webflow CMS", "Sales Funnels"],
  standards: {
    mobileFirst: true,
    pixelPerfect: true,
    pageLoadLimitMs: 1500,
    cleanThemeCode: true
  },
  platforms: ["PageFly", "ClickFunnels", "Kajabi", "Wix"],
  passion: "Translating client dreams into live web launch!"
};`;

  return (
    <section id="about" className="py-24 bg-dark-obsidian relative overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.01),transparent_50%)]" />

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">01 — Digital Persona</p>
          <h2 className="text-4xl md:text-5xl font-serif italic text-white tracking-tight leading-tight">
            Blending Engineering Logic <br /> with Creative Design
          </h2>
          <div className="h-[1px] w-24 bg-white/10" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Detailed Summary & Code Sandbox */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-serif italic text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-500 animate-pulse" />
                Who is Anmol Patial?
              </h3>
              <p className="text-white/70 font-sans font-light leading-relaxed">
                {RESUME_DATA.summary}
              </p>
              <p className="text-white/40 font-sans font-light leading-relaxed text-sm">
                With a strong technical foundation built during my Bachelor of Computer Applications (BCA) studies, I bridge the gap between back-end capabilities and spectacular front-end interfaces. I enjoy customizing code beyond platform limits to achieve the exact look and feel my clients deserve.
              </p>
            </div>

            {/* Design Pillars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="p-6 border border-white/5 bg-dark-surface/20 transition-all duration-300 artistic-hover-lift"
                >
                  <div className="mb-4">{pillar.icon}</div>
                  <h4 className="text-xs uppercase tracking-widest text-white font-medium mb-2">{pillar.title}</h4>
                  <p className="text-xs text-white/50 font-light leading-relaxed">{pillar.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Code Sandbox Showcase & Education Summary */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Elegant Code Mockup Card */}
            <Tilt3D className="w-full">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="border border-white/10 bg-dark-surface/40 overflow-hidden shadow-2xl h-full"
              >
                <div className="px-4 py-3 bg-dark-obsidian border-b border-white/10 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">designer-config.ts</span>
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  </div>
                </div>
                <div className="p-4 font-mono text-[11px] text-white/70 leading-relaxed overflow-x-auto bg-dark-obsidian/30">
                  <pre className="whitespace-pre-wrap selection:bg-gold-500/20">
                    <code>{codeSnippet}</code>
                  </pre>
                </div>
              </motion.div>
            </Tilt3D>

            {/* Education timeline mini-panel */}
            <div className="p-6 border border-white/10 bg-dark-surface/20 space-y-4">
              <h4 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-gold-500" />
                Academic Background
              </h4>

              <div className="space-y-4">
                {RESUME_DATA.education.map((edu, idx) => (
                  <div key={idx} className="relative pl-4 border-l border-white/10 space-y-1">
                    <div className="absolute left-[-3.5px] top-[7px] w-1.5 h-1.5 rounded-full bg-gold-500" />
                    <div className="flex justify-between items-baseline">
                      <h5 className="text-xs font-medium text-white uppercase tracking-wider">{edu.degree}</h5>
                      <span className="text-[10px] font-mono text-white/30">{edu.period}</span>
                    </div>
                    <p className="text-xs text-white/50 font-light leading-relaxed">{edu.school}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
