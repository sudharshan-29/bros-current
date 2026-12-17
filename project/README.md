# Bros Productions — Website

A premium cinematic production & digital marketing agency website built with React (Vite), Tailwind CSS, Framer Motion, and Sanity CMS.

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend Framework | React 18 + Vite |
| Styling | Tailwind CSS |
| Animations | GSAP ScrollTrigger, Lenis, Framer Motion |
| 3D | Three.js via React Three Fiber |
| CMS | Sanity.io |
| SEO | React Helmet Async |
| Icons | React Icons |

---

## Project Structure

```
bros-production/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/           ← Place your video here (e.g. showreel.mp4)
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   └── sections/
│   │       ├── Hero.jsx
│   │       ├── About.jsx
│   │       ├── Marketing.jsx
│   │       ├── Production.jsx
│   │       └── Contact.jsx
│   ├── hooks/
│   │   └── useReveal.js       ← Framer Motion animation hooks
│   ├── lib/
│   │   ├── sanity.js          ← Sanity client + GROQ queries
│   │   └── dummyData.js       ← Dev data (replace with CMS)
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
├── sanity/
│   └── schemas/
│       ├── index.js
│       └── all-schemas.js     ← All Sanity document types
├── .env.example
├── tailwind.config.js
└── vite.config.js
```

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
# Fill in your Sanity project ID
```

### 3. Run dev server

```bash
npm run dev
```

---

## Sanity CMS Setup

### Step 1: Create a Sanity project

```bash
npm create sanity@latest -- --template clean --create-project "Bros Productions" --dataset production
```

### Step 2: Copy schemas

Copy all schema definitions from `sanity/schemas/all-schemas.js` into your Sanity Studio's `schemas/` folder as individual files.

### Step 3: Start Sanity Studio

```bash
cd your-sanity-studio
npm run dev
# Open http://localhost:3333
```

### Step 4: Connect to React app

Update `.env` with your Sanity project ID, then in `App.jsx`:

```jsx
// Uncomment these lines:
import { sanityClient, QUERIES } from './lib/sanity'
import { useState, useEffect } from 'react'

// Add inside App component:
const [hero, setHero] = useState(dummyData.hero)
useEffect(() => {
  sanityClient.fetch(QUERIES.hero).then(setHero)
}, [])
```

---

## Adding Your Video

1. Place your video file at `public/assets/showreel.mp4`
2. In `App.jsx`, update:
   ```jsx
   const videoSrc = '/assets/showreel.mp4'
   ```

The video will appear as a cinematic background strip in the Production section.

---

## Customization

### Colors (tailwind.config.js)
- `cinema-gold`: `#c8a96e` — Main accent color
- `cinema-black`: `#080808` — Main background
- `cinema-cream`: `#f5f0e8` — Text color

### WhatsApp Number (Contact.jsx)
```jsx
const WHATSAPP_NUMBER = '91XXXXXXXXXX'
```

### Contact Form
The contact form currently simulates submission. To enable real email sending, integrate [EmailJS](https://www.emailjs.com/):
```bash
npm install @emailjs/browser
```

---

## Build & Deploy

```bash
npm run build
```

Deploy the `dist/` folder to Vercel, Netlify, or any static host.

### Vercel (recommended)
```bash
npx vercel --prod
```

Add environment variables in Vercel dashboard → Settings → Environment Variables.

---

## Content Management (Client Guide)

Once Sanity Studio is deployed, the client can:

1. Go to `studio.brosproductions.in` (your Sanity Studio URL)
2. Log in with their Sanity account
3. Edit content in:
   - **Hero Section** — Headline, tagline, background image
   - **About** — Description, founder photo, stats
   - **Production Work** — Add/remove projects with thumbnails and videos
   - **Services** — Update service offerings
   - **Testimonials** — Add client reviews
4. Changes reflect on the live site within seconds (CDN cached)

---

## Performance Notes

- Images served through Sanity's CDN with auto-optimization
- Lazy loading on all sections via Intersection Observer
- The 3D hero is lazy-loaded, pauses offscreen, and is lighter on mobile
- Intro plays once per browser session and is skipped for reduced motion
- Fonts preloaded via Google Fonts with `display=swap`
- Vite's code splitting handles bundle optimization automatically
