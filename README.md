# Premium 3D New Year 2027 Greeting Website

A cinematic, mobile-first, personalised **Happy New Year 2027** digital gift built with **React, Vite, Tailwind CSS, Three.js, React Three Fiber, Framer Motion, GSAP, Lucide React**, and lightweight Canvas particles/fireworks.

---

## Features

- **Dynamic URL Personalisation** — One app serves every recipient automatically:
  - `/` → *Dear Friend*
  - `/rahul` → *Dear Rahul*
  - `/pawan` → *Dear Pawan*
  - `/amit` → *Dear Amit*
  - `/rahul-sharma` → *Dear Rahul Sharma*
  - `/?to=priya` → *Dear Priya*
- **Cinematic 3D Opening** — Procedural Three.js golden gift box with hinged lid animation, glowing inner light core, 3D sparkle burst, golden fireworks, and skip/replay controls.
- **Midnight Gold Aesthetic** — Deep midnight sky (`#080F22`), metallic champagne gold typography (`#FFF0C2` / `#D4AF63`), glassmorphism cards, twinkling stars, and floating golden dust.
- **Live New Year 2027 Countdown** — Days, hours, minutes, and seconds in the visitor's local timezone (never goes negative; displays `"HAPPY NEW YEAR 2027!"` after midnight).
- **Personal Identity Portrait** — Circular golden-framed portrait with subtle floating and desktop 3D tilt effect, plus a graceful monogram fallback if `/public/ajay-photo.png` is missing.
- **Four Animated Wish Cards** — Happiness, Success, Good Health, and New Opportunities.
- **Final Surprise & Sharing** — Interactive fireworks launcher, golden confetti explosion, replay button, copy URL button, Web Share API with WhatsApp fallback.
- **Optional Background Music** — Starts only after clicking **OPEN YOUR SURPRISE**, with a floating mute/unmute button and graceful handling if the audio file is absent.
- **Mobile & Accessibility First** — Tested across 360px–desktop viewports, respects `prefers-reduced-motion`, and scales particle/3D intensity on low-powered devices.

---

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

---

## Customisation

### 1. Replace Your Photograph
Place your portrait image at:

```
public/ajay-photo.png
```

Square or vertical portrait images work best (recommended: `600×600` to `1000×1000` compressed PNG/JPG/WebP). You can also change the path in [`src/config/siteConfig.js`](src/config/siteConfig.js).

### 2. Add Background Music (Optional)
Place a copyright-free instrumental MP3 file at:

```
public/new-year-music.mp3
```

Music starts only after the visitor taps **OPEN YOUR SURPRISE**. If the file is missing, the site continues smoothly without errors.

### 3. Update Personal Details & Custom Recipient Messages
Edit [`src/config/siteConfig.js`](src/config/siteConfig.js) to update:
- `senderName`, `senderShortName`
- `senderPhoto`, `musicPath`
- `tagline`, `personalWish`
- `CUSTOM_RECIPIENTS` (optional custom message per URL slug — any unlisted name still works automatically!)

### 4. Generate Personalised Links
Just append any recipient's name to your deployed URL:

- `https://yourdomain.com/rahul`
- `https://yourdomain.com/pawan`
- `https://yourdomain.com/amit`
- `https://yourdomain.com/neha-verma`

---

## Deploying to Vercel

This project includes [`vercel.json`](vercel.json) with SPA rewrites so dynamic recipient paths (`/rahul`, `/pawan`, etc.) work cleanly after deployment.

1. Push this project to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com).
3. Keep the default Vite settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.
5. Share `https://your-project.vercel.app/<recipient-name>` on WhatsApp or anywhere!
