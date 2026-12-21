import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { gsap, ScrollTrigger, initSmoothScroll, prefersReduced } from './lib/gsapSetup.js';
import Loader from './components/Loader.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Origin from './components/Origin.jsx';
import Work from './components/Work.jsx';
import Wall from './components/Wall.jsx';
import Services from './components/Services.jsx';
import About from './components/About.jsx';
import Process from './components/Process.jsx';
import Voices from './components/Voices.jsx';
import Contact, { Footer } from './components/Contact.jsx';
import Cursor from './components/Cursor.jsx';

export default function App() {
  const [ready, setReady] = useState(false);
  const finishLoad = useCallback(() => setReady(true), []);

  useEffect(() => {
    const cleanup = initSmoothScroll();
    // hold scroll still behind the loader so the page can't drift mid-intro
    window.__lenis?.stop();
    // safety: never leave first paint hidden if loader stalls
    const t = setTimeout(() => setReady((r) => (r ? r : true)), 6000);
    return () => { clearTimeout(t); cleanup?.(); };
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.__lenis?.start();
    const t = setTimeout(() => ScrollTrigger.refresh(), 450);
    return () => clearTimeout(t);
  }, [ready]);

  useLayoutEffect(() => {
    if (!ready || prefersReduced()) return;
    const ctx = gsap.context(() => {
      // global reveals - variants by data-reveal, default rise
      const variants = {
        'reveal-left': { x: -70 },
        'reveal-right': { x: 70 },
        'reveal-scale': { scale: 0.92 },
        'reveal-blur': { filter: 'blur(10px)' },
      };
      gsap.utils.toArray('.reveal').forEach((el) => {
        const v = variants[el.dataset.reveal] || { y: 90, scale: 0.985 };
        gsap.fromTo(el, { ...v, autoAlpha: 0 }, {
          y: 0, x: 0, scale: 1, filter: 'blur(0px)', autoAlpha: 1,
          duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onComplete: () => gsap.set(el, { clearProps: 'transform,opacity,visibility,filter' }),
        });
      });
      // heading accent words get a lime underline that draws in
      gsap.utils.toArray('h2.pixel em').forEach((em) => {
        gsap.fromTo(em, { backgroundSize: '0% 0.12em' }, {
          backgroundSize: '100% 0.12em', duration: 0.9, ease: 'power3.inOut',
          scrollTrigger: { trigger: em, start: 'top 85%', once: true },
          onComplete: () => gsap.set(em, { clearProps: 'backgroundSize' }),
        });
      });
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(t); ctx.revert(); };
  }, [ready]);

  return (
    <>
      {!ready && <Loader onDone={finishLoad} />}
      <a className="skip-link" href="#work">Skip to work</a>
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Marquee ready={ready} />
        <Origin ready={ready} />
        <Work ready={ready} />
        <Wall ready={ready} />
        <Services ready={ready} />
        <About ready={ready} />
        <Process ready={ready} />
        <Voices ready={ready} />
        <Contact ready={ready} />
      </main>
      <Footer />
      <Cursor ready={ready} />
    </>
  );
}
