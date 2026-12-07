# Veloce 01 — Limited-Edition Urban Running Drop (VYONEX)

Single-page e-commerce product launch website for **Veloce 01**, built with React, TypeScript, and Vite using the assigned palette (`#E5E5E5`, `#0A0A0A`, `#E63946`, `#FFFFFF`) and Google Fonts (`Bebas Neue`, `Archivo`, `Space Mono`).

## Local Development

```bash
npm install
npm run dev
npm run build
```

## AI Tools & Manual Refinements

- **AI Coding Assistant (Antigravity / Gemini 4 Hydrogen):** Used to scaffold the React + TypeScript + Vite architecture, modular section components, and interactive state logic for colorway switching, UK/EU sizing, bag drawer quantity controls, confirmation toast, and drop-alert form validation.
- **Studio Footwear Assets & Multi-Angle Views:** Replaced an initial 2D SVG shoe illustration (after `image-generator` returned HTTP 503 capacity errors) with a studio photograph processed into three colorways (`signal`, `carbon`, `concrete`) across four camera angles (`Lateral 0°`, `Launch 32°`, `Heel & Air`, `Forefoot`), paired with overlaid `CAM 01–04` thumbnail selectors and prev/next controls on both stages.
- **Visual Hierarchy, Floating Navbar & Interactive Sections:** Removed initial wireframe box borders and eyebrow/telemetry boilerplate, rebuilt the header as a floating `#FFFFFF` pill capsule with `IntersectionObserver` scroll-spy, redesigned the configurator into a full-stage studio with a horizontal dock, upgraded the Materials section into a macro-anatomy explorer with pulsing beacons, and replaced the static size table and shipping strip with an interactive fit-finder slider and guarantee cards + kinetic marquee.
- **React StrictMode, TypeScript & Responsive Debugging:** Separated toast state updates out of `setBagItems` functional updaters in `App.tsx` to prevent double-invocation issues under React 19 StrictMode, added `src/vite-env.d.ts` and an inline SVG favicon to eliminate a 404 console error, and fixed a CSS Grid `min-width: auto` overflow in the size-guide table that stretched the `375px` mobile viewport.
- **Browser & Build Verification:** Verified `tsc -b && vite build` and ran headless Microsoft Edge checks across `1440px`, `768px`, and `375px` viewports confirming zero console errors, zero horizontal overflow, and all interactive controls.

## Submission Checklist

- Candidate Name / Role: `[Enter Candidate Full Name / Role]`
- GitHub Repository URL: `[Add public GitHub repository URL after pushing]`
- Live Deployed URL: `[Add Vercel / Netlify / GitHub Pages URL]`
