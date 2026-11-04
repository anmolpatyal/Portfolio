import { useEffect } from 'react';

const clamp = value => Math.max(0, Math.min(1, value));

export default function useSectionTransitions(enabled) {
  useEffect(() => {
    if (!enabled) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sections = [...document.querySelectorAll('#main > section, #main > .about-page > section, footer.video-footer')].map(element => ({
      element,
      pinned: element.matches('.scroll-intro, .approach-section'),
      shift: 0,
    }));
    let frame = 0;
    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      // Read all geometry before writing styles to avoid layout thrashing.
      const positions = sections.map(item => ({ ...item, rect: item.element.getBoundingClientRect() }));
      positions.forEach(({ element, pinned, shift, rect }, index) => {
        const top = rect.top - shift;
        const bottom = top + rect.height;
        const enter = clamp((viewport - top) / (viewport * .55));
        const exit = clamp((viewport * .35 - bottom) / (viewport * .35));
        const noMotion = media.matches || element.contains(document.activeElement);
        const nextShift = noMotion || pinned ? 0 : (1 - enter) * 45 - exit * 25;
        element.dataset.scrollTransition = pinned ? 'pinned' : 'flow';
        element.style.setProperty('--scene-opacity', noMotion ? '1' : String(.35 + enter * .65 - exit * .18));
        element.style.setProperty('--scene-shift', `${nextShift}px`);
        sections[index].shift = nextShift;
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('focusin', schedule);
    document.addEventListener('focusout', schedule);
    media.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('focusin', schedule);
      document.removeEventListener('focusout', schedule);
      media.removeEventListener('change', schedule);
      sections.forEach(({ element }) => {
        delete element.dataset.scrollTransition;
        element.style.removeProperty('--scene-opacity');
        element.style.removeProperty('--scene-shift');
      });
    };
  }, [enabled]);
}
