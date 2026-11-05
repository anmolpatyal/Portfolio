import React, { useEffect, useRef, useState } from 'react';
import { projects } from '../data/portfolio.js';
import './hero-heading.css';

export default function HeroSection() {
  const hero = useRef(null);
  const name = useRef(null);
  const [previewIndex, setPreviewIndex] = useState(0);
  const lastPreviewPointer = useRef(null);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduced(media.matches);
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);
  useEffect(() => {
    const root = hero.current;
    const title = name.current;
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let target = .5;
    let current = .5;
    let frame = 0;
    let destroyed = false;
    let widths = [1, 1];
    let rowWidth = 1;
    let backgroundX = 0;
    let backgroundY = 0;
    let previousTime = 0;
    const draw = (time = performance.now()) => {
      frame = 0;
      if (destroyed) return;
      const delta = previousTime ? Math.min(time - previousTime, 50) : 16.67;
      previousTime = time;
      current = reduced ? .5 : current + (target - current) * (1 - Math.exp(-delta / 115));
      const firstShare = .28 + current * .24;
      const previewWidth = Math.min(rowWidth * .25, 300) * (1 - current * .12);
      title.style.setProperty('--first-width', `${firstShare * 100}%`);
      title.style.setProperty('--preview-width', `${previewWidth}px`);
      const gap = parseFloat(getComputedStyle(title).columnGap) || 0;
      const firstWidth = rowWidth * firstShare;
      const lastWidth = rowWidth - firstWidth - previewWidth - gap * 2;
      title.style.setProperty('--first-scale', Math.max(1, firstWidth - 5) / widths[0]);
      title.style.setProperty('--last-scale', Math.max(1, lastWidth - 5) / widths[1]);
      if (Math.abs(target - current) > .0001 && !reduced) frame = requestAnimationFrame(draw);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const measure = () => {
      // Untransformed DOM widths keep Goga's actual kerning and tracking.
      widths = [...title.querySelectorAll('.hero-word-text')].map(text => text.offsetWidth || 1);
      rowWidth = title.clientWidth;
      schedule();
    };
    const move = event => {
      if (reduced || !pointer.matches || event.pointerType !== 'mouse') return;
      const bounds = root.getBoundingClientRect();
      const nameBounds = title.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (event.clientX - nameBounds.left) / nameBounds.width));
      target = x;
      const last = lastPreviewPointer.current;
      if (!last || (Math.hypot(event.clientX - last.x, event.clientY - last.y) > 100 && event.timeStamp - last.time > 230)) {
        if (last) setPreviewIndex(index => (index + 1) % projects.length);
        lastPreviewPointer.current = { x: event.clientX, y: event.clientY, time: event.timeStamp };
      }
      backgroundX = (x - .5) * 20;
      backgroundY = ((event.clientY - bounds.top) / bounds.height - .5) * 14;
      root.style.setProperty('--mouse-x', `${backgroundX}px`);
      root.style.setProperty('--mouse-y', `${backgroundY}px`);
      root.style.setProperty('--light-x', `${x * 100}%`);
      root.style.setProperty('--light-y', `${(event.clientY - bounds.top) / bounds.height * 100}%`);
      schedule();
    };
    const reset = () => { root.style.setProperty('--mouse-x', '0px'); root.style.setProperty('--mouse-y', '0px'); };
    const resize = new ResizeObserver(measure);
    resize.observe(title);
    measure();
    document.fonts.ready.then(() => { if (!destroyed) measure(); });
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerleave', reset);
    return () => { destroyed = true; cancelAnimationFrame(frame); resize.disconnect(); root.removeEventListener('pointermove', move); root.removeEventListener('pointerleave', reset); };
  }, [reduced]);

  return <section className="hero" id="home" aria-label="Banner" ref={hero}>
    <img className="hero-image" src="/images/anmol-portrait.jpeg" alt="Anmol Patial with mountains in the background" fetchPriority="high" />
    <div className="hero-shade" /><div className="hero-mouse-light" aria-hidden="true" />
    <div className="hero-intro"><h1>Web design &<br />digital experiences.</h1></div>
    <div className="hero-name reference-hero-name" ref={name} aria-label="Anmol Patial">
      <span className="name-first" aria-hidden="true"><span className="hero-word-text">Anmol</span></span>
      <a className="hero-inline-preview" href="/#work" aria-label="Explore my selected work"><span className="hero-inline-slides">{projects.map((project, index) => <img className={previewIndex === index ? 'is-current' : ''} key={project.name} src={project.image} alt="" width="1440" height="1000" />)}</span><span className="hero-preview-label">View work ↗</span></a>
      <span className="name-last" aria-hidden="true"><span className="hero-word-text">Patial</span></span>
    </div>
    <p className="hero-role">Independent designer & React developer</p>
    <div className="hero-foot"><span>Based in India. Creating everywhere.</span><a href="#intro">A little further down <span aria-hidden="true">↓</span></a><span className="available"><i /> Open for projects</span></div>
  </section>;
}
