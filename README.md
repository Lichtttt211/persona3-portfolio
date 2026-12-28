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
  Featuring a <strong>3-Act Opening Sequence</strong> (Moonlight Classroom Intro → <strong>Live P3R Day Transition</strong> with real lunar phases &amp; remastered clock-tick SFX → auto-playing <em>Color Your Night</em> Main Menu), <strong>native 1080p interactive <code>AWARDS</code></strong> where Makoto opens his hand to levitate 12 Tarot Arcana cards, <strong><code>SOCIAL STATS</code></strong> Venn overlay, <strong>zero-JS pure-GPU subpage idle &amp; particle systems</strong>, 60fps WebGL chroma-key <code>GITHUB</code> Critical Cut-In, and native mobile touch-drag navigation.
</p>

[🚀 Live Demo](https://lichtttt211.github.io/persona3-portfolio/) ·
[📸 Showcase](#-visual-showcase) ·
[✨ Features](#-signature-features) ·
[🎮 Controls & Screens](#-screens--controls) ·
[🛠️ Run Locally](#%EF%B8%8F-local-development)

</div>

---

## 📸 Visual Showcase

### 3-Act Opening Flow — Moonlight Intro → Live Day Transition → Main Menu

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/intro-desktop.png" alt="Act 1 — Moonlight Classroom Intro Splash (Persona 3 Reload — Cahya Portofolio)" width="100%" />
      <br />
      <strong>Act 1 — Moonlight Classroom Intro</strong><br />
      <sub>Diagonal hollow-to-solid white title sweep (<code>CAHYA PORTOFOLIO</code>) with slanted white curtain wipe into Act 2</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/day-transition-desktop.png" alt="Act 2 — Authentic Persona 3 Reload Live Day Transition" width="100%" />
      <br />
      <strong>Act 2 — Live Day Transition (Yesterday → Today)</strong><br />
      <sub>Diagonal cobalt month sash, astronomical moon phases, golden active ring, concentric ripples, Full Moon <code>LIMIT</code> &amp; remastered wind/tick SFX (replayable anytime via Date HUD)</sub>
    </td>
  </tr>
</table>

<br />

<div align="center">
  <a href="https://lichtttt211.github.io/persona3-portfolio/" target="_blank">
    <img src="docs/screenshots/home-desktop.png" alt="Act 3 — Persona 3 Reload Main Menu Desktop" width="100%" />
  </a>
  <br />
  <strong>Act 3 — Main Menu (<code>STATUS</code> · <code>WORKS</code> · <code>RESUME</code> · <code>AWARDS</code> · <code>SOCIAL LINK</code> · <code>GITHUB</code> Cut-In)</strong><br />
  <sub>Seamless 1080p underwater Makoto backdrop, live Date/Moon HUD, auto-playing <em>Color Your Night</em> fade-in &amp; choreographed Liquid Glass HUD</sub>
</div>

<br />

### Interactive Subpages — Modeled Directly on Persona 3 Reload In-Game UI

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/about-desktop.png" alt="STATUS — Authentic Persona 3 Reload STATS Screen" width="100%" />
      <br />
      <strong><code>STATUS</code> — Authentic P3R Stats &amp; Persona Dossier</strong><br />
      <sub>Switchable <code>DOSSIER</code> / <code>SKILLS</code> tabs, 3 SEES cutouts (Makoto, Akihiko, Aigis) with dual-phase idle breathing, hero-tinted Fresnel bubbles &amp; glass shards</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/social-stats-desktop.png" alt="SOCIAL STATS — Interactive P3R Venn Diagram Overlay" width="100%" />
      <br />
      <strong><code>SOCIAL STATS</code> — Interactive Venn &amp; Prism Overlay</strong><br />
      <sub>Triggered via <code>S</code> on Status — expanding charcoal diagonal sheet, translucent Engineering/Academics/Creativity rings &amp; luminous central prism</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/works-desktop.png" alt="WORKS — Velvet Quest Board & P3R Detail Panel" width="100%" />
      <br />
      <strong><code>WORKS</code> — Velvet Quest Board (10 Featured + 8 Archive)</strong><br />
      <sub>Tilted indigo board with seamless pure-GPU diagonal Velvet lattice drift, clickable <code>SORT</code> triangle, glass-sheen HD monitor &amp; hot-pink Rewind trail</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/resume-desktop.png" alt="RESUME — 2-Mode P3R EQUIP Roster & Deep Inspect" width="100%" />
      <br />
      <strong><code>RESUME</code> — 2-Mode P3R <code>EQUIP</code> &amp; Deep Inspect</strong><br />
      <sub>Interactive <code>01</code>–<code>05</code> rows with <code>[E]</code> badges, diagonal stencil shards, live bilingual <code>Effect</code>/<code>Info</code>, DOI links &amp; midnight-navy Deep Inspect diamond</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/certs-desktop.png" alt="AWARDS — Interactive Makoto Hand-Open & Floating 12 Tarot Arcana Cards" width="100%" />
      <br />
      <strong><code>AWARDS</code> — Interactive Makoto Hand-Open &amp; 12 Tarot Cards</strong><br />
      <sub>Native 1080p Makoto sprite with 7-frame hand-opening animation, 2-axis zero-gravity Tarot levitation, dual counter-drifting sunlit ocean &amp; centered Arcana dialogue plaque</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/socials-desktop.png" alt="SOCIAL LINK — Official P3R Rank Plate, 3D Flipping Tarot Card & Monochrome Portraits" width="100%" />
      <br />
      <strong><code>SOCIAL LINK</code> — Rank MAX Hub, 3D Tarot &amp; Pond Ripples</strong><br />
      <sub>Double-sided 3D flipping Tarot card, expanding concentric water-drop ripples, Arcana starlight motes, 1-click <code>COPY ♪</code> (+3 affinity SFX) &amp; 4 breathing SEES portraits</sub>
    </td>
  </tr>
</table>

<br />

### Native Mobile Touch Experience (`390×844` — Zero Horizontal Overflow)

<div align="center">
  <img src="docs/screenshots/home-mobile.png" alt="Mobile Touch-Drag Home Menu & Live Date/Moon HUD" width="320" />
  <br />
  <strong>Native Mobile TouchNav + Live Date/Moon HUD</strong><br />
  <sub>Zero-dead-zone touch-drag menu scrubbing, mobile-optimized pure-GPU particles, scrollable interactive Makoto Awards stage &amp; safe bottom-bar padding</sub>
</div>

---

## ✨ Signature Features

| System | Implementation Highlights |
| :--- | :--- |
| 🌕 **3-Act Opening Flow (Intro → Live Day Transition → Menu)** | Opens with **Act 1** (`P3IntroSplash.jsx` — moonlight classroom & diagonal hollow-to-solid `CAHYA PORTOFOLIO` sweep) → **Act 2** (`P3DayTransition.jsx` — exact P3R calendar cascade `Yesterday → Today`, astronomical moon phases, golden ring, ripples, `LIMIT` roll & remastered subtle wind + 1s clock-tick SFX) → **Act 3** (Home Menu with smooth `720ms` *Color Your Night* fade-in). Click the top-right Date HUD anytime to replay Act 2! |
| 🃏 **Native 1080p Interactive `AWARDS` Stage** | Built around a crisp `960×1080` Makoto cutout & 7-frame hand-opening sprite sheet (`CertsPage.jsx`) over dual counter-drifting sunlit underwater caustic layers (`awards-water-bg.webp`, `11.8 KB`) and 12 rising bubbles. Clicking any award or Makoto's hand opens his palm, zooms the Tarot card, and floats it with 2-axis pure-sine underwater buoyancy (`4.9s × 6.7s`). |
| 🌌 **Zero-JS Pure-GPU Subpage Idles & Particle Engine** | Every route runs bespoke, locked-60fps ambient motion with **0 ms JS/frame** on subpages (`P3Backdrop.jsx` + `persona3.css`): hero-tinted Fresnel bubbles & glass shards (`STATUS`), seamless CSS Velvet lattice drift & preview glass sheen (`WORKS`), `-15°` diagonal stencil shards (`RESUME`), and expanding concentric pond-ripples & Arcana starlight motes (`SOCIAL LINK`). All idle layers auto-pause during portal transitions and respect `prefers-reduced-motion`. |
| 🌊 **Pure-GPU 2-Stage Water-Portal & Dual-Circle Transitions** | Forward (`Home → Subpage`) blends a cubic-Bezier SVG cobalt multiply flood with an off-main-thread WAAPI 36-vertex `CompositeClipPathAnimation` portal (`waterBlobClip.js`). Back (`Esc / Back → Home`) sweeps out via pure-CSS `@property` dual-circle wash (`360ms`, 0 JS/frame) while deferring incoming video/image decode for zero frame hitch. |
| ⚡ **60fps WebGL Chroma-Key Critical Cut-In** | Clicking **`GITHUB`** from the Main Menu triggers Makoto Yuki's animated Persona 3 Reload Critical Cut-In rendered with real-time WebGL chroma-key transparency (`requestVideoFrameCallback`) + official Critical SFX before redirecting (`P3CriticalCutIn.jsx`). |
| 🌙 **Live Real-Time Date, Time-of-Day & Moon Phase HUD** | Authentic top-right P3R calendar (`P3DateMoonHud.jsx`) driven by real local time: live `WEEKDAY / WEEKEND` wave ribbon, `MM/DD` date, inverted day triangle, dynamic time-of-day slot (`Morning` → `Dark Hour`), and astronomically accurate synodic Moon Phase SVG (`LIMIT` countdown to Full Moon). |
| 🎵 **Auto-Playing Persistent 3-Track OST & 8 Authentic P3R SFX** | Native HTML5 Audio pre-unlocks silently during Intro/Day Transition and smoothly fades in **Color Your Night** on Menu arrival (plus **It's Going Down Now** & **Memories of You -Reload-**), paired with 8 authentic P3R sound effects (`hover`, `confirm`, `tab`, `back`, `critical-cutin`, `dive`, `slink-up`, `day-change`) via singleton Web Audio API (`sfx.js`). |
| 📱 **Zero-Dead-Zone Mobile TouchNav & Lean Assets** | `0px` horizontal overflow across all routes, full-screen touch-drag scrubbing, 50% mobile particle throttling, disabled video-overlay backdrop blur on mobile GPUs, and lazy route code-splitting (`8–15 KB` per route). |
| 📚 **Complete Verified Portfolio Dataset** | 3 Arcana dossiers, **10 Featured Projects** + **8 Archive Entries**, Education (UNNES GPA `3.77 / 4.00`), Skills, **4 National/Regency Awards**, **6 Verified Certificates**, and **2 Journal Publications** (incl. SINTA 4 IndoBERT NLP). |

---

## 🎮 Screens & Controls

| Route | P3R Screen | Contents | Keyboard / Touch Controls |
| :---: | :--- | :--- | :--- |
| `/` | **Intro → Day → Menu** | 3-Act opening flow + kinetic command stack (`STATUS`, `WORKS`, `RESUME`, `AWARDS`, `SOCIAL LINK`, `GITHUB` Cut-In) + clickable Date/Moon HUD | `↑` `↓` Navigate · `Enter` Confirm · Click Date HUD to replay Day Transition |
| `/about` | **STATUS** | Authentic P3R `STATS` screen (`DOSSIER` / `SKILLS` tabs, Makoto/Akihiko/Aigis breathing cutouts) + interactive **`SOCIAL STATS`** Venn overlay | `←` `→` or `L / R` Switch Hero · `Q / E` Skills · `S` Social Stats · `Esc` Back |
| `/works` | **WORKS** | Velvet Quest Board with 10 Featured + 8 Archive projects, clickable `SORT` triangle (`Default` ↔ `A–Z`), `NEW` pills & `Scope` panel | `L / R` Filter Category · `↑` `↓` Inspect · Click `SORT` |
| `/resume` | **EQUIP** | Education, Technical Skills, Core Disciplines & Organizations — selectable `01–05` rows, live `Effect`/`Info` & Deep Inspect diamond | `↑` `↓` Select · `Enter` Deep Inspect · `L / R` Switch · `Esc` Back |
| `/certs` | **AWARDS** | Honors & Awards, Verified Certificates & Journals + interactive 1080p Makoto hand-open & 12 floating Tarot Arcana cards | `L / R` Switch Tab · Click row or hand to Open/Flip Tarot · `Esc` Close / Back |
| `/socials` | **SOCIAL LINK** | Official P3R `RANK MAX` hub, 3D flipping Tarot card, pond ripples, bilingual `IKATAN / BOND` log, 1-click `COPY ♪` (+3 affinity SFX) & 4 portraits | `L / R` or Click Tarot to Switch · Click `COPY` · `Esc` Back |

---

## 🧱 Tech Stack & Architecture

<div align="left">

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=flat-square&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router_7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Web Animations API](https://img.shields.io/badge/WAAPI_GPU_Transitions-0055FF?style=flat-square&logo=css3&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL_Shader-990000?style=flat-square&logo=webgl&logoColor=white)
![Web Audio API](https://img.shields.io/badge/Web_Audio_SFX-070D38?style=flat-square&logo=audiomack&logoColor=48ECFF)
![Lucide](https://img.shields.io/badge/Lucide_React-070D38?style=flat-square&logo=lucide&logoColor=48ECFF)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)

</div>

```text
persona3-portfolio/
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD pipeline
├── docs/                          # Repository SVG banner & 10 HD UI screenshots
├── public/
│   ├── art/
│   │   ├── tarot/                 # 12 official Persona 3 Reload Tarot Arcana cards + back.webp (3D flip)
│   │   ├── slink/                 # 4 monochrome Social Link bust portraits (Makoto, Yukari, Mitsuru, Akihiko)
│   │   ├── awards-makoto-*.webp   # Native 1080p Makoto body & 7-frame hand-open sprite sheet
│   │   ├── awards-water-bg.webp   # Seamless sunlit underwater ocean surface texture (11.8 KB)
│   │   ├── intro-moonlight.webp   # Act 1 moonlight classroom intro backdrop
│   │   └── p3r-stat-*.webp        # Full-body STATUS character cutouts (Makoto, Akihiko, Aigis)
│   ├── icons/                     # Authentic P3R party silhouettes (char1–char4) & UI stamps
│   ├── images/                    # HD portrait & verified project screenshots
│   ├── media/                     # Full HD/60fps backdrop MP4s, frame-exact posters & GitHub cut-in MP4
│   ├── music/                     # Ad-free local OST tracks (Color Your Night, It's Going Down Now, Memories of You)
│   └── sfx/                       # 8 authentic P3R SFX (hover, confirm, tab, back, critical, dive, slink-up, day-change)
└── src/
    ├── App.jsx                    # 3-Act opening orchestrator + pure-GPU water-portal & dual-circle router
    ├── components/
    │   ├── BgmPlayer.jsx          # Auto-play fade-in BGM engine, Liquid Glass HUD & bilingual toggle
    │   ├── P3Backdrop.jsx         # HD video backdrops, underwater ocean & zero-JS pure-GPU subpage particles
    │   ├── P3ClickSpark.jsx       # Interactive P3R water-spark pointer feedback
    │   ├── P3CriticalCutIn.jsx    # 60fps WebGL chroma-key Makoto Yuki Critical Cut-In transition
    │   ├── P3DateMoonHud.jsx      # Live local Date, Time-of-Day & astronomical synodic Moon Phase HUD
    │   ├── P3DayTransition.jsx    # Act 2 authentic P3R calendar cascade, golden moon & slanted exit wipe
    │   ├── P3Icons.jsx            # Crisp vector P3R badge & category icons
    │   ├── P3IntroSplash.jsx      # Act 1 moonlight classroom splash & diagonal hollow-to-solid title sweep
    │   ├── P3PinkSlideTrail.jsx   # Hot-pink Rewind sliding afterimage highlight bar
    │   ├── P3SocialStatsOverlay.jsx # Interactive P3R Social Stats Venn diagram & prism overlay
    │   └── SubpageHeader.jsx      # P3R-styled subpage navigation header
    ├── data/cahyaPortfolio.js     # Bilingual (ID/EN) verified portfolio dataset
    ├── pages/                     # HomeMenu, AboutPage, WorksPage, ResumePage, CertsPage, SocialsPage
    ├── styles/persona3.css        # Complete Persona 3 Reload GPU-optimized graphic design system
    └── utils/
        ├── asset.js               # Base-path aware asset URL resolver
        ├── sfx.js                 # Singleton Web Audio API 0ms-latency P3R SFX engine
        ├── transitionContext.js   # Portal layer lifecycle context (idle / incoming / outgoing)
        └── waterBlobClip.js       # 36-vertex pixel-space WAAPI water-portal clip-path generator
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
