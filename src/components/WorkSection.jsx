import React, { useEffect, useRef, useState } from 'react';
import Arrow from './Arrow.jsx';
import SectionMarker from './SectionMarker.jsx';
import { projects } from '../data/portfolio.js';
import './work-folder.css';

export default function WorkSection({ onOpenProject }) {
  const [hovering, setHovering] = useState(false);
  const [scrollOpen, setScrollOpen] = useState(false);
  const section = useRef(null);
  const scene = useRef(null);
  const list = useRef(null);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const bounds = scene.current.getBoundingClientRect();
      const spread = media.matches ? 0 : Math.max(0, Math.min(1, (viewport * .22 - bounds.top) / Math.max(180, bounds.height * .5)));
      section.current.style.setProperty('--folder-scroll-spread', spread);
      setScrollOpen(bounds.bottom < viewport * .8);
      section.current.querySelectorAll('.folder-project').forEach(card => {
        const rect = card.getBoundingClientRect();
        const progress = media.matches ? 1 : Math.max(0, Math.min(1, (viewport * .97 - rect.top) / (viewport * .4)));
        card.style.setProperty('--project-progress', progress);
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    media.addEventListener('change', schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); media.removeEventListener('change', schedule); };
  }, []);
  function exploreProjects() {
    list.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  return <section ref={section} className={`work-section section-pad folder-work-section scroll-folder-work ${hovering || scrollOpen ? 'folder-is-open' : ''} ${hovering ? 'folder-is-hovered' : ''}`} id="work" aria-label="Selected work">
    <SectionMarker number="03" title="Selected work" />
    <div className="folder-scene reveal" ref={scene}>
      <span className="folder-background-word" aria-hidden="true">Work</span>
      <p className="folder-intro">A few things I’ve been working on.</p>
      <button className="work-folder" type="button" aria-label="Scroll to all projects" aria-controls="folder-projects" onClick={exploreProjects} onPointerEnter={event => { if (event.pointerType === 'mouse') setHovering(true); }} onPointerLeave={() => setHovering(false)} onFocus={() => setHovering(true)} onBlur={() => setHovering(false)}>
        <span className="folder-back" aria-hidden="true" />
        <span className="folder-file-stack" aria-hidden="true">{projects.map((project, index) => <span className="folder-file" key={project.name} style={{ '--file-index': index }}><img src={project.image} alt="" width="840" height="540" /><span>{project.name}</span></span>)}</span>
        <span className="folder-front"><span className="folder-tag">Portfolio / {String(projects.length).padStart(2, '0')}</span><span className="folder-monogram" aria-hidden="true">ap.</span><span className="folder-open-icon" aria-hidden="true"><Arrow /></span><span className="folder-front-label">Open my work <span aria-hidden="true">↗</span></span></span>
      </button>
      <p className="folder-hint">Hover for a peek. Scroll to see the whole story. ↓</p>
    </div>
    <div className="folder-drawer" id="folder-projects" ref={list}>
      <div className="folder-drawer-clip">
        <div className="folder-drawer-heading reveal"><div><span className="section-label">OUT OF THE FOLDER</span><h2>Selected work<span> ({String(projects.length).padStart(2, '0')})</span></h2></div><span className="folder-scroll-note">KEEP SCROLLING ↓</span></div>
        <div className="folder-projects" aria-label="Project list">
          {projects.map((project, index) => <button key={project.name} type="button" className="folder-project" style={{ '--project-index': index, '--project-direction': index % 2 === 0 ? -1 : 1 }} onClick={event => onOpenProject(project, event.currentTarget)}>
            <div className={`folder-project-image ${project.color}`}><img src={project.image} alt={`${project.name} website`} loading="lazy" width="840" height="540" /></div>
            <div className="folder-project-details"><span className="folder-project-number">0{index + 1} / LIVE WEBSITE</span><h3>{project.name}</h3><p>{project.category}</p><span className="folder-project-description">{project.description}</span><span className="folder-project-link">Explore project <Arrow /></span></div>
          </button>)}
        </div>
        <p className="folder-project-note">Personal websites / Website, product & commerce.</p>
      </div>
    </div>
  </section>;
}

