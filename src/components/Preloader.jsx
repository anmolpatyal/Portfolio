import React, { useEffect, useRef, useState } from 'react';
import './preloader.css';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const complete = useRef(onComplete);
  complete.current = onComplete;

  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    let exitTimer;
    let minimumTimer;
    let deadlineTimer;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const image = document.querySelector('.hero-image');
    let imageDone;
    const imageReady = new Promise(resolve => {
      imageDone = resolve;
      if (!image || image.complete) resolve();
      else { image.addEventListener('load', resolve, { once: true }); image.addEventListener('error', resolve, { once: true }); }
    });
    const tasks = [imageReady, document.fonts?.ready ?? Promise.resolve()];
    const assets = Promise.allSettled(tasks.map(task => Promise.resolve(task).finally(() => {
      if (!cancelled) setProgress(Math.round(++loaded / tasks.length * 100));
    })));
    const minimum = new Promise(resolve => { minimumTimer = window.setTimeout(resolve, reduced ? 0 : 1300); });
    const deadline = new Promise(resolve => { deadlineTimer = window.setTimeout(resolve, 4500); });
    Promise.race([Promise.all([assets, minimum]), deadline]).then(() => {
      if (cancelled) return;
      setProgress(100);
      setLeaving(true);
      exitTimer = window.setTimeout(() => { if (!cancelled) complete.current(); }, reduced ? 0 : 850);
    });
    return () => {
      cancelled = true;
      clearTimeout(exitTimer); clearTimeout(minimumTimer); clearTimeout(deadlineTimer);
      image?.removeEventListener('load', imageDone); image?.removeEventListener('error', imageDone);
    };
  }, []);

  return <div className={`portfolio-loader ${leaving ? 'is-leaving' : ''}`} role="status" aria-live="polite" aria-label="Opening Anmol Patial’s portfolio">
    <div className="loader-top"><span>ANMOL PATIAL</span><span>DESIGN & DEVELOPMENT</span></div>
    <div className="loader-center"><span className="loader-kicker">A little design. A little code.</span><div className="loader-name" aria-hidden="true"><span>Anmol</span><i>✳</i><span>Patial</span></div><p>Welcome to my corner of the internet.</p></div>
    <div className="loader-bottom"><div className="loader-progress-meta"><span>{leaving ? 'Let’s take a look' : 'Getting things ready'} <span aria-hidden="true">↗</span></span><span aria-hidden="true">{String(progress).padStart(3, '0')}%</span></div><div className="loader-track" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div><div className="loader-footnote"><span>INDEPENDENT DESIGNER & DEVELOPER</span><span>BASED IN INDIA</span></div></div>
  </div>;
}
