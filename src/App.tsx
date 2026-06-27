import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUp, FileText, Download } from "lucide-react";
import { RESUME_DATA } from "./types";

// Component imports
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import FunnelSandbox from "./components/FunnelSandbox";
import BriefProposal from "./components/BriefProposal";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("home");

  // Track window scroll progress and vertical position
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setShowScrollTop(window.scrollY > 400);

      // Simple active nav tracker based on element offsets
      const sections = ["home", "about", "experience", "projects", "sandbox", "proposal", "skills", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveNav(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Works" },
    { id: "sandbox", label: "Funnel Sandbox" },
    { id: "proposal", label: "Proposal Planner" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" }
  ];

  return (
    <div className="min-h-screen bg-dark-obsidian text-gray-300 antialiased font-sans selection:bg-gold-500/30 selection:text-white">
      
      {/* ── SCREEN PORTFOLIO VIEW ── */}
      <div className="print:hidden relative z-10">
        
        {/* Background Dot Pattern Overlay */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px] z-0" />

        {/* Dynamic Scroll Progress Bar */}
        <div 
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-500 via-neutral-500 to-gold-600 z-[100] transition-all"
          style={{ width: `${scrollProgress}%` }}
        />

        {/* Header Navigation */}
        <header className="fixed top-0 left-0 right-0 bg-dark-obsidian/90 backdrop-blur-md border-b border-white/10 z-50 transition-all">
          <div className="w-full max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            
            {/* Logo */}
            <div 
              onClick={() => handleNavigate("home")}
              className="flex items-center gap-4 cursor-pointer group"
              id="header-logo"
            >
              <div className="w-10 h-10 border border-white/20 group-hover:border-gold-500/80 transition-colors flex items-center justify-center font-serif italic font-bold text-white text-lg">
                AP
              </div>
              <div>
                <span className="font-serif italic font-bold text-white text-base tracking-wide block group-hover:text-gold-400 transition-colors">
                  Anmol Patial
                </span>
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-[0.2em] block">
                  Web Architect / Designer
                </span>
              </div>
            </div>

            {/* Desktop Navigation Link Toggles */}
            <nav className="hidden lg:flex items-center gap-8" id="desktop-nav">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`text-[10px] uppercase tracking-[0.2.5em] tracking-widest font-medium transition-colors cursor-pointer relative py-1 ${
                    activeNav === item.id ? "text-gold-400" : "text-white/60 hover:text-white"
                  }`}
                >
                  {item.label}
                  {activeNav === item.id && (
                    <motion.div 
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-gold-500"
                    />
                  )}
                </button>
              ))}
              
              <button
                onClick={() => handleNavigate("contact")}
                className="px-5 py-2 border border-white/10 hover:border-gold-500 text-white hover:text-gold-400 text-[10px] uppercase tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer"
              >
                Let&apos;s Talk
              </button>
            </nav>

            {/* Mobile Nav Trigger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-dark-surface border border-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              title="Toggle Menu"
              id="mobile-nav-toggle"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </header>

        {/* Mobile Navigation Drawer Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="fixed inset-x-0 top-[73px] bg-dark-obsidian/95 backdrop-blur-md border-b border-white/10 p-6 z-40 lg:hidden shadow-2xl flex flex-col gap-4"
              id="mobile-menu-drawer"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`py-3 text-left text-[11px] font-sans uppercase tracking-[0.2em] border-b border-white/5 last:border-b-0 cursor-pointer ${
                    activeNav === item.id ? "text-gold-400 font-bold" : "text-white/60 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <button
                onClick={() => handleNavigate("contact")}
                className="w-full py-3 mt-2 border border-gold-500/80 hover:bg-gold-500/10 text-gold-400 text-[11px] uppercase tracking-[0.25em] font-medium transition-all cursor-pointer text-center"
              >
                Hire Me Now
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Master Render sections */}
        <main className="pt-4">
          <Hero onNavigate={handleNavigate} />
          <About />
          <Experience />
          <Projects />
          <FunnelSandbox />
          <BriefProposal />
          <Skills />
          <Contact />
        </main>

        {/* Footer */}
        <footer className="py-12 bg-dark-obsidian border-t border-gray-900 text-center text-xs font-mono text-gray-500 space-y-4">
          <div className="flex justify-center gap-6">
            <button onClick={() => handleNavigate("home")} className="hover:text-white transition-colors cursor-pointer">Back to Top</button>
            <span className="text-gray-800">|</span>
            <a href={RESUME_DATA.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <span className="text-gray-800">|</span>
            <a href={RESUME_DATA.githubUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
          </div>
          <div>
            &copy; {new Date().getFullYear()} Anmol Patial. All rights reserved. Built with extreme craftsmanship.
          </div>
        </footer>

        {/* Floating Scroll to Top button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => handleNavigate("home")}
              className="fixed bottom-6 right-6 p-3 rounded-xl bg-dark-surface/90 hover:bg-gold-500 hover:text-dark-obsidian text-gold-400 border border-gray-800 hover:border-gold-500 transition-all shadow-2xl z-40 cursor-pointer"
              title="Scroll to Top"
              id="scroll-to-top-btn"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

      </div>

      {/* ── PRINT-ONLY TRADITIONAL RESUME LAYOUT ── */}
      {/* This is fully hidden in regular screen rendering but formats beautifully when printed */}
      <div className="hidden print:block bg-white text-black p-8 max-w-4xl mx-auto space-y-6">
        
        {/* Print Header */}
        <div className="flex justify-between items-start border-b-2 border-black pb-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">{RESUME_DATA.name}</h1>
            <h2 className="text-sm font-semibold tracking-wide text-gray-700 uppercase mt-1">{RESUME_DATA.title}</h2>
          </div>
          <div className="text-right text-xs space-y-1 text-gray-800">
            <div>✉ <a href={`mailto:${RESUME_DATA.email}`} className="underline">{RESUME_DATA.email}</a></div>
            <div>📞 {RESUME_DATA.phone}</div>
            <div>📍 {RESUME_DATA.location}</div>
            <div>🔗 <a href={RESUME_DATA.linkedinUrl} className="underline">{RESUME_DATA.linkedin}</a></div>
          </div>
        </div>

        {/* Print Summary */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1">Professional Summary</h3>
          <p className="text-xs text-gray-800 leading-relaxed font-sans">{RESUME_DATA.summary}</p>
        </div>

        {/* Print Experience */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1">Professional Experience</h3>
          
          <div className="space-y-2">
            <div className="flex justify-between items-baseline font-sans">
              <div>
                <span className="font-bold">{RESUME_DATA.experiences[0].company}</span>
                <span className="text-gray-700 font-light italic"> — {RESUME_DATA.experiences[0].role}</span>
              </div>
              <span className="text-xs text-gray-700">{RESUME_DATA.experiences[0].period}</span>
            </div>
            <div className="text-xs text-gray-600 pl-1">{RESUME_DATA.experiences[0].location}</div>
            
            <ul className="list-disc pl-5 text-xs text-gray-800 space-y-1.5 leading-relaxed">
              {RESUME_DATA.experiences[0].bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Print Technical Skills */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1">Technical Skills</h3>
          <table className="w-full text-xs text-gray-800">
            <tbody>
              <tr>
                <td className="font-bold w-32 py-1">Frontend</td>
                <td>HTML5, CSS3, Bootstrap, Tailwind CSS, Responsive Design</td>
              </tr>
              <tr>
                <td className="font-bold w-32 py-1">Platforms</td>
                <td>Shopify, Webflow, Wix, Kajabi LMS</td>
              </tr>
              <tr>
                <td className="font-bold w-32 py-1">Page Builders</td>
                <td>PageFly, ClickFunnels, Shogun Editor</td>
              </tr>
              <tr>
                <td className="font-bold w-32 py-1">Strategy & Design</td>
                <td>UX / UI Design Flow, Sales Funnel Architecture, A/B Testing, Wireframing</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Print Projects */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1">Selected Design Projects</h3>
          {RESUME_DATA.projects.map((proj) => (
            <div key={proj.id} className="space-y-1">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-xs">{proj.title}</span>
                <span className="text-[10px] font-mono text-gray-600">{proj.platform}</span>
              </div>
              <p className="text-xs text-gray-700 italic font-light">{proj.description}</p>
              <ul className="list-disc pl-5 text-[11px] text-gray-700 space-y-1">
                {proj.bullets.slice(0, 2).map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>

        {/* Print Education */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1">Education</h3>
          {RESUME_DATA.education.map((edu, idx) => (
            <div key={idx} className="flex justify-between items-baseline text-xs text-gray-800">
              <div>
                <span className="font-bold">{edu.degree}</span>
                <div className="text-gray-600 text-[11px]">{edu.school}</div>
              </div>
              <span className="text-gray-700 font-mono text-[11px]">{edu.period}</span>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
