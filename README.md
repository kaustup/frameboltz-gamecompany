# frameboltz — Distinct Always

A single-page marketing site for **frameboltz**, a creative agency for the video games industry — brand shapers, game marketeers and web engineers.

Built with **React 18**, **Vite 5**, **GSAP (ScrollTrigger + ScrollToPlugin)** and **Lenis** smooth scroll. The design leans into a retro-futurist, arcade-editorial look: deep purple surfaces, lime accents, pixel type, tilted cards, halftone textures and scroll-driven motion throughout.

---

## Highlights

- **Cinematic intro loader** — pixel-block panels lift away while a counter ticks to 100, with a safety timeout so the page never stays hidden.
- **Smooth scrolling wired to GSAP** — Lenis drives the page and updates `ScrollTrigger` on every frame, so pinning, scrubbing and parallax stay in sync.
- **Hero with showreel modal** — animated headline masks, mouse-depth parallax, a split-flap status board and an auto-advancing showreel dialog.
- **Sticky scrollytelling** — the Origin section pins a visual frame while three story steps play out beside it (falls back to a stacked layout on mobile).
- **Filterable work index** — editorial project rows with scroll-scrubbed titles and a cursor-chasing image preview. Clicking a row prefills the contact form.
- **Wall of Play** — a pinned horizontal-scroll gallery of ten shipped worlds (native wrap on small screens).
- **Stacked service bands** — full-bleed lime and dark bands that settle back with depth as you scroll.
- **About, Process, Voices & Client Index** — animated stat counters, a tilting polaroid, a four-step process rail, testimonial cards and a hover-driven flowing roster menu.
- **Contact form** — client-side validation with inline errors and a success state; submissions are delivered to an inbox via FormSubmit.
- **Footer + legal modal** — Terms, Privacy and Cookie preferences (stored in `localStorage`).
- **Accessible by default** — skip link, semantic landmarks, labelled controls, visible focus states, `aria-current` navigation, and full `prefers-reduced-motion` support.
- **Resilient images** — every image sits in a shimmer skeleton wrapper and falls back to a seeded placeholder if the primary source fails.

---

## Tech Stack

| Layer | Tool |
| --- | --- |
| UI | [React 18](https://react.dev/) |
| Build tool | [Vite 5](https://vitejs.dev/) |
| Animation | [GSAP 3](https://gsap.com/) (`ScrollTrigger`, `ScrollToPlugin`) |
| Smooth scroll | [Lenis](https://lenis.darkroom.engineering/) |
| Styling | Hand-written CSS with custom properties (`src/index.css`) |
| Typefaces | Anton, Silkscreen, Space Grotesk (Google Fonts) |
| Forms | [FormSubmit](https://formsubmit.co/) AJAX endpoint |

---

## Getting Started

**Prerequisites:** Node.js 18+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/kaustup/frameboltz.git
cd frameboltz

# 2. Install dependencies
npm install

# 3. Start the dev server (http://127.0.0.1:5173)
npm run dev
```

### Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts Vite on `http://127.0.0.1:5173` with strict port |
| `npm run build` | Produces an optimized production build in `dist/` |
| `npm run preview` | Serves the production build on `http://127.0.0.1:4173` |

---

## Project Structure

```text
.
├── index.html                  # Document shell, meta tags, favicon, font links
├── package.json
├── vite.config.js
└── src
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Page composition, loader gate, global reveal animations
    ├── index.css               # Design tokens, layout, motion and responsive rules
    ├── lib
    │   └── gsapSetup.js        # GSAP plugin registration, Lenis wiring, scroll helpers
    └── components
        ├── Loader.jsx          # Intro loader with pixel-panel exit
        ├── Nav.jsx             # Floating pill nav, scroll progress bar, chapter dots, menu
        ├── Hero.jsx            # Hero stage + showreel modal
        ├── Marquee.jsx         # Trusted-by marquee and sticker walls
        ├── Origin.jsx          # Sticky three-level scrollytelling section
        ├── Work.jsx            # Filterable project index with cursor preview
        ├── Wall.jsx            # Pinned horizontal "Wall of Play" gallery
        ├── Services.jsx        # Stacked service bands
        ├── About.jsx           # Team story, rules, stats and polaroid
        ├── Process.jsx         # Four-step process rail
        ├── Voices.jsx          # Testimonials and client index
        ├── Contact.jsx         # Contact form, footer and legal/cookie modal
        ├── Cursor.jsx          # Magnetic buttons, spotlight hover, trailing halo
        └── SkImg.jsx           # Skeleton-wrapped image with fallback
```

---

## Page Flow

1. **Hero** — "DISTINCT ALWAYS" headline, status board, CTAs, social links and showreel.
2. **Trust bar** — scrolling studio names and sticker walls.
3. **Origin** — three levels: Play It First, Shape the World, Ship & Scale.
4. **Work** — six featured projects, filterable by Brand, Web and Trailer.
5. **Wall of Play** — ten cover cards in a sideways-sliding wall.
6. **Services** — Websites & Platforms, Branding & Creative, Marketing & Campaigns.
7. **About** — the crew, operating rules and headline numbers.
8. **Process** — Deep Dive, Art Direction, Build & Hype, Live & Scale.
9. **Voices + Client Index** — testimonials and a hover-driven roster.
10. **Contact** — project enquiry form, footer, Terms/Privacy and cookie settings.

---

## Configuration Notes

- **Contact form inbox** — submissions post to `https://formsubmit.co/ajax/framebolt50@gmail.com` in `src/components/Contact.jsx`. Swap in your own address (and update the `mailto:` links in `Contact.jsx` and `Nav.jsx`). FormSubmit requires a one-time confirmation click on the first submission to a new address.
- **Imagery** — photos are hot-linked from Unsplash; if one fails to load, `SkImg` falls back to a seeded Picsum image. Replace the URLs with your own assets for production.
- **Fonts** — loaded from Google Fonts in `index.html`. Self-host them if you need offline or privacy-friendly builds.
- **Design tokens** — colours, spacing and type values live as CSS custom properties at the top of `src/index.css`.
- **Reduced motion** — the loader, smooth scroll, GSAP timelines and CSS animations all short-circuit when `prefers-reduced-motion: reduce` is set.

---

## Deployment

`npm run build` outputs a static site to `dist/` that can be hosted anywhere (Netlify, Vercel, Cloudflare Pages, GitHub Pages, any static host).

If you deploy to a GitHub Pages project subpath (e.g. `https://<user>.github.io/frameboltz/`), set the base path in `vite.config.js`:

```js
export default defineConfig({
  plugins: [react()],
  base: '/frameboltz/',
  server: { port: 5173 },
});
```

---

## Notes

The frameboltz brand, project names, statistics, testimonials and client names shown on the site are sample content for this demo build.

---

## License

© 2026 frameboltz. All rights reserved. No open-source license is included with this repository.
