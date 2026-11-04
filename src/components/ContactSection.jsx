import React from 'react';
import Arrow from './Arrow.jsx';
import SectionMarker from './SectionMarker.jsx';
import { email } from '../data/portfolio.js';
import './contact.css';

export default function ContactSection({ copied, onCopyEmail }) {
  return <section className="contact-section section-pad contact-redesigned" id="contact" aria-labelledby="contact-title">
    <SectionMarker number="05" title="Start a conversation" />
    <div className="contact-intro-row reveal"><span className="contact-kicker">HAVE SOMETHING IN MIND?</span><span className="contact-availability"><i aria-hidden="true" /> Available for select projects</span></div>
    <div className="contact-editorial-grid reveal">
      <h2 id="contact-title">Let’s make<br />something<br /><em>worth a click.</em></h2>
      <div className="contact-invitation"><a className="contact-send-circle" href={`mailto:${email}`} aria-label="Email Anmol to discuss a project"><Arrow /></a><p>A new website. A fresh direction.<br />Or an idea you want to talk through.</p><span>Tell me what you’re thinking.</span></div>
    </div>
    <div className="contact-email-band reveal"><div className="contact-email-content"><span className="contact-email-label">DROP ME A LINE</span><a href={`mailto:${email}`} className="contact-address">{email}<Arrow /></a></div><button type="button" onClick={onCopyEmail} className={`contact-copy ${copied ? 'is-copied' : ''}`} aria-label={copied ? 'Email copied' : 'Copy email address'}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">{copied ? <path d="m5 12 4 4L19 6" /> : <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" /></>}</svg><span aria-live="polite">{copied ? 'Copied!' : 'Copy email'}</span></button></div>
    <div className="contact-bottom-row"><span>Based in India. Working everywhere.</span><a href="#home">Back to top <span aria-hidden="true">↑</span></a></div>
  </section>;
}

