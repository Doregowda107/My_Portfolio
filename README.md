# Dore C E — DevOps Portfolio

A dark-theme, glassmorphic personal portfolio built with pure HTML5, CSS3 and
vanilla JavaScript (no frameworks, no build step). Generated from the resume
content in `Devops.pdf`.

## Project structure

```
portfolio/
│── index.html          → single-page site (all sections)
│
├── css/
│     style.css          → theme tokens, layout, components
│     responsive.css     → tablet & mobile breakpoints
│
├── js/
│     script.js          → all interactivity (modular, self-guarding functions)
│
├── images/
│     profile.jpg        → profile photo used in the hero terminal card
│     project1.png        → placeholder for the Inventory Management System project
│     project2.png        → placeholder for a future project
│     icons/              → drop additional SVG/PNG icons here if needed
│
├── assets/
│     resume.pdf          → downloadable resume (wired to the "Download Resume" button)
│
└── README.md
```

## How to run it

No build tools or dependencies are required.

1. Unzip the project.
2. Double-click `index.html` to open it directly in a browser, **or**
   serve it locally for the best experience (some browsers restrict
   `fetch`/relative paths on `file://`):

   ```bash
   cd portfolio
   python3 -m http.server 8080
   # then visit http://localhost:8080
   ```

3. To deploy, upload the whole `portfolio/` folder as-is to any static host
   (GitHub Pages, Netlify, Vercel, S3 static hosting, etc.) — no build step
   needed.

## What's included

- **Hero** — typing animation, floating terminal-style profile card, resume
  download and contact CTAs, social links.
- **About** — biography generated from the resume, key details, animated
  counters.
- **Skills** — grouped, animated progress bars (Cloud, DevOps & Tools, OS,
  Networking, Programming & Database, Soft Skills).
- **Experience** — CI/CD "pipeline" timeline styled around deploy stages.
- **Projects** — project cards with tech tags, live demo / GitHub link slots.
- **Education** — vertical timeline.
- **Certifications** — AWS and Google Cloud certification cards.
- **Achievements** — animated highlight cards.
- **Contact** — contact details, map placeholder, and a client-side validated
  contact form (email format + required fields). The form does not send email
  by itself — wire it up to a service like Formspree, EmailJS, or your own
  backend endpoint inside `js/script.js` (`initContactForm`).
- **Global** — scroll progress bar, custom cursor + mouse glow, lightweight
  canvas particle background, scroll-spy navigation, scroll reveal
  animations, back-to-top button, loading screen, fully responsive layout
  with a mobile nav drawer.

## Customizing

- **Colors / fonts / spacing**: edit the CSS custom properties at the top of
  `css/style.css` under `:root`.
- **Content**: all text lives directly in `index.html` — update names,
  copy, links and dates there.
- **Real photos/screenshots**: replace `images/profile.jpg`,
  `images/project1.png` and `images/project2.png` with real images (keep the
  same filenames, or update the `src` attributes in `index.html`).
- **Resume file**: replace `assets/resume.pdf` with an updated version,
  keeping the same filename, or update the `href` on the "Download Resume"
  button.
- **Social links**: the LinkedIn, GitHub and HackerRank icons in the navbar
  and footer currently point to `#` — replace with your real profile URLs.

## Accessibility & performance notes

- Semantic HTML5 landmarks (`header`, `main`, `section`, `footer`, `nav`).
- Visible keyboard focus states, `aria-label`s on icon-only buttons/links.
- Respects `prefers-reduced-motion` (disables particles, typing effect,
  smooth scroll, and scroll-reveal transitions).
- Images use `loading="lazy"` and explicit `width`/`height` to reduce layout
  shift.
- Custom cursor and mouse glow auto-disable on touch devices.
