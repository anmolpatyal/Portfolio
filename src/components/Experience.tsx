import { motion } from "motion/react";
import { Briefcase, MapPin, Calendar, CheckSquare, Server, MessageSquare } from "lucide-react";
import { RESUME_DATA } from "../types";

export default function Experience() {
  const steps = [
    {
      number: "01",
      title: "Intake & Strategy",
      desc: "Gathering company goals, target audience, preferred branding guidelines, and benchmark competitor websites."
    },
    {
      number: "02",
      title: "Wireframing & Prototyping",
      desc: "Architecting interactive structures to confirm conversion layout flows and optimal content prioritization before final visual skinning."
    },
    {
      number: "03",
      title: "Custom Visual Production",
      desc: "Fusing typography pairings and custom graphics. Injected custom Shopify/Webflow configurations to surpass rigid template constraints."
    },
    {
      number: "04",
      title: "Pixel-Perfect Live Launch",
      desc: "Domain mapping, page load optimization, thorough responsiveness validation across all main viewports, and live site deployment."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-dark-obsidian relative overflow-hidden border-t border-white/10">
      {/* Decorative vertical divider background blur */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">02 — Professional Narrative</p>
          <h2 className="text-4xl md:text-5xl font-serif italic text-white tracking-tight leading-tight">
            Where I Built Value
          </h2>
          <div className="h-[1px] w-24 bg-white/10" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: The Professional Role */}
          <div className="lg:col-span-7 space-y-8">
            <div className="p-6 md:p-8 border border-white/10 bg-dark-surface/20 relative">
              
              {/* Pulsing indicator of current employment */}
              <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1 border border-white/10 text-[9px] font-mono text-gold-500 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
                <span>ACTIVE ROLE</span>
              </div>

              {/* Company Info */}
              <div className="space-y-4 mb-6">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-white/40 tracking-[0.2em] uppercase">Kaswebtech Solutions Pvt. Ltd.</span>
                  <h3 className="text-2xl font-serif italic text-white">
                    Web Designer
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-[10px] font-mono text-white/40 uppercase tracking-wider">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gold-500" />
                    08/2024 – Present
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gold-500" />
                    Mohali, Punjab, India
                  </span>
                </div>
              </div>

              {/* Achievements bullets */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] border-b border-white/10 pb-2">
                  Key Accomplishments
                </h4>
                <ul className="space-y-4">
                  {RESUME_DATA.experiences[0].bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs text-white/70 font-sans font-light leading-relaxed">
                      <CheckSquare className="w-4 h-4 text-gold-500 mt-1 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies Applied */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <h4 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] mb-3">
                  Technologies Deployed In Role
                </h4>
                <div className="flex flex-wrap gap-2">
                  {RESUME_DATA.experiences[0].skillsLearned.map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 border border-white/10 bg-dark-obsidian text-[10px] font-mono text-white/60 uppercase tracking-wider"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right Side: How I Collaborate (The Process Workflow) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-serif italic text-white flex items-center gap-2">
                <Server className="w-5 h-5 text-gold-500" />
                Collaborative Process
              </h3>
              <p className="text-xs text-white/40 leading-relaxed font-sans font-light">
                How I take your custom layout from an initial draft wireframe to a highly responsive live page.
              </p>
            </div>

            {/* Steps Container */}
            <div className="space-y-4">
              {steps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex gap-4 p-5 border border-white/5 bg-dark-surface/10 hover:bg-dark-surface/30 transition-all duration-300"
                >
                  <div className="text-2xl font-serif italic text-gold-500/60 select-none">
                    {step.number}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs uppercase tracking-wider text-white font-medium">
                      {step.title}
                    </h4>
                    <p className="text-xs text-white/50 font-sans font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Testimonial Quote */}
            <div className="p-5 border border-white/10 bg-white/[0.01] text-center space-y-2">
              <p className="text-xs text-white/70 italic font-sans font-light leading-relaxed">
                &ldquo;Anmol takes feedback seamlessly and turns designs around fast. His custom PageFly mockups and code integrations really elevated our Shopify storefront layout!&rdquo;
              </p>
              <div className="text-[9px] font-mono text-gold-500 uppercase tracking-widest">— Mohali Agency Client</div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
