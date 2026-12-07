# Veloce 01 — Limited-Edition Urban Running Drop (VYONEX)

Single-page e-commerce product launch website for **Veloce 01** (VYONEX Winter Cohort 2026 — Task `WC26-06`), built with React, TypeScript, and Vite using the assigned palette (`#E5E5E5`, `#0A0A0A`, `#E63946`, `#FFFFFF`) and Google Fonts (`Bebas Neue`, `Archivo`, `Space Mono`).

## Candidate & Links

- **Candidate:** Hrishikesh Gaikwad
- **Role:** Frontend (Frontend Website Work)
- **GitHub Repository:** https://github.com/Hrishi-G05/veloce-01
- **Live Deployment (Vercel):** `[To be updated after Vercel deployment]`

## Features & Architecture

- **Floating Capsule Navigation:** Fixed `#FFFFFF` pill navbar with `IntersectionObserver` scroll-spy section tracking, live bag counter, and responsive mobile drawer.
- **3D Parallax Hero & Multi-Angle Shoe Stage:** Scroll-driven parallax hero paired with four selectable studio camera angles (`Lateral 0°`, `Launch 32°`, `Heel & Air`, `Forefoot`) and pointer-reactive 3D tilt/levitation.
- **Interactive Configurator:** Three selectable colorways (`Signal / Chalk`, `Carbon / Chalk`, `Concrete / Slate`), UK 6–11 (`EU 40–46`) size grid with `UK 7` and `UK 10` disabled out-of-stock, inline validation prompt before adding without a size, confirmation toast with `View Bag` action, and slide-over bag drawer with quantity controls.
- **Materials Explorer, Size Guide & Drop Alerts:** Macro-anatomy tab explorer for Carbon Plate, Knit Upper, and Nitrogen Foam; interactive centimeter foot-length slider synced to the conversion table; guarantee cards with kinetic ticker; and validated drop-alert signup form (local demo mode).

## AI Tools & Manual Refinements

- **AI Coding Assistant (Antigravity / Gemini 4 Hydrogen):** Used to scaffold the React + TypeScript + Vite architecture, modular components, and interactive state logic for colorway switching, UK/EU sizing, bag drawer quantity controls, confirmation toast, and drop-alert form validation.
- **Studio Footwear Assets & Multi-Angle Views:** Replaced an initial 2D SVG shoe illustration (after `image-generator` returned HTTP 503 capacity errors) with a studio photograph processed into three colorways (`signal`, `carbon`, `concrete`) across four camera angles, paired with overlaid `CAM 01–04` thumbnail selectors and prev/next controls on both stages.
- **Visual Hierarchy, Floating Navbar & Interactive Sections:** Removed initial wireframe box borders and eyebrow/telemetry boilerplate, rebuilt the header as a floating `#FFFFFF` pill capsule with scroll-spy, redesigned the configurator into a full-stage studio with a horizontal dock, upgraded Materials into a macro-anatomy explorer with pulsing beacons, and replaced the static size table and shipping strip with an interactive fit-finder slider and guarantee cards + marquee.
- **React StrictMode, TypeScript & Responsive Debugging:** Separated toast state updates out of `setBagItems` functional updaters in `App.tsx` to prevent double-invocation issues under React 19 StrictMode, added `src/vite-env.d.ts` and an inline SVG favicon to eliminate a 404 console error, and fixed a CSS Grid `min-width: auto` overflow in the size-guide table that stretched the `375px` mobile viewport.
- **Browser & Build Verification:** Verified `tsc -b && vite build` and ran headless Microsoft Edge checks across `1440px`, `768px`, and `375px` viewports confirming zero console errors, zero horizontal overflow, and all interactive controls.

## Local Development

```bash
npm install
npm run dev
npm run build
```
