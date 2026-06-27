import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Sparkles, TrendingUp, HelpCircle, Layers, ArrowRight, ShieldCheck, Laptop, ShoppingBag } from "lucide-react";
import Tilt3D from "./Tilt3D";

interface FunnelBlock {
  id: string;
  type: "traffic" | "landing" | "offer" | "retainer";
  name: string;
  provider: string;
  iconText: string;
  metricBoost: string;
  advice: string;
  techRec: string;
}

export default function FunnelSandbox() {
  // Available blocks to choose from in each phase
  const trafficBlocks: FunnelBlock[] = [
    { id: "t1", type: "traffic", name: "Meta & Instagram Ads", provider: "Paid Acquisition", iconText: "📣", metricBoost: "High Traffic Volume", advice: "Requires a highly optimized landing page load speed. Ideal for e-commerce Shopify storefronts.", techRec: "Shopify + PageFly" },
    { id: "t2", type: "traffic", name: "Google SEO & Search", provider: "Organic Inbound", iconText: "🔍", metricBoost: "Highest Buyer Intent", advice: "Requires semantically structured headings, meta descriptions, and speedy Core Web Vitals.", techRec: "Webflow CMS Layout" },
    { id: "t3", type: "traffic", name: "TikTok Video Loops", provider: "Social Viral", iconText: "📱", metricBoost: "Youth Engagement", advice: "User attention is extremely short. Hero layouts must load in under 1 second to capture leads.", techRec: "ClickFunnels Fast Page" }
  ];

  const landingBlocks: FunnelBlock[] = [
    { id: "l1", type: "landing", name: "PageFly Custom Landing", provider: "Shopify Booster", iconText: "🛍️", metricBoost: "+24% Cart Value", advice: "Fully integrated Shopify product page with rich reviews and an upsell cross-cart drawer.", techRec: "Shopify / PageFly Builder" },
    { id: "l2", type: "landing", name: "High-Conv. ClickFunnel", provider: "Sales Funnel", iconText: "🔥", metricBoost: "32% Lead Opt-In", advice: "Multi-step lead magnet capture, video sales letter layout, and instant 1-click checkout order bumps.", techRec: "ClickFunnels Editor" },
    { id: "l3", type: "landing", name: "Webflow Interactive Page", provider: "Bespoke Portfolio", iconText: "✨", metricBoost: "98/100 SEO Score", advice: "Beautiful customized scroll animations and clean structural canvas code for premium corporate brands.", techRec: "Webflow Native CMS" }
  ];

  const offerBlocks: FunnelBlock[] = [
    { id: "o1", type: "offer", name: "Fashion apparel Shopify", provider: "E-Commerce", iconText: "👗", metricBoost: "Shopify Checkout", advice: "Optimized collection loops, dynamic color variants, and localized payment processors.", techRec: "Shopify Core Theme" },
    { id: "o2", type: "offer", name: "Coaching Course Kajabi", provider: "Infoproduct", iconText: "🎓", metricBoost: "Kajabi Portal", advice: "Branded course portals, membership videos, and secure automated delivery of virtual downloads.", techRec: "Kajabi LMS Systems" },
    { id: "o3", type: "offer", name: "SaaS Software Page", provider: "Subscription", iconText: "💻", metricBoost: "Recurring MRR", advice: "Clean pricing tiers, product feature grid layouts, and direct Stripe/PayPal webhook links.", techRec: "Webflow + Zapier Setup" }
  ];

  const retainerBlocks: FunnelBlock[] = [
    { id: "r1", type: "retainer", name: "Automated Onboarding", provider: "Email Sequences", iconText: "📧", metricBoost: "-15% Refund Rates", advice: "Drip content intervals and automatic customer feedback forms, improving recurring user retention.", techRec: "Kajabi / Zapier Mail" },
    { id: "r2", type: "retainer", name: "Post-Purchase Upsells", provider: "Cart Optimization", iconText: "📈", metricBoost: "+18% Extra Revenue", advice: "One-click extra offers, cross-selling accessory grids, and dynamic coupons directly on the receipt page.", techRec: "ClickFunnels / PageFly Hooks" }
  ];

  // Active user selections
  const [selectedTraffic, setSelectedTraffic] = useState<FunnelBlock>(trafficBlocks[0]);
  const [selectedLanding, setSelectedLanding] = useState<FunnelBlock>(landingBlocks[0]);
  const [selectedOffer, setSelectedOffer] = useState<FunnelBlock>(offerBlocks[0]);
  const [selectedRetainer, setSelectedRetainer] = useState<FunnelBlock>(retainerBlocks[0]);

  // Combined score calculator
  const calculateCombinedHealth = () => {
    // Arbitrary logical calculation representing architectural fit
    let score = 80;
    
    // Check for synergistic matches
    if (selectedTraffic.id === "t1" && selectedLanding.id === "l1") score += 10; // Meta ads + Shopify
    if (selectedTraffic.id === "t3" && selectedLanding.id === "l2") score += 10; // TikTok + Clickfunnels
    if (selectedLanding.id === "l2" && selectedOffer.id === "o2") score += 5;   // Clickfunnels + Kajabi Course
    
    return Math.min(score, 100);
  };

  const healthScore = calculateCombinedHealth();

  return (
    <section id="sandbox" className="py-24 bg-dark-obsidian relative overflow-hidden border-t border-gray-900">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-teal-400 tracking-wider uppercase">
            <Zap className="w-3.5 h-3.5 animate-bounce" />
            <span>Interactive Tool</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white">
            Funnel Design Playground
          </h2>
          <p className="text-sm text-gray-400 font-sans font-light max-w-md mx-auto">
            Design your custom sales flow below to review conversions, identify structural drop-offs, and get Anmol's customized implementation recipe.
          </p>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-500 to-gold-500 mx-auto rounded-full" />
        </div>

        {/* The Sandbox Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Block: The Pipeline Configurator (Selection blocks) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Phase 1: Traffic Acquisition */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-widest text-teal-400 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-500/10 text-teal-400 flex items-center justify-center text-[10px] font-bold">1</span>
                Traffic Source
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {trafficBlocks.map((block) => (
                  <button
                    key={block.id}
                    onClick={() => setSelectedTraffic(block)}
                    className={`p-4 rounded-xl border text-left transition-all duration-300 relative cursor-pointer ${
                      selectedTraffic.id === block.id 
                        ? "bg-teal-500/10 border-teal-400/50 shadow-md shadow-teal-500/5" 
                        : "bg-dark-card/50 border-gray-800 hover:border-gray-700"
                    }`}
                  >
                    <div className="text-2xl mb-2">{block.iconText}</div>
                    <h4 className="text-xs font-display font-bold text-white">{block.name}</h4>
                    <p className="text-[10px] text-gray-500 mt-1 font-mono">{block.provider}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Phase 2: Landing Experience */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-widest text-gold-400 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-gold-500/10 text-gold-400 flex items-center justify-center text-[10px] font-bold">2</span>
                Landing & Page Builder
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {landingBlocks.map((block) => (
                  <button
                    key={block.id}
                    onClick={() => setSelectedLanding(block)}
                    className={`p-4 rounded-xl border text-left transition-all duration-300 relative cursor-pointer ${
                      selectedLanding.id === block.id 
                        ? "bg-gold-500/10 border-gold-400/50 shadow-md shadow-gold-500/5" 
                        : "bg-dark-card/50 border-gray-800 hover:border-gray-700"
                    }`}
                  >
                    <div className="text-2xl mb-2">{block.iconText}</div>
                    <h4 className="text-xs font-display font-bold text-white">{block.name}</h4>
                    <p className="text-[10px] text-gray-500 mt-1 font-mono">{block.provider}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Phase 3: Offer Delivery */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-widest text-rose-400 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center text-[10px] font-bold">3</span>
                Core Offer Platform
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {offerBlocks.map((block) => (
                  <button
                    key={block.id}
                    onClick={() => setSelectedOffer(block)}
                    className={`p-4 rounded-xl border text-left transition-all duration-300 relative cursor-pointer ${
                      selectedOffer.id === block.id 
                        ? "bg-rose-500/10 border-rose-400/50 shadow-md shadow-rose-500/5" 
                        : "bg-dark-card/50 border-gray-800 hover:border-gray-700"
                    }`}
                  >
                    <div className="text-2xl mb-2">{block.iconText}</div>
                    <h4 className="text-xs font-display font-bold text-white">{block.name}</h4>
                    <p className="text-[10px] text-gray-500 mt-1 font-mono">{block.provider}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Phase 4: Customer Retainer */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-widest text-gray-400 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-gray-500/10 text-gray-400 flex items-center justify-center text-[10px] font-bold">4</span>
                Retention & Post-Sale
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {retainerBlocks.map((block) => (
                  <button
                    key={block.id}
                    onClick={() => setSelectedRetainer(block)}
                    className={`p-4 rounded-xl border text-left transition-all duration-300 relative cursor-pointer ${
                      selectedRetainer.id === block.id 
                        ? "bg-gray-500/10 border-gray-400/50 shadow-md shadow-gray-500/5" 
                        : "bg-dark-card/50 border-gray-800 hover:border-gray-700"
                    }`}
                  >
                    <div className="text-2xl mb-2">{block.iconText}</div>
                    <h4 className="text-xs font-display font-bold text-white">{block.name}</h4>
                    <p className="text-[10px] text-gray-500 mt-1 font-mono">{block.provider}</p>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Block: Dynamic Architectural Analysis Report */}
          <div className="lg:col-span-4">
            <Tilt3D className="h-full">
              <div className="p-6 rounded-2xl border border-gray-800 bg-dark-card flex flex-col justify-between h-full space-y-6">
                
                {/* Report Header */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono tracking-widest text-teal-400">ARCHITECTURAL REPORT</span>
                    <span className="text-[10px] font-mono text-gray-500">REV. 2026</span>
                  </div>
                  <h3 className="text-lg font-display font-extrabold text-white">Funnel Health Diagnosis</h3>
                  <div className="h-[1px] bg-gray-800 w-full" />
                </div>

                {/* Combined Flow score & Meter */}
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs text-gray-400">Flow Compatibility:</span>
                    <span className={`text-xl font-display font-extrabold ${healthScore >= 90 ? "text-emerald-400" : "text-gold-400"}`}>
                      {healthScore}%
                    </span>
                  </div>
                  {/* Visual health bar */}
                  <div className="h-2 bg-gray-900 rounded-full overflow-hidden border border-gray-800/50">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${healthScore}%` }}
                      className="h-full bg-gradient-to-r from-teal-500 via-gold-500 to-rose-500" 
                    />
                  </div>
                </div>

                {/* Individual phase breakdown summary notes */}
                <div className="space-y-4 text-xs font-sans">
                  
                  {/* Traffic -> Landing link */}
                  <div className="space-y-1">
                    <div className="font-semibold text-white flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                      Traffic Delivery Match
                    </div>
                    <p className="text-gray-400 font-light leading-relaxed pl-3">
                      {selectedTraffic.advice}
                    </p>
                  </div>

                  {/* Landing -> Offer link */}
                  <div className="space-y-1">
                    <div className="font-semibold text-white flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                      Conversion Layout Strategy
                    </div>
                    <p className="text-gray-400 font-light leading-relaxed pl-3">
                      {selectedLanding.advice}
                    </p>
                  </div>

                  {/* Offer -> Retainer link */}
                  <div className="space-y-1">
                    <div className="font-semibold text-white flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                      Offer & Retention Support
                    </div>
                    <p className="text-gray-400 font-light leading-relaxed pl-3">
                      {selectedOffer.advice} {selectedRetainer.advice}
                    </p>
                  </div>

                </div>

                {/* Customized Tech Blueprint Recommendations */}
                <div className="p-4 bg-dark-obsidian rounded-xl border border-gray-800 space-y-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase">Anmol's Implementation Recipe</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-[11px] text-gray-500 font-mono">Recommended Stack:</div>
                    <div className="text-xs font-display font-semibold text-white bg-dark-surface px-2.5 py-1.5 rounded border border-gray-800/80 flex justify-between items-center">
                      <span>{selectedLanding.techRec}</span>
                      <TrendingUp className="w-3.5 h-3.5 text-gold-400" />
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-400 leading-relaxed font-light italic">
                    &ldquo;I have extensive experience structuring integrations across {selectedLanding.techRec}. I can build and connect this exact stack smoothly.&rdquo;
                  </p>
                </div>

                {/* Action trigger */}
                <a
                  href="#contact"
                  className="w-full bg-gradient-to-r from-teal-500 to-gold-500 hover:from-teal-600 hover:to-gold-600 text-dark-obsidian font-display font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition-all hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(20,184,166,0.2)] text-center cursor-pointer block"
                >
                  Discuss This Funnel Blueprint
                </a>

              </div>
            </Tilt3D>
          </div>

        </div>

      </div>
    </section>
  );
}
