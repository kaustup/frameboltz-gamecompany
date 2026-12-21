import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, isFinePointer, prefersReduced, scrollToTarget } from '../lib/gsapSetup.js';

const EMPTY = { name: '', email: '', subject: '', message: '' };

function LegalModal({ open, section, onClose }) {
  const closeRef = useRef(null);
  const bodyRef = useRef(null);
  const [prefs, setPrefs] = useState(() => {
    try {
      const raw = localStorage.getItem('fb-cookie-prefs');
      if (raw) return { analytics: true, marketing: false, ...JSON.parse(raw) };
    } catch { /* private mode — defaults below */ }
    return { analytics: true, marketing: false };
  });

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    window.__lenis?.stop();
    document.body.style.overflow = 'hidden';
    if (section === 'cookies' && bodyRef.current) {
      bodyRef.current.querySelector('#cookie-prefs')?.scrollIntoView({ block: 'start' });
    }
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [open, section, onClose]);

  if (!open) return null;

  const savePrefs = (next) => {
    setPrefs(next);
    try { localStorage.setItem('fb-cookie-prefs', JSON.stringify(next)); } catch { /* ignore */ }
  };

  return (
    <div className="reel open" role="dialog" aria-modal="true" aria-label="Terms, privacy and cookies">
      <button type="button" className="reel-scrim" aria-label="Close" onClick={onClose} />
      <div className="reel-box tos-box">
        <div className="reel-cap">
          <div><b>THE FINE PRINT</b><span>Short version. Plain words.</span></div>
          <button type="button" className="reel-x" ref={closeRef} onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="tos-body" ref={bodyRef} tabIndex={0}>
          <span className="tos-updated">LAST UPDATED — JANUARY 2026</span>
          <b className="tos-h">TERMS OF WORK</b>
          <h5>Projects</h5>
          <p>Every engagement starts with a written scope: deliverables, schedule and fees. Work begins once the scope is signed. Deposit terms are set per project — typically 40% upfront, the balance on delivery.</p>
          <h5>Revisions and delivery</h5>
          <p>Each milestone includes two revision rounds. Final files are delivered in the formats agreed in scope. Source files are handed over on final payment unless agreed otherwise.</p>
          <h5>Kill fee</h5>
          <p>Either side can stop a project with 14 days written notice. Work completed to that date is billed pro-rata.</p>
          <b className="tos-h" style={{ marginTop: 22 }}>PRIVACY</b>
          <h5>What we collect</h5>
          <p>The contact form sends your name, email, studio and message to our inbox so we can reply. We do not sell data, run ad trackers, or add you to a newsletter without asking.</p>
          <h5>How long we keep it</h5>
          <p>Enquiry data is kept for up to 24 months, then deleted. Ask us any time what we hold on you and we will send it or erase it within 14 days.</p>
          <b className="tos-h" id="cookie-prefs" style={{ marginTop: 22 }}>COOKIES</b>
          <h5>Your call</h5>
          <p>Essential cookies keep this page working. Analytics and marketing are off unless you switch them on here. Choices are stored on this device only.</p>
          <div className="pref">
            <div><b>Essential</b><span>Security, load balancing, preferences.</span></div>
            <input type="checkbox" checked disabled aria-label="Essential cookies (always on)" />
          </div>
          <div className="pref">
            <div><b>Analytics</b><span>Anonymous page views, so we know what resonates.</span></div>
            <input type="checkbox" checked={prefs.analytics} onChange={(e) => savePrefs({ ...prefs, analytics: e.target.checked })} aria-label="Analytics cookies" />
          </div>
          <div className="pref">
            <div><b>Marketing</b><span>Reach measurement on other platforms. Off by default.</span></div>
            <input type="checkbox" checked={prefs.marketing} onChange={(e) => savePrefs({ ...prefs, marketing: e.target.checked })} aria-label="Marketing cookies" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Contact({ ready }) {
  const root = useRef(null);
  const [vals, setVals] = useState(EMPTY);
  const [errs, setErrs] = useState({});
  const [phase, setPhase] = useState('form'); // form | sending | done
  const [sendErr, setSendErr] = useState(false);

  useEffect(() => {
    const onPrefill = (e) => {
      const { message, subject } = e.detail || {};
      if (typeof message === 'string' || typeof subject === 'string') {
        setVals((v) => ({
          ...v,
          ...(typeof message === 'string' && message ? { message } : {}),
          ...(typeof subject === 'string' && subject ? { subject } : {}),
        }));
        setPhase('form');
      }
    };
    window.addEventListener('fb:prefill', onPrefill);
    return () => window.removeEventListener('fb:prefill', onPrefill);
  }, []);

  useLayoutEffect(() => {
    if (!ready || prefersReduced()) return undefined;
    let removeTilt = null;
    const ctx = gsap.context(() => {
      gsap.fromTo('.ct-begin', { xPercent: -6 }, {
        xPercent: 2, ease: 'none',
        scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'center center', scrub: true },
      });
      gsap.fromTo('.ct-story', { xPercent: 5 }, {
        xPercent: -4, ease: 'none',
        scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'center center', scrub: true },
      });
      gsap.fromTo('.ct-card', { y: 90, autoAlpha: 0, rotation: 6 }, {
        y: 0, autoAlpha: 1, rotation: 4, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.ct-card', start: 'top 85%', once: true },
      });
      gsap.fromTo('.ct-left', { y: 60, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.ct-left', start: 'top 85%', once: true },
      });
      if (isFinePointer()) {
        const card = root.current?.querySelector('.ct-card');
        if (card) {
          const move = (e) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            gsap.to(card, { rotationY: px * 8, rotationX: py * -8, transformPerspective: 800, duration: 0.5, overwrite: 'auto' });
          };
          const leave = () => gsap.to(card, { rotationY: 0, rotationX: 0, rotation: 4, duration: 0.8, ease: 'elastic.out(1,0.5)', overwrite: 'auto' });
          card.addEventListener('mousemove', move);
          card.addEventListener('mouseleave', leave);
          removeTilt = () => { card.removeEventListener('mousemove', move); card.removeEventListener('mouseleave', leave); };
        }
      }
    }, root);
    return () => { removeTilt?.(); ctx.revert(); };
  }, [ready]);

  const set = (key) => (e) => {
    const v = e.target.value;
    setVals((s) => ({ ...s, [key]: v }));
    setErrs((s) => (s[key] ? { ...s, [key]: undefined } : s));
  };

  const validate = (v) => {
    const out = {};
    if (v.name.trim().length < 2) out.name = 'Tell us your name (2+ characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) out.email = 'That email looks incomplete — check for typos.';
    if (v.subject.trim().length < 3) out.subject = 'Add a subject so we can route it (3+ characters).';
    if (v.message.trim().length < 10) out.message = `Give us a little more — ${Math.max(0, 10 - v.message.trim().length)} more characters.`;
    return out;
  };

  const submit = async (e) => {
    e.preventDefault();
    const problems = validate(vals);
    setErrs(problems);
    const first = ['name', 'email', 'subject', 'message'].find((k) => problems[k]);
    if (first) {
      root.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    setSendErr(false);
    setPhase('sending');
    try {
      const res = await fetch('https://formsubmit.co/ajax/framebolt50@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: vals.name.trim(),
          email: vals.email.trim(),
          subject: vals.subject.trim(),
          message: vals.message.trim(),
          _subject: `frameboltz contact — ${vals.subject.trim()}`,
          _template: 'table',
        }),
      });
      if (!res.ok) throw new Error(`FormSubmit answered ${res.status}`);
      setPhase('done');
    } catch {
      setPhase('form');
      setSendErr(true);
    }
  };

  const reset = () => { setVals(EMPTY); setErrs({}); setSendErr(false); setPhase('form'); };

  const fld = (key, label, input, required) => (
    <label className="fld">
      <span>{label}{required && <span className="req" aria-hidden="true">*</span>}</span>
      {input}
      {errs[key] && <span className="fld-err" id={`err-${key}`} role="alert">{errs[key]}</span>}
    </label>
  );

  return (
    <section id="contact" ref={root}>
      <div className="ct-stage">
        <div className="ct-giant" aria-hidden="true"><span className="ct-begin scrub-x">BEGIN YOUR</span><span className="ct-story scrub-x">STORY</span></div>
        <div className="ct-grid2">
          <div className="ct-left">
            <div className="eyebrow">08 — CONTACT</div>
            <h2 className="pixel" style={{ marginTop: 6 }}>TELL US ABOUT<br /><em>THE GAME</em></h2>
            <p className="sub">Currently booking Q4 launches and 2027 roadmaps. A producer reads every message and replies within 2 business days — usually faster.</p>
            <a href="mailto:framebolt50@gmail.com" className="btn btn-ghost" style={{ marginTop: 22 }}>EMAIL DIRECTLY</a>
            <ul className="ct-points">
              <li><b>48h</b> first reply from a producer, not a bot</li>
              <li><b>NDA-friendly</b> — say “under NDA” and we adapt</li>
              <li><b>No spam.</b> Your brief never joins a list</li>
            </ul>
          </div>
          <form className="ct-card" onSubmit={submit} noValidate aria-busy={phase === 'sending'}>
            <span className="burst burst-card" aria-hidden="true" style={{ top: -30, left: -26, transform: 'rotate(-10deg)' }}>YO!</span>
            {phase === 'done' ? (
              <div className="ct-success" role="status">
                <b>TRANSMISSION RECEIVED</b>
                <p>Thanks {vals.name.trim().split(' ')[0]} — your brief landed. Expect a producer reply at {vals.email.trim()} within 2 business days.</p>
                <button type="button" className="btn-card" onClick={reset}>SEND ANOTHER</button>
              </div>
            ) : (
              <>
                <h3><span aria-hidden="true">✦</span> GET IN TOUCH</h3>
                {fld('name', 'NAME', (
                  <input name="name" type="text" autoComplete="name" placeholder="Mara Chen" maxLength={80} required
                    value={vals.name} onChange={set('name')} aria-invalid={!!errs.name} aria-required="true"
                    aria-describedby={errs.name ? 'err-name' : undefined} />
                ), true)}
                {fld('email', 'EMAIL', (
                  <input name="email" type="email" autoComplete="email" placeholder="mara@studio.com" maxLength={120} required
                    value={vals.email} onChange={set('email')} aria-invalid={!!errs.email} aria-required="true"
                    aria-describedby={errs.email ? 'err-email' : undefined} />
                ), true)}
                {fld('subject', 'SUBJECT', (
                  <input name="subject" type="text" placeholder="New launch site for our roguelike" maxLength={120} required
                    value={vals.subject} onChange={set('subject')} aria-invalid={!!errs.subject} aria-required="true"
                    aria-describedby={errs.subject ? 'err-subject' : undefined} />
                ), true)}
                {fld('message', 'COMMENT OR MESSAGE', (
                  <>
                    <textarea name="message" rows={6} maxLength={2000} required
                      placeholder="Launch window, platforms, what keeps you up at night…"
                      value={vals.message} onChange={set('message')} aria-invalid={!!errs.message} aria-required="true"
                      aria-describedby={errs.message ? 'err-message' : undefined} />
                    <span className="fld-count" aria-hidden="true">{vals.message.length}/2000</span>
                  </>
                ), true)}
                {sendErr && (
                  <p className="ct-err" role="alert">
                    Couldn&apos;t send just now — your text is still here. Try again, or email{' '}
                    <a href={`mailto:framebolt50@gmail.com?subject=${encodeURIComponent(vals.subject || 'Project enquiry')}`}>framebolt50@gmail.com</a> directly.
                  </p>
                )}
                <div className="ct-card-foot">
                  <button type="submit" className="btn-card" disabled={phase === 'sending'}>
                    {phase === 'sending' ? 'Sending…' : 'Submit'}
                  </button>
                  <p className="ct-captcha">We reply within 2 business days. No spam, no newsletter unless you ask.</p>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const [legal, setLegal] = useState(null); // null | 'terms' | 'cookies'
  const close = () => setLegal(null);

  return (
    <footer className="site-foot">
      <div className="wrap foot">
        <div><strong style={{ color: '#fff' }}>frameboltz</strong> — © 2026. Distinct Always.</div>
        <nav aria-label="Footer">
          <a href="#work" onClick={(e) => { e.preventDefault(); scrollToTarget('#work'); }}>Work</a>
          <a href="#services" onClick={(e) => { e.preventDefault(); scrollToTarget('#services'); }}>Services</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollToTarget('#about'); }}>About</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToTarget('#contact'); }}>Contact</a>
        </nav>
        <nav className="foot-socials" aria-label="Socials">
          <a href="https://x.com/" target="_blank" rel="noreferrer">X</a>
          <a href="https://discord.com/" target="_blank" rel="noreferrer">DISCORD</a>
          <a href="https://www.artstation.com/" target="_blank" rel="noreferrer">ARTSTATION</a>
        </nav>
      </div>
      <div className="wrap foot-legal">
        <div className="foot-legal-btns">
          <button type="button" className="linklike" onClick={() => setLegal('terms')}>Terms &amp; Privacy</button>
          <span aria-hidden="true">·</span>
          <button type="button" className="linklike" onClick={() => setLegal('cookies')}>Cookie settings</button>
        </div>
        <button type="button" className="to-top" onClick={() => scrollToTarget('#top')}>↑ BACK TO TOP</button>
      </div>
      <LegalModal open={legal !== null} section={legal} onClose={close} />
    </footer>
  );
}
