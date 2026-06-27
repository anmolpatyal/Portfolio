import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FileText, ChevronRight, Settings, CheckCircle2, Sparkles, AlertCircle, RefreshCw, Send } from "lucide-react";
import Tilt3D from "./Tilt3D";

export default function BriefProposal() {
  const [businessName, setBusinessName] = useState<string>("");
  const [niche, setNiche] = useState<"ecommerce" | "coaching" | "corporate" | "saas">("ecommerce");
  const [platform, setPlatform] = useState<"shopify" | "webflow" | "clickfunnels" | "kajabi" | "wix">("shopify");
  const [tier, setTier] = useState<"starter" | "growth" | "enterprise">("growth");
  const [hasGenerated, setHasGenerated] = useState<boolean>(false);
  const [isSubmittingBrief, setIsSubmittingBrief] = useState<boolean>(false);
  const [briefSubmitted, setBriefSubmitted] = useState<boolean>(false);

  const scopeConfig = {
    ecommerce: {
      title: "E-Commerce Launch Blueprint",
      focus: "Conversion Rate Optimization, PageFly Product Layouts, Upsell Integrations",
      scopes: [
        "Setup of custom PageFly landing pages and tailored collection templates.",
        "Custom liquid script injections to alter checkout styling and reviews widgets.",
        "Cart upsell drawer integration and mobile speed acceleration to < 1.8s."
      ],
      timeframe: "2 - 3 Weeks"
    },
    coaching: {
      title: "Coaching Membership Funnel Plan",
      focus: "Lead Magnet Capture, Kajabi Member Portal, Zapier Integrations",
      scopes: [
        "ClickFunnels landing page structure, video sales letter setup, and order bump forms.",
        "Custom branding inside the Kajabi membership dashboard and video player templates.",
        "Automated onboarding email sequence drips and payment sync via secure webhooks."
      ],
      timeframe: "2 Weeks"
    },
    corporate: {
      title: "Premium Webflow CMS Layout Design",
      focus: "Corporate Website, Custom Scroll interactions, Case Studies CMS",
      scopes: [
        "Architecting robust CMS structures for blog, services, and dynamic case studies.",
        "Configuring complex scroll-driven visual triggers and hover layouts using Webflow interactions.",
        "Fully localized SEO search settings, contact widgets, and interactive Google Map embed."
      ],
      timeframe: "3 Weeks"
    },
    saas: {
      title: "Bespoke SaaS Landing Blueprint",
      focus: "Feature Matrix tables, Pricing Tiers, Lead Capture Pipelines",
      scopes: [
        "Interactive pricing plan selectors and comparison feature lists.",
        "Secure Stripe payment integrations and calendar bookings (Calendly) embedded smoothly.",
        "Responsiveness check across extreme viewport displays (4K monitors, foldables)."
      ],
      timeframe: "2 Weeks"
    }
  };

  const selectedConfig = scopeConfig[niche];

  const handleGenerate = (e: FormEvent) => {
    e.preventDefault();
    setHasGenerated(true);
  };

  const handleSubmitBrief = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmittingBrief(true);
    setTimeout(() => {
      setIsSubmittingBrief(false);
      setBriefSubmitted(true);
    }, 1500);
  };

  const handleReset = () => {
    setHasGenerated(false);
    setBriefSubmitted(false);
    setBusinessName("");
  };

  return (
    <section id="proposal" className="py-24 bg-dark-obsidian relative overflow-hidden border-t border-white/10">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">06 — Proposal Builder</p>
          <h2 className="text-4xl md:text-5xl font-serif italic text-white tracking-tight leading-tight">
            Instant Proposal Planner
          </h2>
          <p className="text-sm text-white/50 font-sans font-light max-w-xl">
            Input your parameters below to generate a tailored, custom website design proposal detailing scope, focus, and timeline estimates.
          </p>
          <div className="h-[1px] w-24 bg-white/10" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Block: Brief Input Form */}
          <div className="lg:col-span-5">
            <div className="p-6 border border-white/10 bg-dark-surface/15 h-full flex flex-col justify-between">
              
              <form onSubmit={handleGenerate} className="space-y-6">
                <h3 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] border-b border-white/10 pb-2">
                  Plan Your Specs
                </h3>

                {/* Brand Name */}
                <div className="space-y-2">
                  <label className="block text-[9px] font-mono text-white/30 uppercase tracking-widest">Business / Brand Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Wear, Sarah Coaching"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full px-4 py-3 bg-dark-obsidian border border-white/10 text-xs text-white placeholder-white/20 focus:outline-none focus:border-gold-500 transition-all font-mono"
                  />
                </div>                {/* Industry/Niche */}
                <div className="space-y-2">
                  <label className="block text-[9px] font-mono text-white/30 uppercase tracking-widest">Project Category</label>
                  <select
                    value={niche}
                    onChange={(e) => setNiche(e.target.value as any)}
                    className="w-full px-4 py-3 bg-dark-obsidian border border-white/10 text-xs text-white focus:outline-none focus:border-gold-500 transition-all font-sans cursor-pointer"
                  >
                    <option value="ecommerce">E-Commerce Storefront</option>
                    <option value="coaching">Coaching Funnel & LMS</option>
                    <option value="corporate">Corporate CMS Website</option>
                    <option value="saas">SaaS Product Landing</option>
                  </select>
                </div>

                {/* Preferred Platform */}
                <div className="space-y-2">
                  <label className="block text-[9px] font-mono text-white/30 uppercase tracking-widest">Preferred Engine</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["shopify", "webflow", "clickfunnels"].map((plat) => (
                      <button
                        key={plat}
                        type="button"
                        onClick={() => setPlatform(plat as any)}
                        className={`py-2 border text-[10px] font-mono capitalize transition-all cursor-pointer ${
                          platform === plat 
                            ? "bg-white/5 border-gold-400 text-gold-400" 
                            : "bg-dark-obsidian border-white/5 text-white/40 hover:text-white"
                        }`}
                      >
                        {plat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Project Tier/Budget */}
                <div className="space-y-2">
                  <label className="block text-[9px] font-mono text-white/30 uppercase tracking-widest">Scale Tier</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setTier("starter")}
                      className={`p-2.5 border text-left transition-all cursor-pointer ${
                        tier === "starter" 
                          ? "bg-white/5 border-gold-400 text-gold-400" 
                          : "bg-dark-obsidian border-white/5 text-white/40 hover:text-white"
                      }`}
                    >
                      <div className="text-[10px] font-bold">Starter</div>
                      <div className="text-[8px] text-white/30 font-mono mt-0.5">Quick Launch</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTier("growth")}
                      className={`p-2.5 border text-left transition-all cursor-pointer ${
                        tier === "growth" 
                          ? "bg-white/5 border-gold-400 text-gold-400" 
                          : "bg-dark-obsidian border-white/5 text-white/40 hover:text-white"
                      }`}
                    >
                      <div className="text-[10px] font-bold">Growth</div>
                      <div className="text-[8px] text-white/30 font-mono mt-0.5">Conversion Focused</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTier("enterprise")}
                      className={`p-2.5 border text-left transition-all cursor-pointer ${
                        tier === "enterprise" 
                          ? "bg-white/5 border-gold-400 text-gold-400" 
                          : "bg-dark-obsidian border-white/5 text-white/40 hover:text-white"
                      }`}
                    >
                      <div className="text-[10px] font-bold">Enterprise</div>
                      <div className="text-[8px] text-white/30 font-mono mt-0.5">Multi-Stack System</div>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-500 hover:bg-gold-600 text-dark-obsidian font-mono uppercase tracking-[0.15em] font-medium text-[10px] py-3.5 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Generate Custom Proposal
                </button>
              </form>

              {hasGenerated && (
                <button
                  onClick={handleReset}
                  className="mt-4 text-[10px] font-mono uppercase tracking-widest text-white/40 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  Reset brief fields
                </button>
              )}

            </div>
          </div>          {/* Right Block: Dynamic Proposal output Document */}
          <div className="lg:col-span-7">
            <Tilt3D className="h-full">
              <div className="border border-white/10 bg-dark-obsidian shadow-2xl h-full flex flex-col justify-between">
                
                {/* Document styling envelope */}
                <div className="p-6 md:p-8 space-y-6 flex-grow">
                  
                  <AnimatePresence mode="wait">
                    {!hasGenerated ? (
                      <motion.div
                        key="placeholder"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-full flex flex-col justify-center items-center text-center p-8 space-y-4 min-h-[300px]"
                      >
                        <div className="w-12 h-12 border border-white/10 flex items-center justify-center text-white/40 animate-pulse bg-dark-surface">
                          <FileText className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-white">Proposal Pending</h4>
                          <p className="text-xs text-white/40 max-w-xs font-sans font-light">
                            Select your industry niche, platforms, and estimated budget on the left to review a complete digital proposal draft instantly.
                          </p>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="proposal-doc"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-6"
                      >
                        {/* Brand Header */}
                        <div className="flex justify-between items-start border-b border-white/10 pb-4">
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono tracking-widest text-gold-400">DRAFT PROPOSAL</span>
                            <h4 className="text-xl font-serif italic text-white">
                              {businessName ? businessName.toUpperCase() : "YOUR BRAND"}.CO
                            </h4>
                          </div>
                          <div className="text-right text-[9px] font-mono text-white/30 space-y-0.5">
                            <div>Designer: Anmol Patial</div>
                            <div>Valid: 30 Days</div>
                          </div>
                        </div>

                        {/* Strategic focus */}
                        <div className="space-y-2">
                          <div className="text-[9px] font-mono uppercase tracking-widest text-white/40">Suggested Focus Theme:</div>
                          <h4 className="text-base font-serif italic text-white flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-gold-500" />
                            {selectedConfig.title}
                          </h4>
                          <p className="text-xs text-white/60 font-sans font-light">
                            <b>Primary KPIs:</b> {selectedConfig.focus}
                          </p>
                        </div>

                        {/* Scope Deliverables Bullet List */}
                        <div className="space-y-3">
                          <div className="text-[9px] font-mono uppercase tracking-widest text-white/40">Core Scope of Works:</div>
                          <ul className="space-y-2.5 pl-1">
                            {selectedConfig.scopes.map((scope, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs text-white/60 font-sans font-light leading-relaxed">
                                <ChevronRight className="w-3.5 h-3.5 text-gold-500 mt-0.5 flex-shrink-0" />
                                <span>{scope}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Estimate Metadata */}
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs">
                          <div>
                            <span className="text-[9px] font-mono text-white/40 uppercase block mb-0.5">Estimated Duration:</span>
                            <span className="font-semibold text-white font-mono">{selectedConfig.timeframe}</span>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-white/40 uppercase block mb-0.5">Selected Platform:</span>
                            <span className="font-semibold text-gold-400 font-mono capitalize">{platform} Engine</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

                {/* Document actions footer */}
                {hasGenerated && (
                  <div className="p-4 bg-dark-surface/50 border-t border-white/10">
                    <AnimatePresence mode="wait">
                      {briefSubmitted ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="p-3 border border-gold-500/20 bg-gold-500/5 text-center text-xs text-gold-400 font-semibold flex items-center justify-center gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Brief Proposal Submitted! I'll connect on linkedin / email.</span>
                        </motion.div>
                      ) : (
                        <motion.form 
                          onSubmit={handleSubmitBrief}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex flex-col sm:flex-row gap-3"
                        >
                          <input
                            type="email"
                            required
                            placeholder="Enter your email to save..."
                            className="px-3.5 py-2 bg-dark-obsidian border border-white/10 text-xs text-white placeholder-white/20 focus:outline-none focus:border-gold-500 flex-grow font-mono"
                          />
                          <button
                            type="submit"
                            disabled={isSubmittingBrief}
                            className="px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-dark-obsidian font-mono uppercase tracking-wider text-[10px] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                          >
                            <Send className="w-3.5 h-3.5" />
                            {isSubmittingBrief ? "Submitting..." : "Send Proposal Brief"}
                          </button>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </div>
                )}

              </div>
            </Tilt3D>
          </div>

        </div>

      </div>
    </section>
  );
}
