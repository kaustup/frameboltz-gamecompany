import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReduced } from '../lib/gsapSetup.js';

export default function Loader({ onDone }) {
  const root = useRef(null);
  const num = useRef(null);
  const pct = useRef(null);
  const fill = useRef(null);
  const label = useRef(null);

  useLayoutEffect(() => {
    if (prefersReduced()) {
      onDone?.();
      return;
    }
    let done = false;
    const finish = () => { if (!done) { done = true; onDone?.(); } };
    const fallback = setTimeout(finish, 4500);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const ctx = gsap.context(() => {
      const words = ['HOLD TIGHT', 'LOADING ASSETS', 'ALMOST READY'];
      const counter = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          clearTimeout(fallback);
          // panels lift away in a stagger; the container itself stays put
          // so the two transforms never compound into a double-speed exit
          gsap.to(root.current.querySelectorAll('.sh-panel'), {
            yPercent: -101,
            duration: 0.75,
            ease: 'power4.inOut',
            stagger: 0.06,
            onComplete: finish,
          });
          gsap.to(root.current.querySelectorAll('.loader-hud-row, .loader-mid'), {
            autoAlpha: 0, y: -16, duration: 0.3, ease: 'power2.in',
          });
        },
      });
      tl.to(counter, {
        v: 100,
        duration: 1.15,
        ease: 'power2.inOut',
        onUpdate: () => {
          const s = String(Math.floor(counter.v)).padStart(3, '0');
          if (num.current) num.current.textContent = s;
          if (pct.current) pct.current.textContent = s;
          if (fill.current) fill.current.style.transform = `scaleX(${counter.v / 100})`;
          if (label.current) label.current.textContent = words[Math.min(2, Math.floor((counter.v / 100) * 3))];
        },
      });
      tl.from(root.current.querySelector('.burst'), { scale: 0, rotation: -40, duration: 0.7, ease: 'back.out(1.6)' }, 0);
    }, root);
    return () => { clearTimeout(fallback); document.body.style.overflow = prevOverflow; ctx.revert(); };
  }, [onDone]);

  if (prefersReduced()) return null;

  return (
    <div ref={root} className="loader-react" role="status" aria-label="Loading site">
      <div className="sh-panel" style={{ left: 0, position: 'absolute', top: 0, bottom: 0, width: 'calc(100%/6 + 2px)', background: '#14061F' }} />
      <div className="sh-panel" style={{ left: 'calc(100%/6 - 1px)', position: 'absolute', top: 0, bottom: 0, width: 'calc(100%/6 + 2px)', background: '#190736' }} />
      <div className="sh-panel" style={{ left: 'calc(100%/6*2 - 1px)', position: 'absolute', top: 0, bottom: 0, width: 'calc(100%/6 + 2px)', background: '#14061F' }} />
      <div className="sh-panel" style={{ left: 'calc(100%/6*3 - 1px)', position: 'absolute', top: 0, bottom: 0, width: 'calc(100%/6 + 2px)', background: '#190736' }} />
      <div className="sh-panel" style={{ left: 'calc(100%/6*4 - 1px)', position: 'absolute', top: 0, bottom: 0, width: 'calc(100%/6 + 2px)', background: '#14061F' }} />
      <div className="sh-panel" style={{ left: 'calc(100%/6*5 - 1px)', position: 'absolute', top: 0, bottom: 0, width: 'calc(100%/6 + 2px)', background: '#190736' }} />
      <div className="loader-hud-row" style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'Silkscreen', fontSize: 12, letterSpacing: '.18em', color: '#b9a8d9', zIndex: 2 }}>
        <span>FRAMEBOLTZ</span><span ref={pct}>000</span>
      </div>
      <div className="loader-mid" style={{ textAlign: 'center', zIndex: 2 }}>
        <div className="burst loader-burst" style={{ position: 'relative', width: 108, height: 108, margin: '0 auto 20px' }}>FB!</div>
        <div ref={label} style={{ fontFamily: 'Silkscreen', fontSize: 13, letterSpacing: '.24em' }}>HOLD TIGHT</div>
        <div ref={num} className="loader-count">000</div>
      </div>
      <div className="loader-hud-row" style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'Silkscreen', fontSize: 12, letterSpacing: '.18em', color: '#b9a8d9', zIndex: 2 }}>
        <span>BRAND • MARKETING • WEB</span><span>2026</span>
      </div>
      <div className="loader-bar"><i ref={fill} /></div>
    </div>
  );
}
