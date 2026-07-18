import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2, Copy, Check, FileText } from "lucide-react";
import { RESUME_DATA } from "../types";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    budget: "$1k - $3k",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Copy-to-clipboard state helpers
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopy = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || RESUME_DATA.email;

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          budget: formState.budget,
          message: formState.message,
          _subject: `New Project Inquiry from ${formState.name}`
        })
      });

      if (response.ok) {
        setSubmitted(true);
        // Reset form input values
        setFormState({
          name: "",
          email: "",
          budget: "$1k - $3k",
          message: ""
        });
      } else {
        alert("There was an issue sending your message. Please try copying my email directly.");
      }
    } catch (error) {
      console.error("FormSubmit Error:", error);
      alert("There was an issue sending your message. Please try copying my email directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <section id="contact" className="py-24 bg-dark-obsidian relative overflow-hidden border-t border-white/10">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">05 — Connect Room</p>
          <h2 className="text-4xl md:text-5xl font-serif italic text-white tracking-tight leading-tight">
            Start Your Project
          </h2>
          <p className="text-sm text-white/50 font-sans font-light max-w-xl">
            Ready to deploy your customized Shopify store, click-funnel pipeline, or Webflow layout? Get in touch directly below.
          </p>
          <div className="h-[1px] w-24 bg-white/10" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl">
          
          {/* Left Block: Contact Details & Copy Utilities */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-xl font-serif italic text-white">Direct Coordinates</h3>
              <p className="text-xs text-white/50 font-sans font-light leading-relaxed">
                Feel free to copy my details to your clipboard or send a direct connection request on LinkedIn. I generally reply within 24 hours.
              </p>

              {/* Coordinates Stack */}
              <div className="space-y-4">
                
                {/* Email Copy Card */}
                <div className="p-4 border border-white/10 bg-dark-surface/20 flex items-center justify-between hover:border-white/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-gold-500 bg-dark-obsidian">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[9px] font-mono text-white/30 uppercase tracking-wider">Email Address</div>
                      <div className="text-xs font-mono text-white">{RESUME_DATA.email}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(RESUME_DATA.email, "email")}
                    className="p-2 border border-white/10 bg-dark-obsidian hover:bg-white/5 text-white/60 hover:text-white transition-all cursor-pointer"
                    title="Copy Email"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-gold-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Copy Card */}
                <div className="p-4 border border-white/10 bg-dark-surface/20 flex items-center justify-between hover:border-white/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-gold-500 bg-dark-obsidian">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[9px] font-mono text-white/30 uppercase tracking-wider">Phone Number</div>
                      <div className="text-xs font-mono text-white">{RESUME_DATA.phone}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(RESUME_DATA.phone, "phone")}
                    className="p-2 border border-white/10 bg-dark-obsidian hover:bg-white/5 text-white/60 hover:text-white transition-all cursor-pointer"
                    title="Copy Phone"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-gold-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location Display */}
                <div className="p-4 border border-white/5 bg-dark-surface/10 flex items-center gap-3">
                  <div className="w-10 h-10 border border-white/5 flex items-center justify-center text-white/40 bg-dark-obsidian">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] font-mono text-white/30 uppercase tracking-wider">Primary Location</div>
                    <div className="text-xs font-sans font-medium text-white">{RESUME_DATA.location}</div>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Link Actions & Resume Download */}
            <div className="space-y-4 pt-6 border-t border-white/10">
              
              <div className="flex gap-3">
                <a
                  href={RESUME_DATA.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 p-3 border border-white/10 bg-dark-surface/30 hover:border-white/30 text-center text-[10px] font-mono uppercase tracking-wider text-white/60 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Linkedin className="w-3.5 h-3.5 text-gold-500" />
                  LinkedIn
                </a>
                <a
                  href={RESUME_DATA.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 p-3 border border-white/10 bg-dark-surface/30 hover:border-white/30 text-center text-[10px] font-mono uppercase tracking-wider text-white/60 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Github className="w-3.5 h-3.5 text-gold-500" />
                  GitHub
                </a>
              </div>

              {/* Traditional print resume helper */}
              <button
                onClick={handlePrintResume}
                className="w-full p-3.5 border border-dashed border-white/10 hover:border-white/30 bg-dark-obsidian text-[10px] font-mono uppercase tracking-widest text-white/40 hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-gold-500" />
                Print Traditional Resume
              </button>

            </div>
          </div>          {/* Right Block: Simulated client message box */}
          <div className="lg:col-span-7">
            <div className="p-6 md:p-8 border border-white/10 bg-dark-surface/15 h-full">
              
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col justify-center items-center text-center p-8 space-y-4 min-h-[350px]"
                  >
                    <div className="w-14 h-14 border border-white/10 flex items-center justify-center text-gold-500 bg-dark-obsidian">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-serif italic text-white">Message Dispatched!</h3>
                      <p className="text-xs text-white/50 max-w-xs mx-auto leading-relaxed font-sans font-light">
                        Thank you for reaching out. Anmol Patial will review your budget and parameters and follow up shortly.
                      </p>
                    </div>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2 border border-white/10 bg-dark-obsidian text-[10px] font-mono uppercase tracking-wider text-white/40 hover:text-white transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleFormSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <h3 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] border-b border-white/10 pb-2">
                      Send a Direct Message
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-mono text-white/30 uppercase tracking-widest">Your Name</label>
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="e.g. John Doe"
                          className="w-full px-4 py-3 bg-dark-obsidian border border-white/10 text-xs text-white placeholder-white/20 focus:outline-none focus:border-gold-500 transition-all font-mono"
                        />
                      </div>
                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-mono text-white/30 uppercase tracking-widest">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 bg-dark-obsidian border border-white/10 text-xs text-white placeholder-white/20 focus:outline-none focus:border-gold-500 transition-all font-mono"
                        />
                      </div>
                    </div>

                    {/* Budget range selectors */}
                    <div className="space-y-2">
                      <label className="block text-[9px] font-mono text-white/30 uppercase tracking-widest">Estimated Budget Tier</label>
                      <div className="grid grid-cols-3 gap-2">
                        {["< $1k", "$1k - $3k", "$3k+"].map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setFormState({ ...formState, budget: tier })}
                            className={`py-2 border text-[10px] font-mono transition-all cursor-pointer ${
                              formState.budget === tier 
                                ? "bg-white/5 border-gold-400 text-gold-400" 
                                : "bg-dark-obsidian border-white/5 text-white/40 hover:text-white"
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-white/30 uppercase tracking-widest">Project Brief / Message</label>
                      <textarea
                        required
                        rows={4}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Detail your requirements (e.g., Shopify store migration, custom ClickFunnels landing page structure)..."
                        className="w-full px-4 py-3 bg-dark-obsidian border border-white/10 text-xs text-white placeholder-white/20 focus:outline-none focus:border-gold-500 transition-all font-sans resize-none leading-relaxed"
                      />
                    </div>

                    {/* Action */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-gold-500 hover:bg-gold-600 text-dark-obsidian font-mono uppercase tracking-[0.2em] font-medium text-[10px] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {isSubmitting ? "Dispatching..." : "Submit Project Message"}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
