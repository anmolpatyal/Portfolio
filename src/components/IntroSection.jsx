import React, { useEffect, useRef } from 'react';
import SectionMarker from './SectionMarker.jsx';

export default function IntroSection() {
  const section = useRef(null);
  useEffect(() => {
    const element = section.current;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lines = [...element.querySelectorAll('.intro-line')];
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (viewport * .9 - rect.top) / (viewport * .8)));
      const travel = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - viewport)));
      lines.forEach((line, index) => {
        const amount = media.matches ? 1 : Math.max(0, Math.min(1, (progress - index * .18) / .48));
        line.style.setProperty('--line-progress', amount);
      });
      element.style.setProperty('--intro-progress', media.matches ? 1 : progress);
      element.style.setProperty('--intro-travel', media.matches ? 0 : travel);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    media.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      media.removeEventListener('change', schedule);
    };
  }, []);

  return <section ref={section} className="intro-section section-pad scroll-intro" id="intro" aria-label="Introduction">
    <SectionMarker number="01" title="Introduction" />
    <div className="intro-scene">
    <div className="section-label reveal">● &nbsp; Good design. Real purpose.</div>
    <h2 className="intro-title" aria-label="Making people click and scroll with a little feeling.">
      <span className="intro-line" aria-hidden="true"><span className="intro-line-content">Making people</span></span>
      <span className="intro-line"><span className="intro-line-content"><a href="#work" className="click-word" aria-label="Curious? Explore selected work"><span className="click-label" aria-hidden="true">click</span><span className="click-curious" aria-hidden="true">A little<br />curious?</span><svg viewBox="0 0 64 72" aria-hidden="true"><path d="M8 4v52l14-13 12 24 12-6-12-22 20-3Z" /></svg></a><span aria-hidden="true"> & <span className="scroll-word">scro<span className="scroll-stem">l</span><span className="scroll-stem second-stem">l</span><span className="intro-scroll-arrow">↓</span></span></span></span></span>
      <span className="intro-line" aria-hidden="true"><span className="intro-line-content">with a little <em>feeling.</em></span></span>
    </h2>
    <div className="intro-bottom reveal"><span className="asterisk" aria-hidden="true">✳</span><p>I’m Anmol. I bring together design and development to create websites that look good, feel right, and work beautifully.</p><a href="#work" className="circle-link" aria-label="Explore my work">↓</a></div>
    <span className="floating-orb orb-one" aria-hidden="true" /><span className="floating-orb orb-two" aria-hidden="true" />
    </div>
  </section>;
}
