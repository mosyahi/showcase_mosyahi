<p align="center">
  <img src="./public/logo.svg" alt="Mosyahi Logo" width="80" height="80" />
</p>

<h1 align="center">mosyahi.my.id — Digital Product Ecosystem</h1>

<p align="center">
  Interactive bilingual (<strong>ID / EN</strong>) portal showcasing digital products built by <strong>Mosyahi</strong> — featuring Obsidian Glass UI, orbital constellation hero, animated app previews, spotlight showcase, and a <code>Ctrl+K</code> Command Palette.
</p>

<p align="center">
  <a href="https://mosyahi.my.id"><strong>Live Portal (mosyahi.my.id)</strong></a> &bull;
  <a href="https://github.com/mosyahi"><strong>GitHub</strong></a> &bull;
  <a href="https://saweria.co/mosyahi"><strong>Support on Saweria</strong></a>
</p>

---

## Featured Applications

| Application | Subdomain | Description |
| :--- | :--- | :--- |
| **JaboTransit** (`v3.5.0`) | `jabotransit.mosyahi.my.id` | Greater Jakarta multimodal transit PWA (8 modes, 7,045+ GTFS stops) + Real-Jakarta 3D WebGL City & 360° Fleet Showroom |
| **Anteroid** (`v2.0`) | `asteroid.mosyahi.my.id` | Real-time 3D Solar System Mission Control powered by NASA Open APIs & CelesTrak (ISS, 5 Indonesian satellites, NeoWs radar) |
| **MyDevice** (`v3.0.1`) | `mydevice.mosyahi.my.id` | Ultra-lightweight open-source Windows system monitor, safe/dev cleaner & security center built with Rust & Tauri v2 (~3.7 MB) |
| **Urusin** (`v1.0`) | `urusin.mosyahi.my.id` | Interactive Indonesian civic bureaucracy guide & smart checklist covering 24 official services, 54 regions & 10 life events |
| **RuangOrtu** (`v1.2.0`) | `ruangortu.mosyahi.my.id` | Guest-first parenting & child growth companion (0–60m) with SVG dosing calculator, 30-sec triage & 7-day MPASI generator |
| **CATSimulasi** (`v1.0`) | `catsimulasi.mosyahi.my.id` | Free, guest-first CPNS SKD CAT exam simulator (110 questions, 6 passing grade tracks, remedial mode) aligned with BKN |

---

## Key Features

- **Bilingual (ID / EN)**: Instant Indonesian & English language toggle persisted in `localStorage`.
- **Dark / Light Theme**: Obsidian Glass dark mode default with smooth Daylight Editorial theme toggle.
- **Interactive Hero Constellation**: Canvas starfield + 6-node orbital hub around `mosyahi.my.id`.
- **Deep-Dive Spotlight & Bento Grid**: Category filtering, cursor-tracking spotlight borders, custom animated mini-previews, 1-click subdomain copy, and detail modal.
- **Command Palette (`Ctrl+K` / `⌘K`)**: Keyboard-first quick launcher for apps, theme, and language switching.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router + Turbopack) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4
- **Motion & Scroll**: Framer Motion + Lenis Smooth Scroll
- **Icons**: Lucide React

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```
