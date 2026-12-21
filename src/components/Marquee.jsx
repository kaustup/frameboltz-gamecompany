import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReduced } from '../lib/gsapSetup.js';

const BRANDS = ['RIOT GAMES', 'UBISOFT', 'DEEP SILVER', 'EA ORIGINALS', 'INDIE SHOWCASE', 'STEAM FEATURED', '+80 STUDIOS'];

export default function Marquee({ ready }) {
  const track = useRef(null);

  useLayoutEffect(() => {
    if (!ready || prefersReduced()) return;
    const ctx = gsap.context(() => {
      // infinite scroll driven by GSAP instead of CSS
      const tween = gsap.to(track.current, {
        xPercent: -50, duration: 18, ease: 'none', repeat: -1,
      });
      // pause on hover/focus (professional touch — marquee never runs away)
      const zone = track.current?.closest('.marquee');
      const pause = () => tween.pause();
      const resume = () => tween.play();
      zone?.addEventListener('mouseenter', pause);
      zone?.addEventListener('mouseleave', resume);
      zone?.addEventListener('focusin', pause);
      zone?.addEventListener('focusout', resume);
      // scroll velocity skew + speed boost
      const skewSetter = gsap.quickSetter('.marquee-inner', 'skewX', 'deg');
      const clampSkew = gsap.utils.clamp(-12, 12);
      const proxy = { skew: 0 };
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-3000, 3000, self.getVelocity() / 250);
          tween.timeScale(gsap.utils.clamp(1, 4, 1 + Math.abs(v) / 12));
          gsap.to(tween, { timeScale: 1, duration: 0.6, overwrite: 'auto' });
          if (Math.abs(v) > Math.abs(proxy.skew)) {
            proxy.skew = v;
            gsap.to(proxy, {
              skew: 0, duration: 0.7, ease: 'power3', overwrite: true,
              onUpdate: () => skewSetter(clampSkew(proxy.skew)),
            });
          }
        },
      });
    });
    return () => { ctx.revert(); };
  }, [ready]);

  const seq = [...BRANDS, ...BRANDS].map((b, i) => <span key={i}>{b} ✦</span>);

  return (
    <>
      <p className="sr-only">Trusted by studios including Riot Games, Ubisoft, Deep Silver, EA Originals and 80+ more.</p>
      <div className="marquee" aria-hidden="true"><div className="marquee-inner" ref={track}>{seq}</div></div>
      <div className="stick-wall" aria-hidden="true">
        <div className="stick-row">
          <span className="solid">FRAMEBOLTZ</span><span className="pale">★</span><span>DISTINCT</span><span className="pale">★</span><span className="solid">GEAR 5</span><span className="pale">★</span><span>PLAY</span><span className="pale">★</span><span>SHIP IT</span><span className="pale">★</span><span className="solid">LOUD</span><span className="pale">★</span>
          <span className="solid">FRAMEBOLTZ</span><span className="pale">★</span><span>DISTINCT</span><span className="pale">★</span><span className="solid">GEAR 5</span><span className="pale">★</span><span>PLAY</span><span className="pale">★</span><span>SHIP IT</span><span className="pale">★</span><span className="solid">LOUD</span><span className="pale">★</span>
        </div>
        <div className="stick-row rev">
          <span>BRAND</span><span className="pale">★</span><span className="solid">MARKETING</span><span className="pale">★</span><span>WEB</span><span className="pale">★</span><span className="solid">ALWAYS</span><span className="pale">★</span><span>GG WP</span><span className="pale">★</span>
          <span>BRAND</span><span className="pale">★</span><span className="solid">MARKETING</span><span className="pale">★</span><span>WEB</span><span className="pale">★</span><span className="solid">ALWAYS</span><span className="pale">★</span><span>GG WP</span><span className="pale">★</span>
        </div>
      </div>
    </>
  );
}
