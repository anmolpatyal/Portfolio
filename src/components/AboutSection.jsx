import React from 'react';
import Arrow from './Arrow.jsx';
import SectionMarker from './SectionMarker.jsx';
import { projects, services, email } from '../data/portfolio.js';

export default function AboutSection() {
  return (<section className="about-section section-pad" id="about" aria-label="About Anmol">
        <SectionMarker number="05" title="About me" /><div className="about-graphic reveal" aria-hidden="true"><span className="about-orbit" /><span className="about-flower">✳</span><span className="graphic-caption">CURIOUS BY NATURE.<br />CREATIVE BY CHOICE.</span><span className="graphic-sign">ap.</span></div><div className="about-copy reveal"><div className="section-label">The person behind the pixels</div><h2>Good design<br />takes <em>care.</em><br />I bring plenty.</h2><p>Hey, I’m Anmol Patial, a web designer and developer based in India. I love turning a blank canvas into something that feels unmistakably yours.</p><p>From the first sketch to the final interaction, I connect clear thinking with a love for the craft. Every layout, every line of code, every small detail has a reason.</p><div className="tools"><span>MY EVERYDAY TOOLKIT</span><p>React · HTML · CSS · Bootstrap · Shopify · WordPress · Wix · HubSpot · ClickFunnels</p></div><a href="#contact" className="text-link">Let’s get to know each other <Arrow /></a></div></section>);
}

