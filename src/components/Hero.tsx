import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Sparkles, Code, LayoutGrid, Zap, Phone, Mail, Cuboid as CubeIcon, Compass } from "lucide-react";
import { useState, useEffect } from "react";
import { RESUME_DATA } from "../types";
import Tilt3D from "./Tilt3D";
import Interactive3DObject from "./Interactive3DObject";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [activeTheme, setActiveTheme] = useState<"gold" | "teal" | "rose">("gold");
  const [deviceMode, setDeviceMode] = useState<"desktop" | "mobile">("desktop");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [rightTab, setRightTab] = useState<"3d" | "playground">("3d");
  const [isLargeScreen, setIsLargeScreen] = useState(true);

  // Screen size check for responsive layouts
  useEffect(() => {
    const checkScreen = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Mouse move track for ambient parallax light effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX - window.innerWidth / 2) / 35,
        y: (e.clientY - window.innerHeight / 2) / 35,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const themeConfig = {
    gold: {
      accent: "text-gold-400",
      bg: "from-amber-500/10 to-transparent",
      border: "border-gold-500/30",
      glow: "bg-gold-500/10",
      button: "bg-gold-500 hover:bg-gold-600 text-dark-obsidian",
      text: "FASHION LUXE",
      subtext: "Designed with Shopify & PageFly",
      innerBg: "bg-[#0b0c10]"
    },
    teal: {
      accent: "text-teal-400",
      bg: "from-teal-500/10 to-transparent",
      border: "border-teal-500/30",
      glow: "bg-teal-500/10",
      button: "bg-teal-500 hover:bg-teal-600 text-dark-obsidian",
      text: "COACHING BLUEPRINT",
      subtext: "Designed with Kajabi & ClickFunnels",
      innerBg: "bg-[#050e14]"
    },
    rose: {
      accent: "text-rose-400",
      bg: "from-rose-500/10 to-transparent",
      border: "border-rose-500/30",
      glow: "bg-rose-500/10",
      button: "bg-rose-500 hover:bg-rose-600 text-white",
      text: "CREATIVE CMS",
      subtext: "Designed with Webflow Interactions",
      innerBg: "bg-[#140b0f]"
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col justify-center items-center px-4 pt-24 pb-16 overflow-hidden bg-dark-obsidian"
    >
      {/* Ambient Moving Blur Spheres */}
      <div 
        className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-gold-600/10 rounded-full blur-[100px] pointer-events-none animate-pulse-glow-1"
        style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)` }}
      />
      <div 
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow-2"
        style={{ transform: `translate(${-mousePos.x * 1.2}px, ${-mousePos.y * 1.2}px)` }}
      />
      <div className="absolute top-10 right-10 w-[200px] h-[200px] bg-rose-500/5 rounded-full blur-[80px] pointer-events-none animate-pulse-glow-3" />

      {/* 3D background object in the top right quadrant */}
      <div className="absolute -top-[5%] -right-[5%] md:top-[2%] md:right-[2%] w-[280px] xs:w-[350px] sm:w-[460px] md:w-[540px] lg:w-[600px] xl:w-[680px] aspect-square pointer-events-none z-0 opacity-40 md:opacity-55 transition-all duration-500">
        <Interactive3DObject isBackground={true} />
      </div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left: Introduction Copy */}
        <div className="lg:col-span-7 space-y-8 text-left relative">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 border border-white/10 text-[10px] font-mono text-white/60 uppercase tracking-[0.25em]"
            id="hero-badge"
          >
            <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
            <span>PORTFOLIO — ANMOL PATIAL</span>
          </motion.div>

          <div className="space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[10vw] xs:text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-[85px] font-serif italic tracking-tighter text-white leading-none text-left select-none whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap bg-gradient-to-r from-white via-white/90 to-white/60 bg-clip-text"
              id="hero-title"
            >
              Anmol Patial
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative py-1 text-left"
            >
              <p className="text-lg md:text-xl font-sans text-white/80 font-light tracking-wide leading-relaxed">
                Crafting <span className="font-serif italic text-gold-500 font-medium">High-Converting</span>, Pixel-Perfect Web Experiences
              </p>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm md:text-base text-white/50 max-w-xl font-sans font-light leading-relaxed text-left"
              id="hero-summary"
            >
              Webflow, Shopify, Wix, Kajabi, and custom direct-sales funnels. I translate complex client business briefs into elegant designs that load fast and work everywhere.
            </motion.p>
          </div>

          {/* Quick Stats Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-3 gap-6 max-w-md pt-6 border-t border-white/10"
            id="hero-stats"
          >
            <div>
              <div className="text-3xl font-serif italic text-gold-500">100%</div>
              <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/40 mt-1">Live Delivery</div>
            </div>
            <div>
              <div className="text-3xl font-serif italic text-gold-500">Shopify</div>
              <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/40 mt-1">PageFly Expert</div>
            </div>
            <div>
              <div className="text-3xl font-serif italic text-gold-500">Webflow</div>
              <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/40 mt-1">CMS & Motion</div>
            </div>
          </motion.div>

          {/* Call to Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 pt-4"
            id="hero-actions"
          >
            <button
              onClick={() => onNavigate("projects")}
              className="group relative px-6 py-4 w-full sm:w-auto border border-white/20 hover:border-gold-500 text-white hover:text-gold-400 font-sans text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer bg-transparent"
            >
              Explore Live Works
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 text-gold-500" />
            </button>
            <button
              onClick={() => onNavigate("sandbox")}
              className="group px-6 py-4 w-full sm:w-auto border border-white/5 hover:border-white/20 text-white/60 hover:text-white font-sans text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer bg-white/[0.02]"
            >
              <Zap className="w-3.5 h-3.5 text-gold-500 group-hover:animate-bounce" />
              Try Funnel Sandbox
            </button>
          </motion.div>

          {/* Quick Contacts */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-6 pt-4 text-[10px] font-mono text-white/40 uppercase tracking-wider"
          >
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5 text-gold-500" />
              {RESUME_DATA.email}
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-gold-500" />
              {RESUME_DATA.phone}
            </span>
          </motion.div>
        </div>

        {/* Right: Highly Interactive Design Theme Playground Mockup */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center z-10 w-full max-w-[420px] mx-auto lg:mx-0">
          <Tilt3D className="w-full" intensity={8}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative w-full"
            >
              {/* Backdrop glow shadow */}
              <div className={`absolute -inset-2 rounded-2xl filter blur-xl opacity-35 transition-all duration-700 ${themeConfig[activeTheme].glow}`} />

              {/* Browser / Design Frame Mockup */}
              <div className={`relative rounded-xl border border-white/10 bg-dark-surface/95 shadow-2xl overflow-hidden transition-all duration-500`}>
                
                {/* Header Bar */}
                <div className="px-4 py-3 bg-dark-obsidian/90 border-b border-white/10 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  </div>
                  <div className="text-[10px] font-mono text-white/40 tracking-tight bg-dark-surface px-4 py-1 border border-white/5">
                    anmol.studio/{activeTheme}-preview
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setDeviceMode("desktop")}
                      className={`p-1 rounded transition-colors ${deviceMode === "desktop" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"}`}
                      title="Desktop Preview"
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => setDeviceMode("mobile")}
                      className={`p-1 rounded transition-colors ${deviceMode === "mobile" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"}`}
                      title="Mobile View"
                    >
                      <Code className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Live Design Interactive Preview Stage */}
                <div className="p-4 transition-all duration-500">
                  <div 
                    className={`rounded-lg border border-white/5 ${themeConfig[activeTheme].innerBg} text-white transition-all duration-500 overflow-hidden relative ${deviceMode === "mobile" ? "max-w-[240px] mx-auto" : "w-full"}`}
                    style={{ minHeight: "260px" }}
                  >
                    {/* Decorative background visual inside mock */}
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#2a201010,transparent)] pointer-events-none" />

                    <div className="p-4 space-y-4 flex flex-col justify-between h-full min-h-[260px]">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-mono tracking-widest text-white/30">ANMOL.CO</span>
                          <span className="text-[9px] font-mono tracking-widest text-gold-500">● LIVE</span>
                        </div>
                        <div className={`h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent`} />
                      </div>

                      <div className="space-y-2 py-4">
                        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
                          {themeConfig[activeTheme].subtext}
                        </div>
                        <h3 className={`text-xl font-serif italic tracking-tight transition-all duration-300 ${themeConfig[activeTheme].accent}`}>
                          {themeConfig[activeTheme].text}
                        </h3>
                        <p className="text-[11px] text-white/60 font-light leading-relaxed">
                          Optimized conversion blueprints, customized grids, and lightning fast load speeds built exactly to specification.
                        </p>
                      </div>

                      <div className="flex justify-between items-center pt-2">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                          <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                          <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                        </div>
                        <button className={`px-3 py-1 rounded text-[10px] font-sans font-medium uppercase tracking-[0.15em] transition-all duration-300 border border-white/20 hover:border-white text-white ${themeConfig[activeTheme].button}`}>
                          Order Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Theme Switcher Bar */}
                <div className="p-3 bg-dark-obsidian/90 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Interactive Themes:</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setActiveTheme("gold")}
                      className={`px-2.5 py-1 text-[10px] font-mono rounded border transition-all ${activeTheme === "gold" ? "bg-gold-500/10 border-gold-400/40 text-gold-400" : "bg-dark-surface border-white/5 text-white/40 hover:text-white"}`}
                    >
                      Fashion
                    </button>
                    <button 
                      onClick={() => setActiveTheme("teal")}
                      className={`px-2.5 py-1 text-[10px] font-mono rounded border transition-all ${activeTheme === "teal" ? "bg-white/5 border-white/10 text-white/80" : "bg-dark-surface border-white/5 text-white/40 hover:text-white"}`}
                    >
                      Coaching
                    </button>
                    <button 
                      onClick={() => setActiveTheme("rose")}
                      className={`px-2.5 py-1 text-[10px] font-mono rounded border transition-all ${activeTheme === "rose" ? "bg-white/5 border-white/10 text-white/80" : "bg-dark-surface border-white/5 text-white/40 hover:text-white"}`}
                    >
                      Tech CMS
                    </button>
                  </div>
                </div>

              </div>

              {/* floating absolute note */}
              <div className="absolute -bottom-6 -right-3 bg-dark-card/90 border border-gray-800/80 px-3 py-1.5 rounded-lg text-[10px] font-mono text-gray-400 shadow-xl flex items-center gap-1.5 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>Click to test responsiveness!</span>
              </div>
            </motion.div>
          </Tilt3D>
        </div>

      </div>

      {/* Floating Scroll Indicator */}
      <div 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
        onClick={() => onNavigate("about")}
      >
        <span className="text-[9px] font-mono uppercase tracking-widest text-gray-500">Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-1 h-3 bg-gradient-to-b from-gold-500 to-teal-500 rounded-full"
        />
      </div>
    </section>
  );
}
