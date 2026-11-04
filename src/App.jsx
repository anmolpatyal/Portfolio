import React, { useEffect, useRef, useState } from 'react';

import { email } from './data/portfolio.js';
import Arrow from './components/Arrow.jsx';
import HeroSection from './components/HeroSection.jsx';
import IntroSection from './components/IntroSection.jsx';
import WorkSection from './components/WorkSection.jsx';
import PlatformsSection from './components/PlatformsSection.jsx';
import ApproachSection from './components/ApproachSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Preloader from './components/Preloader.jsx';
import VideoFooter from './components/VideoFooter.jsx';
import AboutPage from './components/AboutPage.jsx';
import useSectionTransitions from './hooks/useSectionTransitions.js';

export default function App() {
  const isAbout = window.location.pathname.replace(/\/$/, '') === '/about';
  useEffect(() => {
    document.title = isAbout ? 'About Anmol Patial — Designer & Developer' : 'Anmol Patial — Designer & React Developer';
  }, [isAbout]);
  const [loading, setLoading] = useState(true);
  useSectionTransitions(!loading);
  const [project, setProject] = useState(null);
  const [copied, setCopied] = useState(false);
  const dialog = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (project) dialog.current.showModal();
    document.body.style.overflow = loading || project ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [project, loading]);
  function closeProject() { dialog.current.close(); setProject(null); trigger.current?.focus(); }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2200); }
    catch { window.location.href = `mailto:${email}`; }
  }
  return <>
    {loading && <Preloader onComplete={() => setLoading(false)} />}
    <div className={`portfolio-shell ${loading ? 'is-loading' : 'is-ready'}`} inert={loading ? '' : undefined}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={`navigation ${isAbout ? 'about-navigation' : ''}`}>
      <a href="/" className="nav-name">Anmol<span />Patial</a>
      <nav aria-label="Main navigation"><a href="/about" aria-current={isAbout ? 'page' : undefined}>About</a><a href="/#platforms">Toolkit</a><a href="/" className="monogram" aria-label="Home">ap<span>✳</span></a><a href="/#work">Work</a></nav>
      <a className="nav-contact" href="/#contact">Let’s talk <Arrow /></a>
    </header>
    <main id="main">
      {isAbout ? <AboutPage /> : <>
      <HeroSection />
      <IntroSection />
      <PlatformsSection />
      <WorkSection onOpenProject={(item, element) => { trigger.current = element; setProject(item); }} />
      <ApproachSection />
      <ContactSection copied={copied} onCopyEmail={copyEmail} />
      </>}
    </main>
    <VideoFooter />
    <dialog ref={dialog} className="project-dialog" onCancel={event => { event.preventDefault(); closeProject(); }} onClick={event => { if (event.target === event.currentTarget) closeProject(); }} aria-labelledby="project-title">{project && <><button className="dialog-close" onClick={closeProject} aria-label="Close project">✕</button><div className={`dialog-art project-art live-project-art ${project.color}`}><img src={project.image} alt={`${project.name} website screenshot`} /></div><div className="dialog-copy"><span className="section-label">Live project / {project.category}</span><h2 id="project-title">{project.name}</h2><p>{project.description}</p><a className="live-website-link" href={project.url} target="_blank" rel="noopener noreferrer">Visit live website <Arrow /></a><a href={`mailto:${email}?subject=${encodeURIComponent(`Let's create something like ${project.name}`)}`} className="text-link">Have a similar project? Let’s talk <Arrow /></a></div></>}</dialog>
    </div>
  </>;
}

