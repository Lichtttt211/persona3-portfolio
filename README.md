<div align="center">

<a href="https://lichtttt211.github.io/persona3-portfolio/" target="_blank">
  <img src="docs/p3r-banner.svg" alt="Cahya Portofolio — Persona 3 Reload HD Interactive Portfolio" width="100%" />
</a>

<br />
<br />

[![Live Demo](https://img.shields.io/badge/▶_LAUNCH_LIVE_PORTFOLIO-0052FF?style=for-the-badge&logo=githubpages&logoColor=white)](https://lichtttt211.github.io/persona3-portfolio/)
[![Deploy Status](https://img.shields.io/github/actions/workflow/status/Lichtttt211/persona3-portfolio/deploy.yml?style=for-the-badge&label=DEPLOY&color=070D38&logo=githubactions&logoColor=48ECFF)](https://github.com/Lichtttt211/persona3-portfolio/actions/workflows/deploy.yml)
[![React 19](https://img.shields.io/badge/React_19-070D38?style=for-the-badge&logo=react&logoColor=48ECFF)](https://react.dev/)
[![Vite 6](https://img.shields.io/badge/Vite_6-070D38?style=for-the-badge&logo=vite&logoColor=48ECFF)](https://vite.dev/)
[![WebGL](https://img.shields.io/badge/WebGL_Chroma_Key-070D38?style=for-the-badge&logo=webgl&logoColor=FF2A85)](https://lichtttt211.github.io/persona3-portfolio/)
[![Bilingual](https://img.shields.io/badge/Bilingual-ID_%2F_EN-E60012?style=for-the-badge)](https://lichtttt211.github.io/persona3-portfolio/)

<p>
  <strong>An interactive Full HD web portfolio faithfully modeled after <em>Persona 3 Reload</em>'s iconic UI</strong> — crafted for
  <strong>Cahya Din Ramadhan</strong> (S1 Informatics Engineering, FMIPA UNNES).<br />
  Featuring <strong>6 unique zero-fade Full HD/60fps video backdrops</strong>, a <strong>60fps WebGL chroma-key Makoto Yuki Critical Cut-in</strong>, hot-pink Rewind slide trails, 12 centered Tarot Arcana cards, 4 monochrome Social Link portraits, an ultra-slim Liquid Glass HUD, ad-free persistent dual BGM &amp; authentic P3R UI SFX, and native mobile touch-drag navigation.
</p>

[🚀 Live Demo](https://lichtttt211.github.io/persona3-portfolio/) ·
[📸 Showcase](#-visual-showcase) ·
[✨ Features](#-signature-features) ·
[🎮 Controls & Screens](#-screens--controls) ·
[🛠️ Run Locally](#%EF%B8%8F-local-development)

</div>

---

## 📸 Visual Showcase

### Main Menu — Desktop (`STATUS` · `WORKS` · `RESUME` · `AWARDS` · `SOCIAL LINK` · `GITHUB` Cut-In)

<div align="center">
  <a href="https://lichtttt211.github.io/persona3-portfolio/" target="_blank">
    <img src="docs/screenshots/home-desktop.png" alt="Cahya Portofolio — Persona 3 Reload Home Menu" width="100%" />
  </a>
</div>

<br />

### Interactive Subpages — Modeled Directly on Persona 3 Reload In-Game UI

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/about-desktop.png" alt="STATUS — Authentic Persona 3 Reload STATS Screen" width="100%" />
      <br />
      <strong><code>STATUS</code> — Authentic P3R Stats &amp; Persona Dossier</strong><br />
      <sub>Switchable <code>DOSSIER</code> / <code>SKILLS</code> tabs, 3 SEES cutouts (Makoto, Akihiko, Aigis), cobalt-wedge dossier &amp; dynamic Arcana badges</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/works-desktop.png" alt="WORKS — Quest Ledger & P3R Detail Panel" width="100%" />
      <br />
      <strong><code>WORKS</code> — Quest Ledger (10 Featured + 8 Archive)</strong><br />
      <sub>Hot-pink Rewind slide trail, cobalt title wedge, numbered <code>01</code>–<code>03</code> stripes, cobalt stack chips &amp; <code>STATUS · CLEAR</code> bar</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/resume-desktop.png" alt="RESUME — Equip-Style Roster & Slanted Parallelogram Notes" width="100%" />
      <br />
      <strong><code>RESUME</code> — Equip Roster &amp; Parallelogram Summary</strong><br />
      <sub>4-member P3R party silhouettes (incl. Akihiko Sanada), angled Rewind trail &amp; slanted P3R notes card</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/certs-desktop.png" alt="AWARDS — 12 Tarot Arcana Cards, Certificates & SINTA 4 Research" width="100%" />
      <br />
      <strong><code>AWARDS</code> — 12 Tarot Arcana Cards &amp; Credentials</strong><br />
      <sub>4 National/Regency awards, 6 verified certs &amp; 2 journal publications with centered P3R Tarot cards</sub>
    </td>
  </tr>
</table>

<br />

### Social Link Hub & Native Mobile Touch Experience

<table>
  <tr>
    <td width="68%" align="center" valign="middle">
      <img src="docs/screenshots/socials-desktop.png" alt="SOCIAL LINK — Official P3R Rank Plate & Monochrome Character Portraits" width="100%" />
      <br />
      <strong><code>SOCIAL LINK</code> — Rank MAX Hub &amp; 4 Monochrome Portraits</strong><br />
      <sub>Official P3R Rank Plate, diagonal white slash with Makoto/Junpei/Mitsuru/Akihiko busts, cobalt-wedge <em>Cahya</em> nameplate &amp; Gekkoukan Rooftop loop</sub>
    </td>
    <td width="32%" align="center" valign="middle">
      <img src="docs/screenshots/home-mobile.png" alt="Mobile Touch-Drag Home Menu & Liquid Glass HUD" width="100%" />
      <br />
      <strong>Native Mobile TouchNav</strong><br />
      <sub>Zero-dead-zone touch-drag scrubbing, 1st-tap select / 2nd-tap open &amp; slim Liquid Glass HUD</sub>
    </td>
  </tr>
</table>

---

## ✨ Signature Features

| System | Implementation Highlights |
| :--- | :--- |
| 🎬 **6 Unique Zero-Fade Full HD/60fps Backdrops** | Every route runs its own seamless zero-fade Full HD loop (`1080p` H.264 + instant poster frames): Main Menu water-splash intro → frame-exact `6.10s` loop, Status wheel-symmetry loop, Works, Resume Equip, Awards Makoto MP3 Player, and Social Link Gekkoukan School Rooftop (`P3Backdrop.jsx`). |
| ⚡ **60fps WebGL Chroma-Key Critical Cut-In** | Clicking **`GITHUB`** from the Main Menu triggers Makoto Yuki's animated Persona 3 Reload Critical Cut-In rendered with real-time WebGL chroma-key transparency (`requestVideoFrameCallback`, background decode pause for locked 60fps) + official Critical SFX before redirecting (`P3CriticalCutIn.jsx`). |
| 🩷 **P3R Rewind Hot-Pink Slide Trail** | Authentic translucent hot-pink afterimage bar (`P3PinkSlideTrail.jsx`) glides smoothly (`260ms`) behind active rows and tabs across `WORKS`, `RESUME`, `AWARDS`, and `SOCIAL LINK`. |
| 🃏 **Authentic In-Game P3R Art & Typography** | 12 official Persona 3 Reload Tarot Arcana cards (`public/art/cards/`), 4 monochrome bust portraits (`public/art/slink/`), 3 full-body `STATS` cutouts, and authentic typography pairing (`Arsenal` body + `Montserrat Black Italic` display + `Anton` + `Outfit`). |
| 🧊 **Ultra-Slim Liquid Glass HUD** | Translucent top-right glass HUD across desktop & mobile with instant **`ID / EN` bilingual switching**, track skipper, Play/Pause, volume slider, mute toggle, animated equalizer bars, and SFX toggle (`BgmPlayer.jsx`). |
| 🎵 **Ad-Free Persistent Dual BGM & Authentic SFX** | Native HTML5 Audio plays **Color Your Night** and **Memories of You -Reload-** continuously across route changes without resets, paired with official Persona 3 Reload menu & critical sound effects (`hover`, `confirm`, `tab`, `back`, `critical-cutin`). |
| 📱 **Zero-Dead-Zone Mobile TouchNav** | Built natively for touchscreens with `0px` horizontal overflow across every route — supports full-screen touch-drag menu scrubbing, 1st-tap highlight / 2nd-tap open, and fluid `clamp()` sizing. |
| 📚 **Complete Verified Portfolio Dataset** | 3 Arcana dossiers, **10 Featured Projects** + **8 Archive Entries**, Education (UNNES GPA `3.77 / 4.00`), Skills, **4 National/Regency Awards**, **6 Verified Certificates**, and **2 Journal Publications** (incl. SINTA 4 IndoBERT NLP). |

---

## 🎮 Screens & Controls

| Route | P3R Screen | Contents | Keyboard / Touch Controls |
| :---: | :--- | :--- | :--- |
| `/` | **Main Menu** | Tilted kinetic command stack (`STATUS`, `WORKS`, `RESUME`, `AWARDS`, `SOCIAL LINK`, `GITHUB` Critical Cut-In) | `↑` `↓` Navigate · `Enter` Confirm · Touch-drag scrub |
| `/about` | **STATUS** | Authentic P3R `STATS` screen (`01 Fool`, `DOSSIER` / `SKILLS` tabs, Makoto/Akihiko/Aigis cutouts, cobalt-wedge Skill-Sheet dossier) | `←` `→` or `L / R` Switch Character · `Q / E` Toggle Skills · `Esc` Back |
| `/works` | **WORKS** | 10 Featured Projects + 8 Archive Entries with HD previews, cobalt wedge header, numbered `01`–`03` stripes & `STATUS · CLEAR` bar | `L / R` Filter Category · `↑` `↓` Inspect · Click/Tap select |
| `/resume` | **EQUIP** | Education, Technical Skills, Core Disciplines & Organizations (4 P3R roster tabs + slanted parallelogram notes) | Click/Tap party tabs · `Esc` Back |
| `/certs` | **AWARDS** | Honors & Awards, Verified Certificates & Published Journals + 12 centered Persona 3 Reload Tarot cards | `L / R` Switch Category · `↑` `↓` Browse · Verify links |
| `/socials` | **SOCIAL LINK** | Official P3R `RANK MAX` hub (LinkedIn, GitHub, Instagram/YouTube & Direct Email one-click copy) + 4 monochrome portraits | `L / R` Switch Channel · `Esc` Back |

---

## 🧱 Tech Stack & Architecture

<div align="left">

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=flat-square&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router_7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion_12-0055FF?style=flat-square&logo=framer&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL_Shader-990000?style=flat-square&logo=webgl&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_React-070D38?style=flat-square&logo=lucide&logoColor=48ECFF)
![HTML5 Canvas](https://img.shields.io/badge/HTML5_Canvas_2D-E34F26?style=flat-square&logo=html5&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)

</div>

```text
persona3-portfolio/
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD pipeline
├── docs/                          # Repository SVG banner & fresh HD UI screenshots
├── public/
│   ├── art/
│   │   ├── cards/                 # 12 official Persona 3 Reload Tarot Arcana cards
│   │   ├── slink/                 # 4 monochrome Social Link bust portraits (Makoto, Junpei, Mitsuru, Akihiko)
│   │   └── *.webp                 # Full-body STATUS character cutouts & arcana artwork
│   ├── icons/                     # Authentic P3R party silhouettes (char1–char4) & UI stamps
│   ├── images/                    # HD portrait & verified project screenshots
│   ├── media/                     # 6 zero-fade Full HD/60fps backdrop MP4s, posters & GitHub cut-in MP4
│   ├── music/                     # Ad-free local OST tracks (Color Your Night, Memories of You)
│   └── sfx/                       # Official P3R menu UI & critical cut-in SFX
└── src/
    ├── components/
    │   ├── BgmPlayer.jsx          # Ultra-slim Liquid Glass HUD, bilingual toggle & persistent audio engine
    │   ├── P3Backdrop.jsx         # 6-variant zero-fade HD video loop + HiDPI 60fps Canvas overlay
    │   ├── P3CriticalCutIn.jsx    # 60fps WebGL chroma-key Makoto Yuki Critical Cut-In transition
    │   ├── P3Icons.jsx            # Crisp vector P3R badge & category icons
    │   ├── P3PinkSlideTrail.jsx   # Hot-pink Rewind sliding afterimage highlight bar
    │   ├── PageTransition.jsx     # Route-specific geometric wipe & post-wipe pop-in animation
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

[![Portfolio](https://img.shields.io/badge/Live_Portfolio-0052FF?style=for-the-badge&logo=githubpages&logoColor=white)](https://lichtttt211.github.io/persona3-portfolio/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/cahya-din-ramadhan/)
[![GitHub](https://img.shields.io/badge/GitHub-070D38?style=for-the-badge&logo=github&logoColor=48ECFF)](https://github.com/Lichtttt211)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/cahyadr._/)

<sub>Inspired by <em>Persona 3 Reload</em> (ATLUS). Fan-made interactive portfolio showcase — all project data &amp; credentials belong to Cahya Din Ramadhan.</sub>

</div>
