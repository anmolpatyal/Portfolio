import React from 'react';

export default function SectionMarker({ number, title }) {
  return <div className="section-marker"><span>{number} / {title}</span><a href="#home" aria-label="Back to top">ANMOL PATIAL <span aria-hidden="true">↗</span></a></div>;
}
