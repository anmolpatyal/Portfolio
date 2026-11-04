import React from 'react';
import Arrow from './Arrow.jsx';
import { email, projects } from '../data/portfolio.js';
import './about-page.css';

const process = [
  ['01', 'Listen first.', 'We talk about your business, your audience, and what you need the website to do. Then we agree on the direction.'],
  ['02', 'Make it feel right.', 'I work through the layout, typography, and visual details to give your website a clear personality.'],
  ['03', 'Bring it to life.', 'I build the responsive pages, connect the interactions, and check the experience across screen sizes.'],
];

export default function AboutPage() {
  return <div className="about-page" id="about-top">
    <section className="about-page-hero" aria-labelledby="about-page-title">
      <div className="about-page-eyebrow reveal"><span>THE PERSON BEHIND THE PIXELS</span><span>INDIA / WORKING EVERYWHERE</span></div>
      <h1 className="reveal" id="about-page-title">A designer’s eye.<br />A developer’s <em>mind.</em><span aria-hidden="true">✳</span></h1>
      <div className="about-intro-layout">
        <div className="about-portrait-wrap reveal"><div className="about-portrait-frame"><img src="/images/anmol-portrait.jpeg" alt="Anmol Patial on a terrace overlooking the mountains" width="4284" height="5712" fetchPriority="high" /><span className="about-photo-caption">ANMOL PATIAL / OFF SCREEN</span></div><span className="about-photo-sticker" aria-hidden="true">a little<br /><em>curiosity.</em> ↗</span></div>
        <div className="about-personal-copy reveal"><span className="about-small-label">HEY, I’M ANMOL.</span><h2>I like making<br />things <em>click.</em></h2><p>I’m Anmol Patial, a web designer and developer based in India. I turn ideas into websites that feel like the people and businesses behind them.</p><p>I enjoy both sides of the process: finding the right visual direction, then figuring out how to make it work in the browser. The layout, the motion, the small interactions — that’s where I like to spend my time.</p><p>Sometimes that means a custom React build. Sometimes it’s a Shopify store or a Webflow website. The tool changes with the project; the attention stays the same.</p><a className="about-inline-link" href={`mailto:${email}`}>Tell me what you’re working on <Arrow /></a></div>
      </div>
    </section>

    <section className="about-principles" aria-labelledby="about-principles-title"><div className="about-principles-heading reveal"><span className="about-small-label">THE WAY I SEE IT</span><h2 id="about-principles-title">A website should feel good.<br /><em>And do its job.</em></h2></div><div className="about-principles-grid"><article className="reveal"><span>01 / CLARITY</span><h3>Make the next<br />step obvious.</h3><p>Clear structure, readable content, and a simple path through the page.</p></article><article className="reveal"><span>02 / CHARACTER</span><h3>Give it a little<br />personality.</h3><p>A visual style that fits your business, with motion where it adds something.</p></article><article className="reveal"><span>03 / CARE</span><h3>Remember the<br />small screens.</h3><p>The details matter on a phone just as much as they do on a desktop.</p></article></div></section>

    <section className="about-process" aria-labelledby="about-process-title"><div className="about-process-intro reveal"><span className="about-small-label">FROM CONVERSATION TO WEBSITE</span><h2 id="about-process-title">Here’s how<br />we get <em>there.</em></h2><p>No mystery. Just a clear direction,<br />a bit of back-and-forth, and careful work.</p><a href="/#platforms" className="about-inline-link">Explore my toolkit <Arrow /></a></div><div className="about-process-list">{process.map(([number, title, copy]) => <article className="reveal" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div><Arrow /></article>)}</div></section>

    <section className="about-projects" aria-labelledby="about-projects-title"><div className="about-projects-heading reveal"><div><span className="about-small-label">SOME RECENT WORK</span><h2 id="about-projects-title">Less about me.<br /><em>More of the work.</em></h2></div><a className="about-inline-link" href="/#work">Explore the portfolio <Arrow /></a></div><div className="about-project-links">{projects.map(project => <a className="reveal" href={project.url} target="_blank" rel="noopener noreferrer" key={project.name}><div><img src={project.image} alt={`${project.name} website preview`} loading="lazy" width="1440" height="1000" /></div><h3>{project.name}<Arrow /></h3><span>{project.category}</span></a>)}</div></section>

    <section className="about-page-cta reveal"><span className="about-small-label">ENOUGH ABOUT ME. WHAT ABOUT YOU?</span><h2>Have a good idea?<br /><em>Let’s talk it through.</em></h2><a href={`mailto:${email}`}>Start a conversation <Arrow /></a><span className="about-cta-star" aria-hidden="true">✳</span></section>
  </div>;
}
