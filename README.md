# Wall Calendar

A polished wall-style calendar built with Next.js 16, TypeScript, Tailwind v4, shadcn/ui, Framer Motion, GSAP, and React Three Fiber.

## Features

- Asymmetric wall-calendar layout with hanging shell and coil binding
- Month hero panel with local placeholder imagery and Three.js particle depth
- Month navigation with GSAP flip transition
- Date range selection (`idle -> selecting -> selected`) with hover preview
- Notes panel with add/edit/delete and localStorage persistence
- Holiday markers with tooltip labels
- Dynamic month-based accent variables
- Keyboard support (`ArrowLeft`, `ArrowRight`, `Escape`)
- Mobile swipe support in hero panel
- Print-friendly styles

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript (strict)
- Tailwind CSS v4
- shadcn/ui (radix-nova style)
- Framer Motion
- GSAP
- Three.js + @react-three/fiber
- date-fns
- animate.css

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Notes

- Month hero images are local placeholders in `public/months`.
- No backend is required; notes are persisted in the browser.
