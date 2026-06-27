import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderGit2, Laptop, Tablet, Smartphone, Star, Plus, Check, ShoppingCart, Send, UserCheck, Eye, Layers } from "lucide-react";
import { RESUME_DATA, Project } from "../types";
import Tilt3D from "./Tilt3D";

export default function Projects() {
  const [activeProjId, setActiveProjId] = useState<string>("shopify-store");
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  
  // Custom mock interactive states
  const [cartCount, setCartCount] = useState<number>(0);
  const [isAdded, setIsAdded] = useState<boolean>(false);
  const [selectedSize, setSelectedSize] = useState<string>("M");
  
  // Funnel calculator interactive states
  const [visitorCount, setVisitorCount] = useState<number>(5000);
  const [optInRate, setOptInRate] = useState<number>(28);
  const [productPrice, setProductPrice] = useState<number>(97);

  // Corporate blog simulator states
  const [cmsFilter, setCmsFilter] = useState<string>("All");
  const [selectedPost, setSelectedPost] = useState<number | null>(null);

  const activeProject = RESUME_DATA.projects.find(p => p.id === activeProjId) || RESUME_DATA.projects[0];

  const handleAddToCart = () => {
    setIsAdded(true);
    setCartCount(prev => prev + 1);
    setTimeout(() => {
      setIsAdded(false);
    }, 1800);
  };

  const calculateFunnelRevenue = () => {
    const leads = Math.floor(visitorCount * (optInRate / 100));
    // Assume a standard 3.5% conversion of leads to customers
    const customers = Math.floor(leads * 0.035);
    const revenue = customers * productPrice;
    return { leads, customers, revenue };
  };

  const funnelStats = calculateFunnelRevenue();

  const blogPosts = [
    { id: 1, title: "Modern Design Frameworks in 2026", category: "Design", readTime: "5 min", date: "June 25" },
    { id: 2, title: "How Shopify PageFly Boosts Conversions", category: "Shopify", readTime: "7 min", date: "June 18" },
    { id: 3, title: "Webflow Animations That Don't Hurt UX", category: "Webflow", readTime: "4 min", date: "June 10" },
    { id: 4, title: "A/B Testing Your ClickFunnels Layouts", category: "Strategy", readTime: "9 min", date: "May 29" }
  ];

  const filteredBlogPosts = cmsFilter === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === cmsFilter);

  // Layout widths for devices
  const deviceWidths = {
    desktop: "w-full max-w-full",
    tablet: "w-[768px] max-w-full",
    mobile: "w-[360px] max-w-full"
  };

  return (
    <section id="projects" className="py-24 bg-dark-obsidian relative overflow-hidden border-t border-white/10">
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">03 — Project Index</p>
          <h2 className="text-4xl md:text-5xl font-serif italic text-white tracking-tight leading-tight">
            Interactive Showcase Sandbox
          </h2>
          <p className="text-sm text-white/50 font-sans font-light max-w-xl">
            Click on projects to load their dynamic, fully interactive miniature layouts right in this device frame simulator.
          </p>
          <div className="h-[1px] w-24 bg-white/10" />
        </div>

        {/* Project Selector Toggles */}
        <div className="flex flex-wrap justify-start gap-3 mb-12" id="project-selector-tabs">
          {RESUME_DATA.projects.map((proj) => {
            const isActive = proj.id === activeProjId;
            return (
              <button
                key={proj.id}
                onClick={() => {
                  setActiveProjId(proj.id);
                  // Reset temporary interactive states
                  setSelectedPost(null);
                }}
                className={`px-5 py-3 border text-xs font-mono uppercase tracking-widest transition-all duration-300 flex items-center gap-2.5 cursor-pointer ${
                  isActive 
                    ? "bg-white/5 border-gold-400 text-gold-400" 
                    : "bg-dark-surface border-white/5 text-white/40 hover:text-white hover:border-white/20"
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-gold-500 animate-pulse" : "bg-white/20"}`} />
                {proj.title}
              </button>
            );
          })}
        </div>

        {/* Dual Grid Layout: Left Description & Stats | Right Frame Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Block: Description, Stacks & Live Stats */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              {/* Platform Title badge */}
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono tracking-widest border border-white/10 text-white/60 bg-dark-surface px-2.5 py-1">
                  {activeProject.platform.toUpperCase()}
                </span>
                <span className="text-white/30 text-[10px] font-mono uppercase tracking-wider">— Core Production</span>
              </div>

              {/* Title & Description */}
              <div className="space-y-3">
                <h3 className="text-2xl md:text-3xl font-serif italic text-white leading-tight">
                  {activeProject.title}
                </h3>
                <p className="text-white/70 text-xs font-sans font-light leading-relaxed">
                  {activeProject.description}
                </p>
              </div>

              {/* Bullet details */}
              <ul className="space-y-3 text-xs text-white/50 font-sans font-light list-disc pl-4 leading-relaxed">
                {activeProject.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>

              {/* Tech stack badges */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">Built Using:</h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.stack.map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 text-[10px] font-mono border border-white/5 bg-dark-surface text-white/60 uppercase tracking-wide">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Performance Stats Panel */}
            <div className="p-6 border border-white/10 bg-dark-surface/20 space-y-4">
              <h4 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] flex items-center gap-2">
                <Star className="w-3.5 h-3.5 text-gold-500" />
                Key Performance Metrics
              </h4>
              <div className="grid grid-cols-3 gap-3 text-center">
                {activeProject.stats.map((stat, i) => (
                  <div key={i} className="p-3 bg-dark-obsidian border border-white/5">
                    <div className="text-base sm:text-lg font-serif italic text-white">{stat.value}</div>
                    <div className="text-[9px] font-mono text-white/30 uppercase tracking-tight mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Block: Fully Interactive Device Sandbox Simulator */}
          <div className="lg:col-span-7">
            <Tilt3D className="w-full flex flex-col items-center" intensity={4}>
            
            {/* Device Sizing Controls */}
            <div className="w-full flex items-center justify-between px-4 py-3 bg-dark-obsidian border border-white/10">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Live Device Stage Simulator</span>
              </div>
              <div className="flex gap-1 bg-dark-surface p-1 border border-white/5">
                <button
                  onClick={() => setDevice("desktop")}
                  className={`p-1.5 transition-all ${device === "desktop" ? "bg-white/15 text-gold-400" : "text-white/40 hover:text-white"}`}
                  title="Desktop Sizing"
                >
                  <Laptop className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDevice("tablet")}
                  className={`p-1.5 transition-all ${device === "tablet" ? "bg-white/15 text-gold-400" : "text-white/40 hover:text-white"}`}
                  title="Tablet Sizing"
                >
                  <Tablet className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDevice("mobile")}
                  className={`p-1.5 transition-all ${device === "mobile" ? "bg-white/15 text-gold-400" : "text-white/40 hover:text-white"}`}
                  title="Mobile Sizing"
                >
                  <Smartphone className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Simulated Workspace Screen */}
            <div className="w-full min-h-[460px] max-h-[550px] bg-dark-obsidian/40 border-x border-b border-white/10 overflow-y-auto p-4 flex justify-center items-start scrollbar-thin">
              
              <div className={`transition-all duration-500 ${deviceWidths[device]} bg-[#0a0a0a] border border-white/10 overflow-hidden shadow-2xl`}>
                
                {/* Simulated Project 1: Shopify Fashion Store */}
                {activeProjId === "shopify-store" && (
                  <div className="bg-[#faf9f6] text-[#111111] font-sans pb-8 min-h-[400px]">
                    {/* Store Header */}
                    <header className="px-4 py-3 bg-white border-b border-gray-100 flex justify-between items-center">
                      <span className="font-serif font-bold text-xs tracking-widest text-black">A S P E N</span>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-gray-400 hover:text-black cursor-pointer">Shop</span>
                        <span className="text-[10px] text-gray-400 hover:text-black cursor-pointer">Story</span>
                        <div className="relative cursor-pointer">
                          <ShoppingCart className="w-3.5 h-3.5 text-black" />
                          {cartCount > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 bg-gold-500 text-black font-mono text-[8px] font-bold w-3 h-3 flex items-center justify-center rounded-full">
                              {cartCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </header>

                    {/* Main Stage */}
                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Product Visual */}
                      <div className="bg-[#f0ede6] aspect-square rounded overflow-hidden flex flex-col justify-center items-center relative p-4 group">
                        <span className="absolute top-2 left-2 bg-black text-white text-[8px] font-mono tracking-widest uppercase px-1.5 py-0.5">Sale</span>
                        <div className="text-center space-y-2">
                          <div className="w-16 h-20 bg-white/40 border border-gray-200/40 rounded shadow-sm flex items-center justify-center text-xs italic font-serif">Aspen</div>
                          <p className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Organic Linen Tee</p>
                        </div>
                        <div className="absolute bottom-2 left-2 right-2 text-center text-[8px] text-gray-400 bg-white/80 py-1 rounded backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                          *Mock Custom PageFly Graphic*
                        </div>
                      </div>

                      {/* Detail Column */}
                      <div className="space-y-3 py-1 flex flex-col justify-between">
                        <div>
                          <div className="flex gap-1 mb-1">
                            {[1,2,3,4,5].map(n => <Star key={n} className="w-2.5 h-2.5 fill-gold-500 text-gold-500" />)}
                            <span className="text-[8px] text-gray-400 font-mono pl-1">(128 reviews)</span>
                          </div>
                          <h4 className="font-serif font-bold text-sm tracking-tight text-black">Classic French Linen Trench</h4>
                          <div className="flex items-baseline gap-2 mt-1">
                            <span className="text-xs font-semibold text-gray-900">$189.00</span>
                            <span className="text-[10px] text-gray-400 line-through">$245.00</span>
                          </div>
                        </div>

                        {/* Custom Color/Size selectors built with pure styling */}
                        <div className="space-y-1.5">
                          <p className="text-[9px] text-gray-400 uppercase tracking-wider font-mono">Select Size:</p>
                          <div className="flex gap-1.5">
                            {["S", "M", "L"].map(sz => (
                              <button
                                key={sz}
                                onClick={() => setSelectedSize(sz)}
                                className={`w-6 h-6 rounded border text-[9px] font-mono transition-colors ${selectedSize === sz ? "bg-black text-white border-black" : "bg-white border-gray-200 text-gray-600 hover:border-black"}`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Interactive Cart trigger */}
                        <button
                          onClick={handleAddToCart}
                          disabled={isAdded}
                          className="w-full bg-black text-white py-2 rounded text-[10px] font-mono uppercase tracking-widest hover:bg-gold-500 hover:text-black transition-all flex items-center justify-center gap-1.5"
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Added successfully!
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              Add To Cart
                            </>
                          )}
                        </button>

                        <p className="text-[9px] text-gray-400 font-light leading-relaxed">
                          ⚡ <b>Conversion Secret:</b> This card is coded with PageFly customized templates, featuring a faster upsell hook which decreases dropoff ratios by up to 22%.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulated Project 2: Sales Funnel (ClickFunnels + Kajabi) */}
                {activeProjId === "sales-funnel" && (
                  <div className="bg-[#0c0e14] text-gray-200 font-sans p-4 min-h-[400px] space-y-6">
                    {/* Header Banner */}
                    <div className="p-3 bg-gradient-to-r from-teal-500/10 to-transparent border border-teal-500/20 rounded-lg text-center space-y-1">
                      <span className="text-[8px] font-mono text-teal-400 uppercase tracking-widest">Interactive Sandbox Funnel Map</span>
                      <h4 className="text-xs font-display font-bold text-white">Direct-Sales Funnel Value & Conversion Estimator</h4>
                    </div>

                    {/* Simulated visual of Funnel Pipeline */}
                    <div className="grid grid-cols-5 gap-1.5 text-center items-center">
                      <div className="p-2 bg-dark-card border border-gray-800 rounded">
                        <div className="text-[8px] font-mono text-gray-500">STEP 1</div>
                        <div className="text-[10px] font-semibold text-white mt-1">FB Ads</div>
                        <div className="text-[8px] text-teal-400 mt-1">100% Traffic</div>
                      </div>
                      <div className="text-gray-600 text-xs font-mono">→</div>
                      <div className="p-2 bg-dark-card border border-teal-500/30 rounded">
                        <div className="text-[8px] font-mono text-teal-400">STEP 2</div>
                        <div className="text-[10px] font-semibold text-white mt-1">Opt-In</div>
                        <div className="text-[8px] text-teal-400 mt-1">{optInRate}% Opt</div>
                      </div>
                      <div className="text-gray-600 text-xs font-mono">→</div>
                      <div className="p-2 bg-dark-card border border-gray-800 rounded">
                        <div className="text-[8px] font-mono text-gray-500">STEP 3</div>
                        <div className="text-[10px] font-semibold text-white mt-1">Kajabi</div>
                        <div className="text-[8px] text-amber-400 mt-1">3.5% Sale</div>
                      </div>
                    </div>

                    {/* Interactive Calculators Sliders */}
                    <div className="space-y-3 bg-dark-surface/60 p-3 rounded-lg border border-gray-800/80">
                      <h5 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Adjust Variables to Predict Revenue:</h5>
                      
                      {/* Visitors */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono text-gray-400">
                          <span>Monthly Visitors</span>
                          <span className="text-teal-400 font-bold">{visitorCount.toLocaleString()}</span>
                        </div>
                        <input 
                          type="range" 
                          min="1000" 
                          max="20000" 
                          step="1000"
                          value={visitorCount}
                          onChange={(e) => setVisitorCount(Number(e.target.value))}
                          className="w-full accent-teal-400 bg-gray-800 h-1 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>

                      {/* Opt-in Rate */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono text-gray-400">
                          <span>Landing Page Opt-In Rate</span>
                          <span className="text-teal-400 font-bold">{optInRate}%</span>
                        </div>
                        <input 
                          type="range" 
                          min="10" 
                          max="60" 
                          value={optInRate}
                          onChange={(e) => setOptInRate(Number(e.target.value))}
                          className="w-full accent-teal-400 bg-gray-800 h-1 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>

                      {/* Price */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono text-gray-400">
                          <span>Kajabi Offer Price</span>
                          <span className="text-teal-400 font-bold">${productPrice}</span>
                        </div>
                        <input 
                          type="range" 
                          min="29" 
                          max="497" 
                          value={productPrice}
                          onChange={(e) => setProductPrice(Number(e.target.value))}
                          className="w-full accent-teal-400 bg-gray-800 h-1 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Results of Calculation */}
                    <div className="grid grid-cols-3 gap-2 bg-dark-card border border-teal-500/20 p-3 rounded-lg text-center">
                      <div>
                        <div className="text-[8px] font-mono text-gray-500">Total Leads</div>
                        <div className="text-xs font-bold text-teal-400 mt-1">{funnelStats.leads}</div>
                      </div>
                      <div>
                        <div className="text-[8px] font-mono text-gray-500">Customers</div>
                        <div className="text-xs font-bold text-teal-400 mt-1">{funnelStats.customers}</div>
                      </div>
                      <div>
                        <div className="text-[8px] font-mono text-gray-500">Est. Revenue</div>
                        <div className="text-xs font-bold text-gold-400 mt-1">${funnelStats.revenue.toLocaleString()}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulated Project 3: Corporate Webflow Site */}
                {activeProjId === "corporate-site" && (
                  <div className="bg-[#0b0c10] text-[#c5c6c7] font-sans p-4 min-h-[400px] space-y-6">
                    {/* Simulated Header */}
                    <header className="flex justify-between items-center border-b border-gray-800 pb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-rose-500" />
                        <span className="font-display font-extrabold text-white text-xs">SOLARIS.IO</span>
                      </div>
                      <span className="text-[9px] font-mono text-rose-400 bg-rose-400/10 px-2 py-0.5 rounded border border-rose-500/20">Webflow CMS</span>
                    </header>

                    {/* Simulator Stage Info */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-display font-bold text-white">Dynamic CMS Blog Module</h4>
                      <p className="text-[10px] text-gray-400 leading-relaxed font-light">
                        Click on categories below to simulate filtering Webflow collections. Click on blog cards to mock live detail retrievals.
                      </p>
                    </div>

                    {/* Category filters */}
                    <div className="flex gap-1.5 flex-wrap">
                      {["All", "Shopify", "Webflow", "Design", "Strategy"].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setCmsFilter(cat);
                            setSelectedPost(null);
                          }}
                          className={`px-2 py-0.5 rounded text-[9px] font-mono border transition-all ${cmsFilter === cat ? "bg-rose-500/20 text-rose-400 border-rose-500/40" : "bg-dark-surface border-gray-800 text-gray-500 hover:text-white"}`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Blog Posts Display */}
                    <div className="space-y-2">
                      {filteredBlogPosts.map((post) => (
                        <div
                          key={post.id}
                          onClick={() => setSelectedPost(post.id === selectedPost ? null : post.id)}
                          className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${selectedPost === post.id ? "bg-rose-500/5 border-rose-500/40" : "bg-dark-surface/40 border-gray-800/80 hover:border-gray-700"}`}
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[8px] font-mono text-rose-400 uppercase bg-rose-400/5 px-1.5 py-0.5 rounded">{post.category}</span>
                            <span className="text-[8px] font-mono text-gray-500">{post.date}</span>
                          </div>
                          <h5 className="text-[11px] font-semibold text-white hover:text-rose-400 transition-colors">{post.title}</h5>
                          
                          {selectedPost === post.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              className="mt-2 pt-2 border-t border-gray-800/80 text-[10px] text-gray-400 space-y-1 font-light leading-relaxed"
                            >
                              <p>⚡ This case study represents how modern animations in Webflow CMS can increase average dwell times by 40% and improve reader conversion. Coded in pure semantically sound elements.</p>
                              <div className="text-[8px] font-mono text-gray-500 flex justify-between pt-1">
                                <span>Read-time: {post.readTime}</span>
                                <span className="text-rose-400 flex items-center gap-0.5"><Eye className="w-2.5 h-2.5" /> CMS Active</span>
                              </div>
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

            </div>

            {/* Note on frame control */}
            <div className="w-full text-center mt-3">
              <span className="text-[10px] font-mono text-gray-500">
                💡 Device Frame simulates fluid responsive queries. Resize container above to see media layout adaptations!
              </span>
            </div>

            </Tilt3D>
          </div>

        </div>

      </div>
    </section>
  );
}
