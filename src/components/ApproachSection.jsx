import React, { useEffect, useRef } from 'react';
import './approach.css';

const points = [
  'I start with your business, your audience, and what the website needs to do.',
  'I connect the visual design with the build, so the details carry through.',
  'I make the experience work across screens, from the first visit to the final click.',
];
const clamp = value => Math.max(0, Math.min(1, value));

export default function ApproachSection() {
  const section = useRef(null);
  useEffect(() => {
    const element = section.current;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = clamp(-rect.top / Math.max(1, rect.height - viewport));
      // First screen: bring the side headings together. The remaining three
      // screens transition to the next heading, reveal the points, then hold.
      const arrival = clamp((viewport * .85 - rect.top) / (viewport * .75));
      const entrance = clamp(arrival * .25 + clamp(progress / .25) * .75);
      const step = clamp((progress - .32) / .24);
      element.style.setProperty('--approach-enter', media.matches ? 1 : entrance);
      element.style.setProperty('--approach-step', media.matches ? 1 : step);
      element.style.setProperty('--approach-travel', media.matches ? 0 : progress);
      element.querySelectorAll('.approach-point').forEach((point, index) => {
        point.style.setProperty('--point-enter', media.matches ? 1 : clamp((progress - .51 - index * .075) / .14));
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    media.addEventListener('change', schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); media.removeEventListener('change', schedule); };
  }, []);

  return <section ref={section} className="approach-section section-pad" id="approach" aria-label="How I approach your project">
    <div className="approach-stage">
      <img className="approach-photo" src="/images/anmol-portrait.jpeg" alt="Anmol on a mountain terrace" width="4284" height="5712" loading="lazy" />
      <div className="approach-shade" aria-hidden="true" />
      <div className="approach-edge-glow" aria-hidden="true" />
      <div className="approach-stage-top"><span>04 / HOW I WORK</span><span>ANMOL PATIAL</span></div>
      <div className="approach-statement"><h2><span className="approach-line-left">Good websites</span><span className="approach-line-right">take care.</span></h2><p>And I care about the details.</p></div>
      <div className="approach-details"><p className="approach-details-kicker">What you can expect when we work together</p><h3>Clear thinking.<br /><span>Careful execution.</span></h3><ul>{points.map((point, index) => <li className="approach-point" key={point}><span aria-hidden="true">✓</span><p>{point}</p><small>0{index + 1}</small></li>)}</ul></div>
      <div className="approach-stage-bottom"><span>DESIGN + DEVELOPMENT</span><div className="approach-progress" aria-hidden="true"><span /></div><span>SCROLL TO EXPLORE ↓</span></div>
    </div>
  </section>;
}

