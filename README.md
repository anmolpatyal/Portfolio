# Anmol Patial — React Portfolio

A responsive portfolio inspired by the editorial scale, peach palette, and playful interactions of juanmora.co. Built in React and Vite with CSS animations, keyboard-accessible project dialogs, and reduced-motion support.

## Run

```bash
npm.cmd install
npm.cmd run dev
```

### Open on a phone

Connect the phone and computer to the same Wi-Fi/router. Open the `Network`
URL printed by Vite (for example, `http://192.168.29.208:5173`) on the phone.
`localhost` on a phone points to the phone itself. Keep the dev server running.
The dev and preview servers listen on the local network through `vite.config.js`.
If Windows Firewall prompts for Node.js access, allow it on your private network.

## Production build

```bash
npm.cmd run build
npm.cmd run preview
```

## Public hosting on Vercel

Run `npx vercel login` once, then `npx vercel --prod` from this project.
Use the production URL returned by Vercel to share the portfolio on any network.
`vercel.json` configures the Vite build and the `/about` page route.
Local browser profiles are excluded from deployment by `.vercelignore`.

## Personalize

- Update the email constant in `src/data/portfolio.js` (currently `honeyanmol437@gmail.com`).
- Project entries in `src/data/portfolio.js` now show Stadium Custom Kicks (Shopify), Growth Marketing Team, and Kaswebtech Solutions, with local screenshots and live website links.
- Edit your introduction, services, and toolkit in `src/App.jsx`.
- Hero photo: `public/images/anmol-portrait.jpeg`, supplied by Anmol. The warm color filter, dark overlay, responsive crop, and mouse parallax are styled in `src/styles.css`.
- Styling and mobile breakpoints live in `src/styles.css`.

Project screenshots are captured from the three public websites supplied by Anmol. Contact links use the email configured in `src/data/portfolio.js`.

## Section components

Each page section is independently editable:

- `src/components/HeroSection.jsx` — top banner, portrait, mouse effects, and animated name.
- `src/components/IntroSection.jsx` — introduction.
- `src/components/ServicesSection.jsx` — services.
- `src/components/WorkSection.jsx` — project grid.
- `src/components/AboutSection.jsx` — biography and toolkit.
- `src/components/ContactSection.jsx` — contact actions.
- `src/components/SectionMarker.jsx` — shared section header.
- `src/data/portfolio.js` — email, projects, and service content.

`src/App.jsx` assembles the sections and manages project dialogs and email copying.

## Platforms & capabilities

The warm cream toolkit section after Selected Work is in `src/components/PlatformsSection.jsx`, with its styles in `src/components/platforms.css`. The desktop layout pairs a sticky peach project illustration with expandable platform rows. Selecting a platform changes the illustration and reveals its work types. HTML and CSS share one foundations row. Each expanded row includes a project email link. On mobile, the preview and list stack vertically.




## Video footer

`src/components/VideoFooter.jsx` replaces the old text footer with a responsive film background, Anmol branding, email/navigation links, and a Play/Pause control. Playback pauses outside the viewport and starts paused for reduced-motion preferences.

Reference video requested by Anmol: https://juanmora.co/videos-work/desk_jm3.mp4 (local copy: `public/videos/desk-animation.mp4`). The animation is sourced from Juan Mora's public portfolio; it is not an original Anmol animation. The local poster is a still frame captured from this video.


## About page

Open `/about` for the standalone biography page. Content is in `src/components/AboutPage.jsx`; styling is in `src/components/about-page.css`. It shares the header, preloader, and video footer with the homepage. Configure production hosting to serve `index.html` for `/about` (SPA fallback).

## Typography and page flow

The portfolio now uses the reference site's Goga family, served locally from `public/fonts/` (Regular, Medium, SemiBold). `src/layout.css` defines the shared typography and section spacing. Homepage order: Hero, Intro, Toolkit, Work, Approach, Contact, then the video footer. Font source: https://juanmora.co/fonts/Goga-Regular.otf (with Medium and SemiBold variants at the same path).
