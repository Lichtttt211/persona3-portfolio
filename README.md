<div align="center">

<a href="https://lichtttt211.github.io/persona3-portfolio/" target="_blank">
  <img src="docs/p3r-banner.svg" alt="Cahya's _persona — Persona 3 Reload HD Interactive Portfolio" width="100%" />
</a>

<br />
<br />

[![Live Demo](https://img.shields.io/badge/▶_LAUNCH_LIVE_PORTFOLIO-0052FF?style=for-the-badge&logo=githubpages&logoColor=white)](https://lichtttt211.github.io/persona3-portfolio/)
[![Deploy Status](https://img.shields.io/github/actions/workflow/status/Lichtttt211/persona3-portfolio/deploy.yml?style=for-the-badge&label=DEPLOY&color=070D38&logo=githubactions&logoColor=48ECFF)](https://github.com/Lichtttt211/persona3-portfolio/actions/workflows/deploy.yml)
[![React 19](https://img.shields.io/badge/React_19-070D38?style=for-the-badge&logo=react&logoColor=48ECFF)](https://react.dev/)
[![Vite 6](https://img.shields.io/badge/Vite_6-070D38?style=for-the-badge&logo=vite&logoColor=48ECFF)](https://vite.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion_12-070D38?style=for-the-badge&logo=framer&logoColor=FF2A85)](https://motion.dev/)
[![Bilingual](https://img.shields.io/badge/Bilingual-ID_%2F_EN-E60012?style=for-the-badge)](https://lichtttt211.github.io/persona3-portfolio/)

<p>
  <strong>An interactive HD web portfolio inspired by <em>Persona 3 Reload</em>'s iconic UI</strong> — crafted for
  <strong>Cahya Din Ramadhan</strong> (S1 Informatics Engineering, FMIPA UNNES).<br />
  Built with looping HD ocean backdrops, 60fps HTML5 Canvas overlays, an ultra-slim Liquid Glass HUD, ad-free persistent BGM &amp; UI SFX, and native touch-drag navigation.
</p>

[🚀 Live Demo](https://lichtttt211.github.io/persona3-portfolio/) ·
[📸 Showcase](#-visual-showcase) ·
[✨ Features](#-signature-features) ·
[🎮 Controls & Screens](#-screens--controls) ·
[🛠️ Run Locally](#%EF%B8%8F-local-development)

</div>

---

## 📸 Visual Showcase

### Main Menu — Desktop (`STATUS` · `WORKS` · `RESUME` · `AWARDS` · `SOCIAL LINK`)

<div align="center">
  <a href="https://lichtttt211.github.io/persona3-portfolio/" target="_blank">
    <img src="docs/screenshots/home-desktop.png" alt="Persona 3 Reload Portfolio Home Menu" width="100%" />
  </a>
</div>

<br />

### Interactive Subpages — Modeled Directly on Persona 3 Reload UI

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/about-desktop.png" alt="STATUS — About Me Persona Dossiers" width="100%" />
      <br />
      <strong><code>STATUS</code> — Persona Dossiers &amp; Core Stats</strong><br />
      <sub>3 switchable Arcana profiles (Leader, Software &amp; AI, Creative &amp; Film) with stat gauges</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/works-desktop.png" alt="WORKS — Mission Archive & Featured Projects" width="100%" />
      <br />
      <strong><code>WORKS</code> — Mission Archive (10 Featured + 8 Archive)</strong><br />
      <sub>Category filters, HD project previews, tech badges &amp; direct repository links</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/resume-desktop.png" alt="RESUME — Equip-Style Education, Skills & Experience" width="100%" />
      <br />
      <strong><code>RESUME</code> — Equip-Style Education &amp; Stack</strong><br />
      <sub>Stark diagonal canvas with 4-member P3R party silhouettes (including Akihiko Sanada)</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/certs-desktop.png" alt="AWARDS — National Honors, Certificates & Publications" width="100%" />
      <br />
      <strong><code>AWARDS</code> — Honors, Certificates &amp; SINTA 4 Research</strong><br />
      <sub>4 National/Regency awards, 6 verified certs &amp; 2 peer-reviewed journal publications</sub>
    </td>
  </tr>
</table>

<br />

### Social Link & Native Mobile Touch Experience

<table>
  <tr>
    <td width="68%" align="center" valign="middle">
      <img src="docs/screenshots/socials-desktop.png" alt="SOCIAL LINK — Direct Contact Channels" width="100%" />
      <br />
      <strong><code>SOCIAL LINK</code> — Rank MAX Contact Hub</strong><br />
      <sub>LinkedIn, GitHub, Instagram/YouTube &amp; one-click email copy across 4 P3R character tabs</sub>
    </td>
    <td width="32%" align="center" valign="middle">
      <img src="docs/screenshots/home-mobile.png" alt="Mobile Touch-Drag Home Menu & Liquid Glass HUD" width="100%" />
      <br />
      <strong>Native Mobile TouchNav</strong><br />
      <sub>Zero-dead-zone touch-drag scrubbing, 1st-tap select &amp; sheer Liquid Glass HUD</sub>
    </td>
  </tr>
</table>

---

## ✨ Signature Features

| System | Implementation Highlights |
| :--- | :--- |
| 🌊 **HD Video + 60fps Canvas Engine** | Variant-specific looping HD backdrops (`p3r-menu-hd.mp4` water-splash intro → seamless 4.0s loop) layered with a HiDPI HTML5 Canvas engine rendering ocean caustics, god-rays, bokeh bubbles, and crimson/pink P3R shards (`P3Backdrop.jsx`). |
| 🧊 **Ultra-Slim Liquid Glass HUD** | Translucent top-right glass HUD for desktop & mobile with instant **`ID / EN` bilingual switching**, track skipper, Play/Pause, volume slider, mute toggle, animated equalizer bars, and SFX mute. |
| 🎵 **Ad-Free Persistent Dual BGM & SFX** | Native HTML5 Audio engine plays **Color Your Night** and **Memories of You -Reload-** continuously across route transitions without resets, paired with authentic menu UI SFX (`hover`, `confirm`, `tab`, `back`). |
| ⚡ **Kinetic Transitions & Idle Prefetch** | Route-aware geometric wipe transitions with post-wipe pop-in slam timing (`PageTransition.jsx`), backed by `React.lazy` code splitting and a gentle 650ms idle prefetch for zero-lag navigation. |
| 📱 **Zero-Dead-Zone Mobile TouchNav** | Built natively for touchscreens without blurry CSS scale hacks — supports full-screen touch-drag menu scrubbing, 1st-tap select / 2nd-tap open, and fluid `clamp()` typography. |
| 🃏 **Complete Verified Portfolio Dataset** | 3 Arcana dossiers, **10 Featured Projects** + **8 Archive Entries**, Education (UNNES GPA 3.77), Skills, **4 National/Regency Awards**, **6 Verified Certificates**, and **2 Journal Publications** (incl. SINTA 4 IndoBERT NLP). |

---

## 🎮 Screens & Controls

| Route | P3R Screen | Contents | Keyboard / Touch Controls |
| :---: | :--- | :--- | :--- |
| `/` | **Main Menu** | Tilted kinetic command stack (`STATUS`, `WORKS`, `RESUME`, `AWARDS`, `SOCIAL LINK`, `GITHUB`) | `↑` `↓` Navigate · `Enter` Confirm · Touch-drag scrub |
| `/about` | **STATUS** | 3 Persona Dossiers (`0 // THE FOOL`, `I // THE MAGICIAN`, Creative & Film) & capability bars | `←` `→` or `L / R` Switch Dossier · `Esc` Back |
| `/works` | **WORKS** | 10 Featured Projects with HD previews + 8 Additional Archive entries | `L / R` Filter Category · Click/Tap inspect |
| `/resume` | **EQUIP** | Education, Technical Skills, Core Disciplines & Organizations (4 P3R roster tabs) | Click/Tap party tabs · `Esc` Back |
| `/certs` | **AWARDS** | Honors & Awards, Verified Certificates & Published Journals + Arcana card display | `L / R` Switch Category · Verify links |
| `/socials` | **SOCIAL LINK** | Rank MAX LinkedIn, GitHub, Instagram/YouTube & Direct Email (one-click copy) | `L / R` Switch Channel · `Esc` Back |

---

## 🧱 Tech Stack & Architecture

<div align="left">

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=flat-square&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router_7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion_12-0055FF?style=flat-square&logo=framer&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_React-070D38?style=flat-square&logo=lucide&logoColor=48ECFF)
![HTML5 Canvas](https://img.shields.io/badge/HTML5_Canvas_2D-E34F26?style=flat-square&logo=html5&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)

</div>

```text
persona3-portfolio/
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD pipeline
├── public/
│   ├── art/                       # Persona 3 Arcana artwork
│   ├── icons/                     # Authentic P3R party silhouettes (char1–char4)
│   ├── images/                    # HD portrait & verified project screenshots
│   ├── media/                     # Looping HD P3R backdrop MP4s & poster fallbacks
│   ├── music/                     # Ad-free local OST tracks (Color Your Night, Memories of You)
│   └── sfx/                       # Menu UI sound effects (hover, confirm, tab, back)
└── src/
    ├── components/
    │   ├── BgmPlayer.jsx          # Liquid Glass HUD, bilingual toggle & persistent audio player
    │   ├── P3Backdrop.jsx         # HD video loop + HiDPI 60fps Canvas caustic/shard engine
    │   ├── PageTransition.jsx     # Route-specific geometric wipe & slam-in transitions
    │   └── SubpageHeader.jsx      # P3R-styled subpage navigation header
    ├── data/cahyaPortfolio.js     # Bilingual (ID/EN) verified portfolio dataset
    ├── pages/                     # HomeMenu, AboutPage, WorksPage, ResumePage, CertsPage, SocialsPage
    ├── styles/persona3.css        # Complete Persona 3 Reload graphic design system
    └── utils/                     # Base-path asset resolver & Web Audio SFX controller
```

---

## 🛠️ Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Lichtttt211/persona3-portfolio.git
cd persona3-portfolio

# 2. Install dependencies
npm install

# 3. Start the Vite dev server
npm run dev

# 4. Build & preview production bundle
npm run build
npm run preview
```

> **Deployment:** Every push to `main` automatically builds with `VITE_BASE_PATH=/persona3-portfolio/` and deploys to **GitHub Pages** via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

---

<div align="center">

### 👤 Built by Cahya Din Ramadhan

[![Portfolio](https://img.shields.io/badge/Live_Portfolio-0052FF?style=for-the-badge&logo=vercel&logoColor=white)](https://lichtttt211.github.io/persona3-portfolio/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/cahya-din-ramadhan/)
[![GitHub](https://img.shields.io/badge/GitHub-070D38?style=for-the-badge&logo=github&logoColor=48ECFF)](https://github.com/Lichtttt211)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/cahyadr._/)

<sub>Inspired by <em>Persona 3 Reload</em> (ATLUS). Fan-made interactive portfolio showcase — all project data &amp; credentials belong to Cahya Din Ramadhan.</sub>

</div>
