import React, { useState } from 'react';
import SectionMarker from './SectionMarker.jsx';
import './platforms.css';

const tools = [
  { name: 'HTML', icon: 'html', color: '#dd6747' },
  { name: 'CSS', icon: 'css', color: '#467ac0' },
  { name: 'Bootstrap', icon: 'bootstrap', color: '#8662b2' },
  { name: 'React', icon: 'react', color: '#458c9c' },
  { name: 'Shopify', icon: 'shopify', color: '#739153' },
  { name: 'Webflow', icon: 'webflow', color: '#4965ce' },
  { name: 'Wix', icon: 'wix', color: '#4a4844' },
  { name: 'HubSpot', icon: 'hubspot', color: '#d5805d' },
  { name: 'ClickFunnels', icon: 'funnel', color: '#657b9b' },
];

function ToolLogo({ icon }) {
  if (icon === 'react') return <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6"><ellipse cx="20" cy="20" rx="18" ry="7" /><ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(60 20 20)" /><ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(120 20 20)" /><circle cx="20" cy="20" r="3" fill="currentColor" stroke="none" /></svg>;
  if (icon === 'html' || icon === 'css') return <svg viewBox="0 0 40 40"><path d="M5 3h30l-3 31-12 4-12-4Z" fill="currentColor" /><path d={icon === 'html' ? 'M12 10h17l-.5 5h-11l.5 4h10l-1 10-7 2-7-2-.5-6h5l.2 3 2.3.6 2.5-.7.3-3H12.5Z' : 'M12 10h17l-.5 5-9 4h8.5l-1 10-7 2-7-2-.5-6h5l.2 3 2.3.6 2.5-.7.3-3H13l-.5-4 9-4h-10Z'} fill="#faf6ef" /></svg>;
  if (icon === 'bootstrap') return <svg viewBox="0 0 40 40"><rect x="3" y="4" width="34" height="32" rx="8" fill="currentColor" /><text x="20" y="29" textAnchor="middle" fontFamily="Arial" fontSize="27" fill="#faf6ef">B</text></svg>;
  if (icon === 'shopify') return <svg viewBox="0 0 40 40" fill="none"><path d="M9 11 31 8l4 28-29 1Z" fill="currentColor" /><path d="M14 13c-1-15 13-14 12-2" stroke="currentColor" strokeWidth="2.5" /><text x="19" y="30" textAnchor="middle" fontFamily="Georgia" fontStyle="italic" fontSize="24" fill="#faf6ef">S</text></svg>;
  if (icon === 'webflow') return <svg viewBox="0 0 40 40" fill="currentColor"><path d="M2 11h9l-1 14 8-14h8l-1 14 7-14h8L24 33h-9l1-12-7 12H1Z" /></svg>;
  if (icon === 'hubspot') return <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 9 16 14M26 7v12M26 27l-12 9M26 23h9" /><circle cx="8" cy="8" r="4" fill="currentColor" stroke="none" /><circle cx="26" cy="5" r="3" fill="currentColor" stroke="none" /><circle cx="26" cy="23" r="7" /><circle cx="12" cy="36" r="3" fill="currentColor" stroke="none" /></svg>;
  if (icon === 'funnel') return <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round"><path d="M4 7h32L24 22v11l-8 4V22Z" /><path d="M11 13h18" /></svg>;
  return <svg viewBox="0 0 48 40"><text x="24" y="28" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="26" letterSpacing="-3" fill="currentColor">WiX</text></svg>;
}

export default function PlatformsSection() {
  const [paused, setPaused] = useState(false);
  return <section className={`platforms-section section-pad compact-toolkit ${paused ? 'tools-paused' : ''}`} id="platforms" aria-labelledby="platforms-title">
    <SectionMarker number="02" title="The toolkit" />
    <div className="compact-toolkit-heading reveal"><div><p>FROM CODE TO COMMERCE</p><h2 id="platforms-title">Tools I <em>build with.</em></h2></div><button type="button" className="compact-tools-pause" aria-pressed={paused} onClick={() => setPaused(value => !value)} aria-label={paused ? 'Resume tool logos animation' : 'Pause tool logos animation'}>{paused ? '▶' : 'Ⅱ'}</button></div>
    <div className="logo-marquee reveal"><div className="logo-marquee-track">{[false, true].map(duplicate => <div className="logo-marquee-group" key={String(duplicate)} aria-hidden={duplicate ? true : undefined}>{tools.map(tool => <div className="logo-marquee-item" key={tool.name} style={{ '--tool-color': tool.color }}><span className="logo-marquee-symbol" aria-hidden="true"><ToolLogo icon={tool.icon} /></span><span>{tool.name}</span><i aria-hidden="true">✳</i></div>)}</div>)}</div></div>
    <div className="compact-toolkit-footer"><span>Different platforms. The same care.</span><a href="#contact">Have a project in mind? ↗</a></div>
  </section>;
}

