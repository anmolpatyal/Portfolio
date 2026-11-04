import React, { useEffect, useRef, useState } from 'react';
import Arrow from './Arrow.jsx';
import { email } from '../data/portfolio.js';
import './video-footer.css';

export default function VideoFooter() {
  const footer = useRef(null);
  const video = useRef(null);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setPaused(media.matches);
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);
  useEffect(() => {
    const player = video.current;
    if (!player || failed) return;
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !paused) player.play().catch(() => setPaused(true));
      else player.pause();
    }, { threshold: .12 });
    observer.observe(footer.current);
    return () => { observer.disconnect(); player.pause(); };
  }, [paused, failed]);

  return <footer ref={footer} className="video-footer" id="footer" aria-label="Anmol Patial portfolio footer">
    {!failed && <video ref={video} className="footer-film" src="/videos/desk-animation.mp4" poster="/images/footer-poster.jpg" muted loop playsInline preload="none" aria-hidden="true" onError={() => setFailed(true)} />}
    <div className="footer-film-shade" aria-hidden="true" />
    <div className="footer-film-glow" aria-hidden="true" />
    <div className="film-footer-top"><a href="/" className="film-footer-brand">Anmol <span>•</span> Patial</a><nav aria-label="Footer navigation"><a href="/#work">Work</a><a href="/#platforms">Toolkit</a><a href={`mailto:${email}`}>Email <Arrow /></a></nav></div>
    <div className="film-footer-note"><span>A LITTLE DESIGN.<br />A LITTLE CODE.</span><p>See you on<br /><em>the next project.</em></p></div>
    <div className="film-footer-tools"><span>THIS PORTFOLIO RUNS ON</span><ul><li>React</li><li>Vite</li><li>CSS animations</li><li>Made with care.</li></ul></div>
    <a href="/" className="film-footer-name" aria-label="Anmol Patial, back to top"><span>Anmol</span><span className="film-name-star" aria-hidden="true">✳</span><span>Patial</span></a>
    <div className="film-footer-bottom"><span>Independent designer & developer <i>© {new Date().getFullYear()}</i></span><a href={`mailto:${email}`}>Let’s make something <Arrow /></a><button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play footer animation' : 'Pause footer animation'} aria-pressed={paused} disabled={failed}>{failed ? 'Video unavailable' : paused ? '▶ Play film' : 'Ⅱ Pause film'}</button></div>
  </footer>;
}

