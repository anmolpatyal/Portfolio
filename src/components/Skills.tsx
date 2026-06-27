import { useState } from "react";
import { motion } from "motion/react";
import { Sliders, CheckSquare, Layers, HelpCircle } from "lucide-react";
import { RESUME_DATA, SkillItem } from "../types";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Frontend", "Platforms", "Page Builders", "Design & Strategy"];

  const filteredSkills = activeCategory === "All"
    ? RESUME_DATA.skills
    : RESUME_DATA.skills.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 bg-dark-obsidian relative overflow-hidden border-t border-white/10">
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">04 — Capability Deck</p>
          <h2 className="text-4xl md:text-5xl font-serif italic text-white tracking-tight leading-tight">
            Tech Stacks & Builders
          </h2>
          <p className="text-sm text-white/50 font-sans font-light max-w-xl">
            My practical proficiency levels across core frontend languages, digital content platforms, and e-commerce page builders.
          </p>
          <div className="h-[1px] w-24 bg-white/10" />
        </div>

        {/* Category Selector Pills */}
        <div className="flex flex-wrap justify-start gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-widest border transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? "bg-white/5 border-gold-400 text-gold-400"
                  : "bg-dark-surface border-white/5 text-white/40 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Gauges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 max-w-5xl">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.4) }}
              className="space-y-3 group"
            >
              
              {/* Skill Labels */}
              <div className="flex justify-between items-baseline text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-sm uppercase tracking-wider text-white font-medium group-hover:text-gold-400 transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest border border-white/10 bg-dark-surface px-1.5 py-0.5">
                    {skill.years}
                  </span>
                </div>
                <span className="font-mono text-white/40">{skill.level}%</span>
              </div>

              {/* Progress Slider Track */}
              <div className="h-[1px] w-full bg-white/10 overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gold-500 transition-all duration-300"
                />
              </div>

            </motion.div>
          ))}
        </div>

        {/* Supplemental info note card */}
        <div className="max-w-xl mt-16 p-6 border border-white/10 bg-white/[0.01] space-y-2">
          <h4 className="text-[10px] font-mono text-gold-500 uppercase tracking-widest flex items-center gap-2">
            <CheckSquare className="w-3.5 h-3.5" />
            End-To-End Deliveries
          </h4>
          <p className="text-xs text-white/50 font-sans font-light leading-relaxed">
            I don&apos;t just design layout wireframes — my Bachelor of Computer Applications (BCA) degree equips me to write clean custom styling, configure complex Zapier hooks, map server domains, and manage Webflow/Shopify CMS datasets with precision.
          </p>
        </div>

      </div>
    </section>
  );
}
