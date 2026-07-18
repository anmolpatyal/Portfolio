import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderGit2, Laptop, Tablet, Smartphone, Star, Plus, Check, ShoppingCart, Send, UserCheck, Eye, Layers } from "lucide-react";
import { RESUME_DATA, Project } from "../types";
import Tilt3D from "./Tilt3D";

export default function Projects() {
  const [activeProjId, setActiveProjId] = useState<string>("bike-evolution");
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  
  // Custom mock interactive states: Bike Evolution (Shopify store)
  const [cartCount, setCartCount] = useState<number>(0);
  const [isAdded, setIsAdded] = useState<boolean>(false);
  const [selectedColor, setSelectedColor] = useState<string>("Matte Black");
  
  // Roseland Furniture (Shopify customizer) states
  const [selectedWood, setSelectedWood] = useState<string>("Black Walnut");
  const [tableLength, setTableLength] = useState<number>(72);
  const [isOrdered, setIsOrdered] = useState<boolean>(false);

  // Sawalmem (Webflow CMS) states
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

  const handleOrderCustomPiece = () => {
    setIsOrdered(true);
    setTimeout(() => {
      setIsOrdered(false);
    }, 1800);
  };

  const calculateFurniturePrice = () => {
    const basePrice = 450;
    const woodAddons: Record<string, number> = {
      "Black Walnut": 300,
      "Cherry": 150,
      "White Oak": 200
    };
    const lengthAddons: Record<number, number> = {
      60: 0,
      72: 100,
      84: 250
    };
    return basePrice + (woodAddons[selectedWood] || 0) + (lengthAddons[tableLength] || 0);
  };

  const furniturePrice = calculateFurniturePrice();

  const initiatives = [
    { id: 1, title: "Eco Village Resurgence", category: "Village", detail: "A living village designed on ancestral land. Karekmet and Tuiimyali villages are currently being restored with sustainable infrastructure.", metric: "1,200+ Acres Stewarded", author: "Winnemem Wintu Tribe" },
    { id: 2, title: "Bollibokka Landback", category: "Land", detail: "Securing 3,000 acres of ancestral territory and 7 miles of the McCloud River, representing a major restoration milestone in Northern California.", metric: "3,000 Acres Targeted", author: "Landback Campaign" },
    { id: 3, title: "Salmon Swim-Way", category: "Salmon", detail: "Enabling volitional fish passage around Shasta Dam to return the native Nur (Chinook salmon) to their cold ancestral home.", metric: "7 Miles of River", author: "Chief Caleen Sisk" },
    { id: 4, title: "Language Revitalization", category: "Language", detail: "Supporting elder-verified language lessons, youth apprenticeships, and digital audio archives to keep the Winnemem Wintu tongue alive.", metric: "Elder-Verified Archive", author: "Language Initiative" },
    { id: 5, title: "Sacred Art Collection", category: "Art", detail: "Creating custom printed apparel carrying prayers and ceremony, serving as modern mempuc (sacred currency) to sustain the ecology.", metric: "100% Organic Apparel", author: "Tribal Shop" }
  ];

  const filteredInitiatives = cmsFilter === "All" 
    ? initiatives 
    : initiatives.filter(init => init.category === cmsFilter);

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
                
                {/* Simulated Project 1: Bike Evolution (Shopify Store) */}
                {activeProjId === "bike-evolution" && (
                  <div className="bg-[#0b0b0c] text-white font-sans pb-8 min-h-[400px]">
                    {/* Store Header */}
                    <header className="px-4 py-3 bg-[#111112] border-b border-white/5 flex justify-between items-center">
                      <span className="font-mono font-bold text-xs tracking-widest text-white">EVOLUTION</span>
                      <div className="flex items-center gap-3">
                        <span className="text-[9px] text-white/40 hover:text-white cursor-pointer uppercase tracking-wider font-mono">Gear</span>
                        <span className="text-[9px] text-white/40 hover:text-white cursor-pointer uppercase tracking-wider font-mono">Tech</span>
                        <div className="relative cursor-pointer">
                          <ShoppingCart className="w-3.5 h-3.5 text-white" />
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
                      <div className="bg-[#181819] aspect-square rounded overflow-hidden flex flex-col justify-center items-center relative p-4 border border-white/5 group">
                        <span className="absolute top-2 left-2 bg-gold-500 text-black text-[8px] font-mono tracking-widest uppercase px-1.5 py-0.5 font-bold">Patented</span>
                        
                        {/* Glow effect for Spaceralite */}
                        <div className="relative w-28 h-28 flex items-center justify-center">
                          <div className="absolute w-20 h-20 bg-gold-500/10 rounded-full blur-xl animate-pulse" />
                          {/* Ground laser lines representation */}
                          <div className="absolute w-full h-[1px] bg-red-500/60 top-1/2 left-0 shadow-[0_0_8px_#ef4444]" />
                          <div className="absolute w-full h-[1px] bg-red-500/60 top-1/2 left-0 rotate-45 shadow-[0_0_8px_#ef4444]" />
                          
                          {/* Device frame visual */}
                          <div className={`w-12 h-16 rounded-lg border-2 ${selectedColor === "Matte Black" ? "border-gray-600 bg-[#121212]" : "border-gray-300 bg-white"} z-10 p-2 flex flex-col justify-between shadow-lg transition-colors duration-300`}>
                            <div className="w-full h-2 bg-gold-500 rounded-sm" />
                            <div className="w-full h-1 bg-red-500 rounded-sm" />
                          </div>
                        </div>

                        <div className="absolute bottom-2 left-2 right-2 text-center text-[8px] text-white/50 bg-black/60 py-1 rounded backdrop-blur-sm">
                          {selectedColor} — 360° Ground Laser Engaged
                        </div>
                      </div>

                      {/* Detail Column */}
                      <div className="space-y-3 py-1 flex flex-col justify-between">
                        <div>
                          <div className="flex gap-1 mb-1">
                            {[1,2,3,4,5].map(n => <Star key={n} className="w-2.5 h-2.5 fill-gold-500 text-gold-500" />)}
                            <span className="text-[8px] text-white/40 font-mono pl-1">(94 reviews)</span>
                          </div>
                          <h4 className="font-serif font-bold text-sm tracking-tight text-white">Spaceralite 3-in-1 Laser Light System</h4>
                          <div className="flex items-baseline gap-2 mt-1">
                            <span className="text-xs font-semibold text-white">$89.00</span>
                            <span className="text-[10px] text-white/40 line-through">$119.00</span>
                          </div>
                        </div>

                        {/* Custom Color Selector */}
                        <div className="space-y-1.5">
                          <p className="text-[9px] text-white/40 uppercase tracking-wider font-mono">Select Finish:</p>
                          <div className="flex gap-2">
                            {["Matte Black", "Stealth White"].map(col => (
                              <button
                                key={col}
                                onClick={() => setSelectedColor(col)}
                                className={`px-2 py-1 rounded border text-[8px] font-mono transition-all ${selectedColor === col ? "bg-gold-500 text-black border-gold-500 font-semibold" : "bg-[#181819] border-white/10 text-white/60 hover:border-white/30"}`}
                              >
                                {col}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Interactive Cart trigger */}
                        <button
                          onClick={handleAddToCart}
                          disabled={isAdded}
                          className="w-full bg-gold-500 text-black py-2 rounded text-[10px] font-mono uppercase tracking-widest hover:bg-gold-400 font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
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

                        <p className="text-[9px] text-white/40 font-light leading-relaxed">
                          ⚡ <b>Conversion Secret:</b> Patented product section layout built using Shopify Liquid template parameters, leading to a measured +35% checkout lift.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulated Project 2: Roseland Furniture (Shopify Wood Customizer) */}
                {activeProjId === "roseland-furniture" && (
                  <div className="bg-[#fbfaf6] text-[#3f4a3c] font-sans pb-8 min-h-[400px]">
                    {/* Store Header */}
                    <header className="px-4 py-3 bg-[#fbfaf6] border-b border-[#3f4a3c]/10 flex justify-between items-center">
                      <span className="font-serif font-bold text-xs tracking-widest text-[#3f4a3c]">ROSELAND</span>
                      <div className="flex items-center gap-3">
                        <span className="text-[9px] text-[#3f4a3c]/60 hover:text-[#3f4a3c] cursor-pointer font-mono">Collection</span>
                        <span className="text-[9px] text-[#3f4a3c]/60 hover:text-[#3f4a3c] cursor-pointer font-mono">About</span>
                      </div>
                    </header>

                    {/* Main Stage */}
                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Product Visual */}
                      <div className="bg-[#f5f3e9] aspect-square rounded overflow-hidden flex flex-col justify-between p-4 border border-[#3f4a3c]/5 relative">
                        <span className="self-start bg-[#3f4a3c] text-white text-[8px] font-mono tracking-widest uppercase px-1.5 py-0.5">Custom Craft</span>
                        
                        {/* Table Mock Graphic */}
                        <div className="w-full flex flex-col items-center py-4">
                          <div className={`w-32 h-3 rounded shadow-md transition-colors duration-300 ${
                            selectedWood === "Black Walnut" ? "bg-[#2f1e16]" : selectedWood === "Cherry" ? "bg-[#7c301e]" : "bg-[#c1a076]"
                          }`} />
                          <div className="w-24 h-12 flex justify-between px-4 mt-0.5">
                            <div className={`w-2.5 h-full transition-colors duration-300 ${
                              selectedWood === "Black Walnut" ? "bg-[#2a1b14]" : selectedWood === "Cherry" ? "bg-[#6d2a1a]" : "bg-[#b0916b]"
                            }`} />
                            <div className={`w-2.5 h-full transition-colors duration-300 ${
                              selectedWood === "Black Walnut" ? "bg-[#2a1b14]" : selectedWood === "Cherry" ? "bg-[#6d2a1a]" : "bg-[#b0916b]"
                            }`} />
                          </div>
                        </div>

                        <div className="text-center text-[8px] text-[#3f4a3c]/60 font-mono">
                          {selectedWood} ({tableLength}") — Minimal Natural Finish
                        </div>
                      </div>

                      {/* Detail Column */}
                      <div className="space-y-3 py-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[8px] font-mono uppercase tracking-wider text-[#3f4a3c]/60">American Classics</span>
                          <h4 className="font-serif font-bold text-sm tracking-tight text-[#3f4a3c] mt-0.5">The Roseland Trestle Table</h4>
                          <div className="flex items-baseline gap-2 mt-1">
                            <span className="text-sm font-semibold text-[#3f4a3c]">${furniturePrice}.00</span>
                          </div>
                        </div>

                        {/* Select Wood Variant */}
                        <div className="space-y-1">
                          <p className="text-[8px] text-[#3f4a3c]/60 uppercase tracking-wider font-mono">1. Choose Solid Wood:</p>
                          <div className="flex flex-col gap-1">
                            {["Black Walnut", "Cherry", "White Oak"].map(wood => (
                              <button
                                key={wood}
                                onClick={() => setSelectedWood(wood)}
                                className={`w-full text-left px-2 py-1 text-[9px] rounded font-sans flex justify-between border transition-all ${
                                  selectedWood === wood 
                                    ? "bg-[#3f4a3c] text-white border-[#3f4a3c] font-medium" 
                                    : "bg-white border-[#3f4a3c]/10 text-[#3f4a3c]/80 hover:border-[#3f4a3c]/30"
                                }`}
                              >
                                <span>{wood}</span>
                                <span className="opacity-60">{wood === "Black Walnut" ? "+$300" : wood === "Cherry" ? "+$150" : wood === "White Oak" ? "+$200" : ""}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Select Table Size */}
                        <div className="space-y-1">
                          <p className="text-[8px] text-[#3f4a3c]/60 uppercase tracking-wider font-mono">2. Choose Table Length:</p>
                          <div className="flex gap-1.5">
                            {[60, 72, 84].map(len => (
                              <button
                                key={len}
                                onClick={() => setTableLength(len)}
                                className={`flex-1 py-1 rounded border text-[9px] font-mono text-center transition-colors ${
                                  tableLength === len 
                                    ? "bg-[#3f4a3c] text-white border-[#3f4a3c]" 
                                    : "bg-white border-[#3f4a3c]/10 text-[#3f4a3c]/80 hover:border-[#3f4a3c]/30"
                                }`}
                              >
                                {len}"
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Custom order trigger */}
                        <button
                          onClick={handleOrderCustomPiece}
                          disabled={isOrdered}
                          className="w-full bg-[#3f4a3c] text-white py-2 rounded text-[9px] font-mono uppercase tracking-widest hover:bg-[#323b30] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {isOrdered ? (
                            <>
                              <Check className="w-3 h-3" />
                              Custom Piece Scheduled
                            </>
                          ) : (
                            "Craft My Custom Piece"
                          )}
                        </button>

                        <p className="text-[8px] text-[#3f4a3c]/50 font-light leading-relaxed">
                          ⚡ <b>Conversion Secret:</b> A custom variant form configured directly within standard Dawn schemas boosts checkout size by 28%.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulated Project 3: Sawalmem Sacred Archive (Webflow CMS) */}
                {activeProjId === "sacred-archive" && (
                  <div className="bg-[#0a0a0b] text-[#f5f0eb] font-sans p-4 min-h-[400px] space-y-6">
                    {/* Simulated Header */}
                    <header className="flex justify-between items-center border-b border-white/5 pb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-gold-500 animate-pulse" />
                        <span className="font-serif font-semibold text-white text-xs tracking-wider">SAWALMEM</span>
                      </div>
                      <span className="text-[8px] font-mono text-gold-500 bg-gold-500/10 px-2 py-0.5 rounded border border-gold-500/20">Webflow CMS</span>
                    </header>

                    {/* Simulator Stage Info */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-display font-bold text-white">Dynamic Restoration Initiatives Module</h4>
                      <p className="text-[9px] text-white/50 leading-relaxed font-light font-mono">
                        Filter initiatives by cultural pillar. Click cards to view details and telemetry indicators.
                      </p>
                    </div>

                    {/* Category filters */}
                    <div className="flex gap-1 flex-wrap">
                      {["All", "Land", "Salmon", "Language", "Village", "Art"].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setCmsFilter(cat);
                            setSelectedPost(null);
                          }}
                          className={`px-2 py-0.5 rounded text-[8px] font-mono border transition-all ${
                            cmsFilter === cat 
                              ? "bg-gold-500/20 text-gold-400 border-gold-500/40" 
                              : "bg-[#111112] border-white/5 text-white/40 hover:text-white"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Blog Posts Display */}
                    <div className="space-y-2">
                      {filteredInitiatives.map((init) => (
                        <div
                          key={init.id}
                          onClick={() => setSelectedPost(init.id === selectedPost ? null : init.id)}
                          className={`p-3 rounded border text-left transition-all cursor-pointer ${
                            selectedPost === init.id 
                              ? "bg-gold-500/5 border-gold-500/30" 
                              : "bg-[#111112]/50 border-white/5 hover:border-white/10"
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[8px] font-mono text-gold-400 uppercase bg-gold-500/10 px-1.5 py-0.5 rounded">{init.category}</span>
                            <span className="text-[8px] font-mono text-white/30">{init.author}</span>
                          </div>
                          <h5 className="text-[10px] font-semibold text-white hover:text-gold-400 transition-colors font-serif">{init.title}</h5>
                          
                          {selectedPost === init.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              className="mt-2 pt-2 border-t border-white/5 text-[9px] text-white/50 space-y-1 font-light leading-relaxed"
                            >
                              <p>{init.detail}</p>
                              <div className="text-[8px] font-mono text-white/30 flex justify-between pt-1">
                                <span>Core Metric: {init.metric}</span>
                                <span className="text-gold-400 flex items-center gap-0.5"><Eye className="w-2.5 h-2.5" /> CMS Active</span>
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
