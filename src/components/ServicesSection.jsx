import React from 'react';
import Arrow from './Arrow.jsx';
import SectionMarker from './SectionMarker.jsx';
import { projects } from '../data/portfolio.js';

export default function ServicesSection({ onOpenProject }) {
  return (<section className="services-section section-pad" id="services" aria-label="Services">
        <SectionMarker number="02" title="Services" />
        <div className="service-showcase-heading reveal">
          <div className="section-label">Designed to make an impression</div>
          <h2 className="section-title">Websites &<br />digital products.</h2>
          <p>Thoughtful design. Fluid interactions.<br />Built to turn visitors into connections.</p>
        </div>
        <div className="service-gallery reveal" aria-label="Explore live projects">
          {projects.map((item, index) => <button className="service-preview" style={{ '--card-index': index }} key={item.name} onClick={event => onOpenProject(item, event.currentTarget)} aria-label={`View ${item.name} website`}>
            <div className={`service-preview-visual ${item.color}`}><img src={item.image} alt={`${item.name} ${item.category.toLowerCase()} website preview`} loading="lazy" width="840" height="540" /><span className="service-preview-action">View project <Arrow /></span></div>
            <div className="service-preview-meta"><div><h3>{item.name}</h3><p>{item.category}</p></div><Arrow /></div>
          </button>)}
        </div>
        <p className="service-concept-note">Selected live websites / Shopify, marketing & digital agencies</p>
      </section>);
}

