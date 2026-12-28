// Verified portfolio dataset for Cahya Din Ramadhan (2024-2026)
// Sourced from https://github.com/Lichtttt211/lichtttt211.github.io & LinkedIn

export const PROFILE = {
  brand: "Cahya's",
  brandSub: "_persona",
  fullName: "Cahya Din Ramadhan",
  shortName: "CAHYA D.R.",
  codename: "LICHT // LEADER",
  role: {
    en: "Software Developer · AI & Creative Builder",
    id: "Software Developer · AI & Media Kreatif",
  },
  affiliation: {
    en: "S1 Informatics Engineering — FMIPA Universitas Negeri Semarang (UNNES)",
    id: "S1 Teknik Informatika — FMIPA Universitas Negeri Semarang (UNNES)",
  },
  cohort: {
    en: "Cohort 2024 • Semester 5 • FMIPA UNNES",
    id: "Angkatan 2024 • Semester 5 • FMIPA UNNES",
  },
  location: {
    en: "Semarang / Pemalang, Central Java, Indonesia",
    id: "Semarang / Pemalang, Jawa Tengah, Indonesia",
  },
  gpa: "3.77",
  email: "cahyagans6@students.unnes.ac.id",
  personalEmail: "cahyagans6@gmail.com",
  linkedin: "https://www.linkedin.com/in/cahya-din-ramadhan/",
  github: "https://github.com/Lichtttt211",
  instagram: "https://www.instagram.com/cahyadr._/",
  portfolioLive: "https://lichtttt211.github.io/",
  portrait: "/images/portrait.png",
  bgm: {
    videoId: "j9Sn1nFGQQ8",
    title: "Color Your Night",
    artist: "Lotus Juice & Azumi Takahashi · P3R OST",
    youtubeUrl: "https://www.youtube.com/watch?v=j9Sn1nFGQQ8",
  },
  bgmTracks: [
    {
      id: "color-your-night",
      src: "/music/color-your-night.mp3",
      title: "Color Your Night",
      artist: "Lotus Juice & Azumi Takahashi · P3R OST",
      youtubeUrl: "https://www.youtube.com/watch?v=j9Sn1nFGQQ8",
    },
    {
      id: "memories-of-you",
      src: "/music/memories-of-you.mp3",
      title: "Memories of You -Reload-",
      artist: "Azumi Takahashi · キミの記憶",
      youtubeUrl: "https://youtu.be/H5Qtu8fCycE",
    },
    {
      id: "its-going-down-now",
      src: "/music/its-going-down-now.mp3",
      title: "It's Going Down Now",
      artist: "Lotus Juice & Azumi Takahashi · P3R OST",
      youtubeUrl: "https://youtu.be/4WRwg_-Q5Ls",
    },
  ],
};

export const HERO_STATS = [
  { tag: "GPA", value: "3.77", sub: { en: "/ 4.00 (Sem 4)", id: "/ 4,00 (Sem 4)" }, color: "#00e5ff" },
  { tag: "PRJ", value: "10+", sub: { en: "Web, AI & Media", id: "Web, AI & Media" }, color: "#7ff6ff" },
  { tag: "AWD", value: "04", sub: { en: "Honors Won", id: "Penghargaan" }, color: "#ff335c" },
  { tag: "PUB", value: "02", sub: { en: "Journal Papers", id: "Jurnal Ilmiah" }, color: "#e8c100" },
];

export const ABOUT_PROFILES = [
  {
    id: "profile",
    roleTag: "LEADER",
    roleColor: "#e8c100",
    label: "ABOUT ME",
    subtitle: "INFORMATICS · UNNES",
    arcanaLabel: "0 // THE FOOL",
    portraitTag: "CAHYA DIN RAMADHAN // LEADER",
    portraitSrc: "/images/portrait.png",
    portraitIsPhoto: true,
    stats: [
      { tag: "GPA", value: "3.77", color: "#00e5ff" },
      { tag: "SEM", value: "05", color: "#e8c100" },
    ],
    name: "Cahya Din Ramadhan",
    major: {
      en: "S1 Informatics Engineering · FMIPA UNNES (GPA 3.77 / 4.00)",
      id: "S1 Teknik Informatika · FMIPA UNNES (IPK 3,77 / 4,00)",
    },
    upper: {
      en: [
        "CLASS: Software Developer · ML/CV Builder · Creative Director",
        "Informatics undergraduate (Cohort 2024, Sem 5) based in Semarang & Pemalang.",
        "Building full-stack web & clean-architecture backend systems in Go, Node.js, Java & PHP.",
        "Co-authored peer-reviewed SINTA 4 NLP research (IndoBERT — 91.27% accuracy).",
        "2× 1st Place National Creative Film & Video Winner (UPI & UNDIP).",
      ],
      id: [
        "KELAS: Software Developer · Builder ML/CV · Kreator Media Visual",
        "Mahasiswa S1 Teknik Informatika (Angkatan 2024, Sem 5) di Semarang & Pemalang.",
        "Membangun sistem web full-stack & backend berarsitektur bersih dengan Go, Node.js, Java & PHP.",
        "Co-author jurnal ilmiah terindeks SINTA 4 bidang NLP (IndoBERT — akurasi 91,27%).",
        "Peraih 2× Juara 1 Nasional Film Pendek & Video Kreatif (UPI & UNDIP).",
      ],
    },
    lower: { en: "Core Identity & Status", id: "Identitas & Status Utama" },
  },
  {
    id: "engineering",
    roleTag: "TECH",
    roleColor: "#00e5ff",
    label: "SOFTWARE & AI",
    subtitle: "FULL-STACK & CV/NLP",
    arcanaLabel: "I // THE MAGICIAN",
    portraitTag: "ENGINEER // AI & BACKEND",
    portraitSrc: "/art/p3r-stat-akihiko.webp",
    portraitIsPhoto: false,
    stats: [
      { tag: "ACC", value: "91.3%", color: "#00e5ff" },
      { tag: "STK", value: "26+", color: "#4a8fff" },
    ],
    name: { en: "Systems, Computer Vision & Applied NLP", id: "Sistem Backend, Computer Vision & NLP" },
    major: {
      en: "Burjo 3D · SIDIK YOLOv8 · Konveksi Go/MySQL · SINTARA IoT · IndoBERT",
      id: "Burjo 3D · SIDIK YOLOv8 · Konveksi Go/MySQL · SINTARA IoT · IndoBERT",
    },
    upper: {
      en: [
        "WEB & 3D: Interactive Three.js 3D seating maps, QR ordering, Midtrans Sandbox & multi-role POS.",
        "BACKEND: Clean Repository-Service-Handler architecture in Go & MySQL with atomic transactions.",
        "COMPUTER VISION: SIDIK multi-stage pipeline (YOLOv8 + ResNet50 color + EasyOCR plate reader).",
        "RESEARCH NLP: PPKM Sentiment benchmark (Random Forest, XGBoost, IndoBERT — 0.8429 Macro F1).",
        "IOT & GAME: SINTARA chest-strap wearable telemetry + Last Forest 3D adventure in Unity 6 URP.",
      ],
      id: [
        "WEB & 3D: Denah meja 3D Three.js interaktif, pemesanan QR, Midtrans Sandbox & POS multi-peran.",
        "BACKEND: Arsitektur bersih Repository-Service-Handler di Go & MySQL dengan transaksi atomik.",
        "COMPUTER VISION: Pipeline multi-tahap SIDIK (YOLOv8 + ResNet50 warna + EasyOCR plat nomor).",
        "RISET NLP: Komparasi sentimen PPKM (Random Forest, XGBoost, IndoBERT — Macro F1 0,8429).",
        "IOT & GAME: Wearable chest-strap SINTARA real-time + game 3D Last Forest di Unity 6 URP.",
      ],
    },
    lower: { en: "Engineering & Research Arsenal", id: "Keahlian Rekayasa & Riset AI" },
  },
  {
    id: "creative",
    roleTag: "MEDIA",
    roleColor: "#ff335c",
    label: "CREATIVE & FILM",
    subtitle: "2× 1ST NATIONAL",
    arcanaLabel: "XVII // THE STAR",
    portraitTag: "DIRECTOR // VISUAL MEDIA",
    portraitSrc: "/images/humanity-404.jpg",
    portraitIsPhoto: false,
    stats: [
      { tag: "NAT", value: "2×1ST", color: "#ff335c" },
      { tag: "AWD", value: "04", color: "#e8c100" },
    ],
    name: { en: "National Award-Winning Visual Storytelling", id: "Penceritaan Visual Berprestasi Nasional" },
    major: {
      en: "404: Humanity Not Found · Digital Canvas 2025 · KILMA 2026 · Akar Coffee",
      id: "404: Humanity Not Found · Digital Canvas 2025 · KILMA 2026 · Akar Coffee",
    },
    upper: {
      en: [
        "1ST PLACE NATIONAL: '404: Humanity Not Found' — dialogue-free 2035 short film (PEDIA Audition UPI 2026).",
        "1ST PLACE NATIONAL: Digital Canvas 2025 Creative Video Competition (Universitas Diponegoro).",
        "3RD PLACE NATIONAL: Anti-cyberbullying PSA 'Think It's a Joke?' (KILMA 2026 UNHASY).",
        "CLIENT WORK: End-to-end promotional video concepting, cinematography & editing for Akar Coffee.",
        "STUDIO PIPELINE: Premiere Pro, After Effects, Adobe Lightroom, Figma, Unity & Blender.",
      ],
      id: [
        "JUARA 1 NASIONAL: '404: Humanity Not Found' — film pendek tanpa dialog 2035 (PEDIA Audition UPI 2026).",
        "JUARA 1 NASIONAL: Kompetisi Video Kreatif Digital Canvas 2025 (Universitas Diponegoro).",
        "JUARA 3 NASIONAL: ILM anti-cyberbullying 'Think It's a Joke?' (KILMA 2026 UNHASY).",
        "PROYEK KLIEN: Konsep, sinematografi, dan editing video promosi komersial Akar Coffee.",
        "PIPELINE STUDIO: Premiere Pro, After Effects, Adobe Lightroom, Figma, Unity & Blender.",
      ],
    },
    lower: { en: "Creative Direction & Filmography", id: "Pengarahan Kreatif & Filmografi" },
  },
];

export const FEATURED_WORKS = [
  {
    id: "burjo-mang-kusnadi",
    category: "software-ai",
    categoryLabel: { en: "Web Development", id: "Pengembangan Web" },
    year: "2026",
    title: "Burjo Mang Kusnadi",
    subtitle: {
      en: "Full-stack restaurant operations with 3D seating map & live order tracking",
      id: "Sistem manajemen restoran web dengan denah meja 3D & pelacakan real-time",
    },
    summary: {
      en: "Unified restaurant platform connecting customers, kitchen staff, and owners—featuring QR table ordering, Three.js 3D seat selection, Midtrans Sandbox checkout, POS, and sales analytics.",
      id: "Platform restoran terpadu yang menghubungkan pelanggan, karyawan dapur, dan pemilik—dilengkapi pemesanan QR, denah meja 3D Three.js, pembayaran Midtrans Sandbox, POS, dan analitik penjualan.",
    },
    highlights: {
      en: [
        "QR dine-in and pre-order digital menu optimized for desktop and mobile",
        "Interactive 3D table floor plan powered by Three.js",
        "Live kitchen queue panel, Midtrans Sandbox payments, and owner sales dashboard",
      ],
      id: [
        "Menu digital pemesanan QR di tempat & pre-order untuk desktop maupun mobile",
        "Denah tempat duduk 3D interaktif berbasis Three.js",
        "Panel antrean karyawan, pembayaran Midtrans Sandbox, dan dasbor ringkasan penjualan",
      ],
    },
    tech: ["Node.js", "SQLite", "Three.js", "Midtrans Sandbox"],
    image: "/images/burjo-menu.png",
    secondaryImage: "/images/burjo-3d.png",
    imageFit: "cover",
    link: {
      label: { en: "GitHub Repository", id: "Repository GitHub" },
      url: "https://github.com/Lichtttt211/burjo-mang-kusnadi",
    },
  },
  {
    id: "sidik",
    category: "software-ai",
    categoryLabel: { en: "Computer Vision", id: "Computer Vision" },
    year: "2026",
    title: "SIDIK",
    subtitle: {
      en: "Automated Vehicle Detection, License Plate OCR & Color Classification",
      id: "Sistem Deteksi dan Identifikasi Kendaraan Otomatis",
    },
    summary: {
      en: "Multi-stage computer vision pipeline detecting vehicles and plates (YOLOv8), reading alphanumeric characters (EasyOCR), classifying vehicle colors (ResNet50 + HSV), and identifying Indonesian regional plate codes.",
      id: "Pipeline pengolahan citra multi-tahap untuk mendeteksi kendaraan & plat (YOLOv8), membaca karakter plat (EasyOCR), klasifikasi warna (ResNet50 + HSV), serta pemetaan wilayah registrasi.",
    },
    highlights: {
      en: [
        "Simultaneous vehicle type & bounding-box detection via YOLOv8",
        "License plate OCR with EasyOCR and Indonesian region lookup (e.g., AB → Yogyakarta)",
        "Hybrid vehicle color classification powered by fine-tuned ResNet50 + HSV voting",
      ],
      id: [
        "Deteksi jenis kendaraan dan plat nomor secara simultan menggunakan YOLOv8",
        "Pembacaan karakter plat dengan EasyOCR serta pemetaan wilayah (mis. AB → Yogyakarta)",
        "Klasifikasi warna kendaraan hybrid menggunakan model ResNet50 + HSV voting",
      ],
    },
    tech: ["YOLOv8", "EasyOCR", "ResNet50", "Python"],
    image: "/images/sidik.png",
    imageFit: "contain",
    link: {
      label: { en: "GitHub Repository", id: "Repository GitHub" },
      url: "https://github.com/Lichtttt211/sidik",
    },
  },
  {
    id: "konveksi-mitra-jaya",
    category: "software-ai",
    categoryLabel: { en: "Backend Development", id: "Backend Development" },
    year: "Nov 2026",
    title: "Konveksi Mitra Jaya",
    subtitle: {
      en: "Transactional Go & MySQL worker and wage-history management system",
      id: "Sistem backend pengelolaan pekerja dan riwayat upah berbasis Go & MySQL",
    },
    summary: {
      en: "Clean-architecture backend (Repository / Service / Handler) managing daily & monthly workers, atomic initial wage recording, duplicate prevention, and effective-rate lookup.",
      id: "Backend berarsitektur bersih (Repository / Service / Handler) untuk CRUD pekerja harian/bulanan, pencatatan upah awal dalam satu transaksi, pencegahan duplikasi, dan pencarian tarif efektif.",
    },
    highlights: {
      en: [
        "Worker module: CRUD for daily/monthly staff with single-transaction initial wage logging",
        "Wage history module: nominal & effective-date validation plus duplicate-entry prevention",
        "Modular Repository / Service / Handler clean architecture in Go",
      ],
      id: [
        "Modul Pekerja: CRUD pekerja harian/bulanan dengan pencatatan upah awal dalam satu transaksi",
        "Modul Riwayat Upah: validasi nominal dan tanggal, pencegahan duplikasi, dan tarif efektif",
        "Arsitektur modular Repository / Service / Handler terbuka di GitHub",
      ],
    },
    tech: ["Go", "MySQL", "HTML", "Clean Architecture"],
    image: "/images/konveksi-workers.png",
    imageFit: "cover",
    link: {
      label: { en: "GitHub Repository", id: "Repository GitHub" },
      url: "https://github.com/naxgari/Konveksi_Mitra_Jaya",
    },
  },
  {
    id: "ppkm-sentiment",
    category: "research",
    categoryLabel: { en: "SINTA 4 Publication", id: "Publikasi Jurnal SINTA 4" },
    year: "2026",
    title: "PPKM Sentiment Classification",
    subtitle: {
      en: "Comparing Machine Learning and IndoBERT for Indonesian Twitter/X Sentiment",
      id: "Perbandingan Machine Learning dan IndoBERT untuk Sentimen Twitter PPKM",
    },
    summary: {
      en: "Co-authored peer-reviewed paper in Jurnal Buana Informatika (Vol. 17 No. 2, SINTA 4) benchmarking Random Forest, XGBoost, and IndoBERT — reaching 91.27% accuracy & 0.8429 Macro F1.",
      id: "Publikasi ilmiah co-author di Jurnal Buana Informatika (Vol. 17 No. 2, SINTA 4) membandingkan Random Forest, XGBoost, dan IndoBERT — mencapai akurasi 91,27% dan Macro F1-score 0,8429.",
    },
    highlights: {
      en: [
        "IndoBERT achieved 91.27% accuracy and 0.8429 Macro F1-score on 3-class sentiment",
        "Systematic benchmark against Random Forest and XGBoost baselines (UNNES & UTHM)",
        "Peer-reviewed & indexed in SINTA 4 (DOI: 10.24002/jbi.v17i2.15038)",
      ],
      id: [
        "IndoBERT mencapai akurasi 91,27% dan Macro F1-score 0,8429 pada klasifikasi tiga kelas",
        "Komparasi sistematis terhadap baseline Random Forest dan XGBoost (UNNES & UTHM)",
        "Terpublikasi pada Jurnal Buana Informatika terindeks SINTA 4 (DOI: 10.24002/jbi.v17i2.15038)",
      ],
    },
    tech: ["IndoBERT", "XGBoost", "Random Forest", "NLP"],
    image: "/images/ppkm-sinta4.png",
    imageFit: "cover",
    link: {
      label: { en: "Read DOI Paper", id: "Buka Artikel DOI" },
      url: "https://doi.org/10.24002/jbi.v17i2.15038",
    },
  },
  {
    id: "humanity-404",
    category: "creative",
    categoryLabel: { en: "Short Film • 1st National", id: "Film Pendek • Juara 1 Nasional" },
    year: "2026",
    title: "404: Humanity Not Found",
    subtitle: {
      en: "1st Place National Short Movie — PEDIA Audition 2026 (UPI)",
      id: "Juara 1 Nasional Film Pendek — PEDIA Audition 2026 (UPI)",
    },
    summary: {
      en: "Dialogue-free short film set in 2035 exploring how hyper-connectivity erodes human empathy. Winner of 1st Place National Short Movie with Team JOS (UNNES–UNDIP).",
      id: "Film pendek tanpa dialog berlatar tahun 2035 tentang teknologi yang mengikis hubungan antarmanusia. Meraih Juara 1 Nasional Short Movie bersama tim JOS (UNNES–UNDIP).",
    },
    highlights: {
      en: [
        "1st Place National Short Movie at PEDIA Audition 2026 (UPI)",
        "Pure visual storytelling set in 2035 with zero spoken dialogue",
        "Cross-campus collaboration by Team JOS (UNNES & UNDIP)",
      ],
      id: [
        "Juara 1 Nasional Short Movie di PEDIA Audition 2026 (UPI)",
        "Penceritaan visual murni berlatar tahun 2035 tanpa dialog",
        "Kolaborasi lintas kampus bersama Tim JOS (UNNES & UNDIP)",
      ],
    },
    tech: ["Short Film", "Visual Storytelling", "Editing", "Team JOS"],
    image: "/images/humanity-404.jpg",
    imageFit: "contain",
    link: {
      label: { en: "Watch on YouTube", id: "Tonton di YouTube" },
      url: "https://youtu.be/6ham_wTwqD8?si=jLJHk8BVrDOQxtRe",
    },
  },
  {
    id: "sintara",
    category: "software-ai",
    categoryLabel: { en: "IoT & Health Monitoring", id: "IoT & Monitoring Kesehatan" },
    year: "2025",
    title: "SINTARA",
    subtitle: {
      en: "IoT chest-strap wearable connected to real-time web dashboard & TARA AI",
      id: "Wearable chest strap IoT terintegrasi dashboard web real-time & asisten AI TARA",
    },
    summary: {
      en: "Team IoT health-monitoring prototype combining chest-strap physiological sensors, real-time web dashboard visualization, health trend analytics, and the TARA AI assistant.",
      id: "Prototipe kelompok pemantauan kesehatan berbasis wearable chest strap, sensor IoT, dashboard web real-time, analisis tren kesehatan, serta asisten AI TARA.",
    },
    highlights: {
      en: [
        "Custom sensor wiring and 3D-encased chest-strap wearable prototype",
        "Real-time web telemetry dashboard accessible on desktop and mobile",
        "Health trend analysis charts paired with TARA AI assistant guidance",
      ],
      id: [
        "Perakitan perangkat sensor dan prototipe wearable chest strap bersama tim",
        "Integrasi dashboard monitoring kondisi tubuh real-time lintas desktop dan mobile",
        "Visualisasi tren analisis data kesehatan terhubung dengan asisten AI TARA",
      ],
    },
    tech: ["IoT Hardware", "Sensors", "Web Dashboard", "AI Assistant"],
    image: "/images/sintara-dashboard.jpg",
    secondaryImage: "/images/sintara-wearable.jpg",
    imageFit: "cover",
  },
  {
    id: "bersihuy",
    category: "software-ai",
    categoryLabel: { en: "Digital Service App", id: "Aplikasi Layanan Digital" },
    year: "2026",
    title: "BERSIHUY",
    subtitle: {
      en: "Cleaning service booking app with scheduling & real-time order tracking",
      id: "Aplikasi pemesanan jasa kebersihan dengan penjadwalan & pelacakan pesanan",
    },
    summary: {
      en: "Contributed to service scheduling and live order tracking flows alongside Midtrans Sandbox payments, invoicing, transaction history, messaging, and customer reviews.",
      id: "Kontribusi pada fitur penjadwalan layanan dan pelacakan pesanan, dilengkapi pembayaran Midtrans Sandbox, faktur, riwayat transaksi, percakapan, dan ulasan pelanggan.",
    },
    highlights: {
      en: [
        "Service scheduling flow tailored for recurring and on-demand cleaning bookings",
        "Real-time order tracking timeline from booking confirmation to completion",
        "Integrated Midtrans Sandbox payment, digital invoices, chat, and reviews",
      ],
      id: [
        "Alur penjadwalan layanan kebersihan yang ringkas dan mudah dipahami pelanggan",
        "Timeline pelacakan status pesanan dari konfirmasi hingga selesai",
        "Integrasi pembayaran Midtrans Sandbox, faktur digital, percakapan, dan ulasan",
      ],
    },
    tech: ["Service Scheduling", "Order Tracking", "Midtrans Sandbox", "Mobile UX"],
    image: "/images/bersihuy-home.png",
    secondaryImage: "/images/bersihuy-track.png",
    imageFit: "contain",
  },
  {
    id: "wonderful-teritip",
    category: "software-ai",
    categoryLabel: { en: "Tourism Web Portal", id: "Portal Wisata Web" },
    year: "2026",
    title: "Wonderful Teritip",
    subtitle: {
      en: "Destination catalog, filtering, booking & simulated QR e-tickets for Balikpapan",
      id: "Portal wisata Kelurahan Teritip Balikpapan dengan katalog & e-ticket QR simulasi",
    },
    summary: {
      en: "Digital tourism portal for Kelurahan Teritip, Balikpapan featuring curated destination showcases, category filters, reservation flows, and simulated QR e-ticketing.",
      id: "Portal wisata digital untuk Kelurahan Teritip, Balikpapan dengan katalog destinasi, filter pencarian, reservasi kunjungan, dan simulasi e-ticket QR.",
    },
    highlights: {
      en: [
        "Visual destination catalog showcasing coastal & ecotourism sites in Teritip",
        "Interactive category filtering and reservation flow",
        "Simulated QR e-ticket generation for visitor check-in",
      ],
      id: [
        "Katalog destinasi wisata pesisir dan ekowisata Kelurahan Teritip, Balikpapan",
        "Filter kategori destinasi interaktif dan alur reservasi",
        "Simulasi penerbitan e-ticket QR untuk check-in pengunjung",
      ],
    },
    tech: ["Web Portal", "Destination Catalog", "QR E-Ticket", "UI Design"],
    image: "/images/teritip.jpg",
    imageFit: "cover",
  },
  {
    id: "akar-coffee",
    category: "creative",
    categoryLabel: { en: "Client Video • Freelance", id: "Video Klien • Freelance" },
    year: "2026",
    title: "Akar Coffee",
    subtitle: {
      en: "Promotional video production for Akar Countryside",
      id: "Produksi video promosi untuk Akar Countryside",
    },
    summary: {
      en: "End-to-end freelance commercial project for Akar Countryside covering visual concepting, on-site cinematography, and promotional post-production editing.",
      id: "Proyek komersial freelance untuk Akar Countryside mencakup perencanaan konsep visual, pengambilan gambar di lokasi, dan penyuntingan video promosi.",
    },
    highlights: {
      en: [
        "01 Concept — Visual direction tailored to Akar Countryside brand identity",
        "02 Production — On-location footage capture and ambiance framing",
        "03 Editing — Rhythm-focused promotional cut ready for social channels",
      ],
      id: [
        "01 Konsep — Perencanaan visual sesuai karakter brand Akar Countryside",
        "02 Produksi — Pengambilan gambar suasana dan produk di lokasi",
        "03 Editing — Penyuntingan footage menjadi video promosi yang siap tayang",
      ],
    },
    tech: ["Concepting", "Cinematography", "Video Editing", "Client Work"],
    image: "/images/akar-coffee.png",
    imageFit: "cover",
    link: {
      label: { en: "View on LinkedIn", id: "Lihat di LinkedIn" },
      url: "https://www.linkedin.com/in/cahya-din-ramadhan/",
    },
  },
  {
    id: "digital-canvas",
    category: "creative",
    categoryLabel: { en: "Creative Video • 1st National", id: "Video Kreatif • Juara 1 Nasional" },
    year: "2025",
    title: "Digital Canvas 2025",
    subtitle: {
      en: "1st Place National Creative Video Competition — Universitas Diponegoro",
      id: "Juara 1 Nasional Kompetisi Video Kreatif — Universitas Diponegoro",
    },
    summary: {
      en: "National 1st-place audiovisual entry on sustainable digital economy developed collaboratively with Team JOS (Dieja Pascal, Cahya Din, M. Nabil Fikri).",
      id: "Karya audiovisual peraih Juara 1 Nasional bertema ekonomi digital berkelanjutan, dikembangkan bersama Tim JOS (Dieja Pascal, Cahya Din, M. Nabil Fikri).",
    },
    highlights: {
      en: [
        "1st Place National Creative Video Competition at Universitas Diponegoro (2025)",
        "Themed around sustainable digital economy & creative entrepreneurship",
        "Produced collaboratively by Team JOS",
      ],
      id: [
        "Juara 1 Nasional Kompetisi Video Kreatif Universitas Diponegoro (2025)",
        "Mengangkat tema ekonomi digital berkelanjutan",
        "Diproduksi bersama Tim JOS",
      ],
    },
    tech: ["Creative Video", "Audiovisual", "Editing", "Team JOS"],
    image: "/images/digital-canvas.jpg",
    imageFit: "contain",
    link: {
      label: { en: "Watch Reel on Instagram", id: "Tonton di Instagram" },
      url: "https://www.instagram.com/cahyadr._/reel/DQHkosLCX_M/",
    },
  },
];

export const ARCHIVE_ENTRIES = [
  {
    year: "2026",
    title: "Last Forest (Unity 6 URP)",
    group: "software",
    meta: "C# / Unity 6 / Blender",
    description: {
      en: "Atmospheric 3D adventure game in active development: terrain, dark forest traps, climbing zones & wildlife for Aru.",
      id: "Game petualangan 3D atmosferik dengan Unity 6 (URP): terrain, hutan gelap, zona panjat & rintangan untuk Aru.",
    },
    url: "https://github.com/Lichtttt211/last-forest",
  },
  {
    year: "2026",
    title: "Kelola Gudang (WMS)",
    group: "software",
    meta: "Java Swing / MySQL / JDBC",
    description: {
      en: "Desktop inventory management system with warehouse, product, staff, stock mutation & role-based access control.",
      id: "Aplikasi desktop manajemen inventori gudang, produk, staf, mutasi stok & kontrol akses berbasis peran.",
    },
    url: "https://github.com/Lichtttt211/warehouse-management-system",
  },
  {
    year: "2025",
    title: "SIPRESMA",
    group: "software",
    meta: "PHP / MySQL / XAMPP",
    description: {
      en: "Academic portal handling course registration (KRS), grades, GPA, student achievements & academic risk tracking.",
      id: "Portal akademik untuk KRS, nilai, IPK, prestasi mahasiswa & pemantauan risiko akademik.",
    },
  },
  {
    year: "2024",
    title: "AI Performance in Calculus Learning",
    group: "research",
    meta: "Journal of Education & Technology • Vol. 4 No. 2",
    description: {
      en: "Co-authored survey study examining Informatics students' usage and perceived accuracy of ChatGPT in Calculus.",
      id: "Publikasi ilmiah mengenai studi kasus penggunaan dan persepsi akurasi ChatGPT pada pembelajaran Kalkulus.",
    },
    url: "https://jurnalilmiah.org/journal/index.php/jet/article/view/983",
  },
  {
    year: "Sep 2026",
    title: 'PSA "Think It\'s a Joke?" – KILMA 2026',
    group: "creative",
    meta: "Cameraman & Video Editor • 3rd Place National",
    description: {
      en: "Anti-cyberbullying public service ad for KILMA 2026 (HMP TI UNHASY), handling field cinematography & editing.",
      id: "Iklan layanan masyarakat anti-cyberbullying pada KILMA 2026 (HMP TI UNHASY), kameramen & editor akhir.",
    },
    url: "https://student.unnes.ac.id/verify/award/01a0f5b7-5dff-7253-941a-553ee9c581af/01a0f5b7-5ece-70e0-b4f9-570709f19d5d",
  },
  {
    year: "May 2026",
    title: "Biosensor Paracetamol – IPB",
    group: "creative",
    meta: "Video Editor • After Effects",
    description: {
      en: "Educational video editing on electrochemical paracetamol biosensor research for IPB.",
      id: "Video editor materi edukasi teknologi biosensor elektrokimia parasetamol berbasis jurnal untuk IPB.",
    },
  },
  {
    year: "2025",
    title: "INTERFACE 2025 – HIMA Ilkom UNNES",
    group: "creative",
    meta: "PDD Staff • Figma & After Effects",
    description: {
      en: 'Identity poster, event teaser, monochrome recap, and 3D robot mascot bumper video ("System Ready: Run As One").',
      id: 'Divisi PDD: poster identitas, teaser, recap, dan bumper video bertema "System Ready: Run As One".',
    },
  },
  {
    year: "Jan 2026",
    title: "Noise We Ignore (UNIMED) & Wisuda UNNES 137",
    group: "creative",
    meta: "Short Film & Official Photography • Lightroom",
    description: {
      en: "Environmental short film for HMJ Biologi UNIMED & official graduation documentation for Wisuda UNNES ke-137.",
      id: "Film pendek lingkungan untuk HMJ Biologi UNIMED serta fotografi dokumentasi resmi Wisuda UNNES ke-137.",
    },
    url: "https://www.instagram.com/reel/DUa2Ow8iTEX/?igsh=aWxrM2loOGlmM21h",
  },
];

export const RESUME_SECTIONS = [
  {
    id: "education",
    badge: "I",
    title: "EDUCATION",
    subtitle: "ACADEMIC & RESEARCH BASE",
    rank: 1,
    progress: "3.77 GPA",
    panelTitle: "EDUCATION & PUBLICATIONS",
    rows: [
      {
        index: "01",
        title: "Universitas Negeri Semarang (UNNES) — S1 Informatics Engineering (FMIPA)",
        status: "GPA 3.77 / 4.00",
        metric: "• 3.77",
        equipped: true,
        effect: {
          en: "+Honors Academic Track · FMIPA UNNES",
          id: "+Jalur Akademik Unggulan · FMIPA UNNES",
        },
        info: {
          en: "Maintaining a 3.77 / 4.00 GPA through Semester 4 while shipping full-stack software, applied AI systems, and peer-reviewed papers.",
          id: "Mempertahankan IPK 3,77 / 4,00 hingga Semester 4 sembari membangun software produksi, sistem AI terapan, dan publikasi ilmiah.",
        },
      },
      {
        index: "02",
        title: "Cohort 2024 • Semester 5 — Informatics Engineering",
        status: "IN PROGRESS",
        metric: "▲ SEM 5",
        metricUp: true,
        effect: {
          en: "+Active Software, AI & Multimedia Track",
          id: "+Fokus Rekayasa Software, AI & Multimedia",
        },
        info: {
          en: "Focusing on software architecture, machine learning, computer vision, and interactive web engineering at UNNES.",
          id: "Berfokus pada arsitektur perangkat lunak, machine learning, computer vision, dan pengembangan web interaktif di UNNES.",
        },
      },
      {
        index: "03",
        title: "Jurnal Buana Informatika (SINTA 4, 2026) — PPKM Sentiment ML vs IndoBERT",
        status: "PUBLISHED",
        metric: "▲ 91.3%",
        metricUp: true,
        href: "https://doi.org/10.24002/jbi.v17i2.15038",
        effect: {
          en: "+SINTA-4 Co-Author · IndoBERT 91.27% Acc",
          id: "+Co-Author SINTA-4 · Akurasi IndoBERT 91,27%",
        },
        info: {
          en: "Joint UNNES & UTHM NLP study comparing classical ML vs IndoBERT on Indonesian PPKM policy tweets (Macro F1 0.8429).",
          id: "Riset kolaborasi UNNES & UTHM membandingkan ML klasik vs IndoBERT pada sentimen PPKM (Macro F1 0,8429).",
        },
      },
      {
        index: "04",
        title: "Journal of Education & Technology (2024) — AI Performance in Calculus",
        status: "PUBLISHED",
        metric: "▲ 2024",
        metricUp: true,
        href: "https://jurnalilmiah.org/journal/index.php/jet/article/view/983",
        effect: {
          en: "+Published EdTech AI Benchmark Study",
          id: "+Publikasi Riset Evaluasi AI Pendidikan",
        },
        info: {
          en: "Peer-reviewed study evaluating generative AI reasoning performance on university-level calculus problems.",
          id: "Publikasi ilmiah yang mengevaluasi akurasi penalaran AI dalam menyelesaikan persoalan kalkulus tingkat perguruan tinggi.",
        },
      },
      {
        index: "05",
        title: "SMA Negeri 1 Pemalang — Active in OSIS/Pramuka, TIK & SMANSA Media",
        status: "COMPLETED",
        metric: "• ALUM",
        effect: {
          en: "+Creative Media & Tech Foundation",
          id: "+Fondasi Organisasi, TIK & Media Kreatif",
        },
        info: {
          en: "Built early leadership and multimedia production skills across OSIS/Pramuka, IT club, and school media coverage.",
          id: "Membangun fondasi kepemimpinan, TIK, dan produksi multimedia lewat OSIS/Pramuka, ekstrakurikuler TIK, dan SMANSA Media.",
        },
      },
    ],
    details: {
      en: [
        "Maintaining a 3.77 / 4.00 GPA through Semester 4 in Informatics Engineering at FMIPA UNNES while shipping production software and peer-reviewed papers.",
        "Co-authored SINTA 4 indexed NLP research jointly with UNNES & UTHM researchers (91.27% accuracy, 0.8429 Macro F1 with IndoBERT).",
      ],
      id: [
        "Mempertahankan IPK 3,77 / 4,00 hingga Semester 4 di Teknik Informatika FMIPA UNNES sembari membangun proyek nyata dan publikasi jurnal.",
        "Co-author riset NLP terindeks SINTA 4 bersama tim UNNES & UTHM (akurasi 91,27%, Macro F1 0,8429 menggunakan IndoBERT).",
      ],
    },
  },
  {
    id: "skills",
    badge: "II",
    title: "SKILLS",
    subtitle: "SOFTWARE, AI & STUDIO ARSENAL",
    rank: 2,
    progress: "26+ STACK",
    panelTitle: "TECHNICAL & CREATIVE ARSENAL",
    rows: [
      {
        index: "01",
        title: "Software Dev — Go, Java, PHP, JavaScript / TypeScript, HTML & CSS",
        status: "CORE STACK",
        metric: "▲ 95",
        metricUp: true,
        equipped: true,
        effect: {
          en: "+Clean-Architecture Full-Stack Engineering",
          id: "+Rekayasa Full-Stack Berarsitektur Bersih",
        },
        info: {
          en: "Ships Repository-Service-Handler Go/MySQL backends, Node.js + Midtrans web platforms, and responsive modern React frontends.",
          id: "Membangun backend Go/MySQL (Repository-Service-Handler), platform web Node.js + Midtrans, dan frontend React responsif.",
        },
      },
      {
        index: "02",
        title: "Data & AI — Machine Learning, IndoBERT NLP, YOLOv8, ResNet50, EasyOCR, Gemini",
        status: "APPLIED AI",
        metric: "▲ 92",
        metricUp: true,
        effect: {
          en: "+End-to-End Computer Vision & NLP Pipelines",
          id: "+Pipeline Computer Vision & NLP Terapan",
        },
        info: {
          en: "Trained and deployed YOLOv8 + EasyOCR + ResNet50 hybrid vision systems (SIDIK) and SINTA-4 IndoBERT NLP classifiers.",
          id: "Melatih & mengintegrasikan sistem visi hibrida YOLOv8 + EasyOCR + ResNet50 (SIDIK) serta model NLP IndoBERT SINTA-4.",
        },
      },
      {
        index: "03",
        title: "Dev & Systems — Git/GitHub, Linux/Ubuntu, DevOps, Cisco/PNETLab, MySQL, SQLite",
        status: "VERIFIED",
        metric: "▲ RH124",
        metricUp: true,
        effect: {
          en: "+Red Hat RH124 & Huawei HCIA-AI Certified",
          id: "+Tersertifikasi Red Hat RH124 & Huawei HCIA-AI",
        },
        info: {
          en: "Certified in Red Hat System Administration I, Linux networking, DevOps workflows, and relational database design.",
          id: "Tersertifikasi Red Hat System Administration I, jaringan Linux/Cisco, alur DevOps, serta desain basis data relasional.",
        },
      },
      {
        index: "04",
        title: "3D & Interactive — Three.js, Unity 6 (URP), Blender, Astro, React, GSAP",
        status: "ACTIVE",
        metric: "• 3D/UI",
        effect: {
          en: "+Interactive 3D WebGL & Game-Grade Motion",
          id: "+WebGL 3D Interaktif & Motion Kelas Game",
        },
        info: {
          en: "Builds interactive Three.js 3D floor plans (Burjo Mang Kusnadi), Unity 6 URP scenes, and GPU-composited web interfaces.",
          id: "Membangun denah 3D Three.js interaktif (Burjo Mang Kusnadi), scene Unity 6 URP, dan antarmuka web berbasis GPU.",
        },
      },
      {
        index: "05",
        title: "Creative Studio — Premiere Pro, After Effects, Lightroom, Figma, Cinematography",
        status: "AWARDED",
        metric: "▲ 2× 1ST",
        metricUp: true,
        effect: {
          en: "+2× 1st Place National Audiovisual Winner",
          id: "+Juara 1 Nasional Film & Video Kreatif (2×)",
        },
        info: {
          en: "Directs, shoots, edits, and color-grades national-winning short films and commercial campaigns.",
          id: "Menyutradarai, merekam, mengedit, dan melakukan color grading film pendek juara nasional serta video komersial.",
        },
      },
    ],
    details: {
      en: [
        "Builds clean-architecture Go/MySQL backends (Repository-Service-Handler) and interactive Three.js + Node.js web apps with Midtrans Sandbox.",
        "Trains and deploys applied Computer Vision & Indonesian NLP pipelines (YOLOv8, ResNet50, EasyOCR, IndoBERT, XGBoost, Random Forest).",
        "Certified in Red Hat System Administration I (RH124), Huawei HCIA-AI V3.5, Google Gemini Certified Student, DevOps & Linux Networking.",
      ],
      id: [
        "Membangun backend Go/MySQL berarsitektur bersih (Repository-Service-Handler) dan aplikasi web interaktif Three.js + Node.js dengan Midtrans Sandbox.",
        "Melatih dan mengintegrasikan pipeline Computer Vision & NLP Indonesia (YOLOv8, ResNet50, EasyOCR, IndoBERT, XGBoost, Random Forest).",
        "Tersertifikasi Red Hat System Administration I (RH124), Huawei HCIA-AI V3.5, Google Gemini Certified Student, DevOps & Linux Networking.",
      ],
    },
  },
  {
    id: "services",
    badge: "III",
    title: "DISCIPLINES",
    subtitle: "FOUR CORE FOCUS AREAS",
    rank: 3,
    progress: "4 TRACKS",
    panelTitle: "CORE ENGINEERING & MEDIA TRACKS",
    rows: [
      {
        index: "01",
        title: "Front-end & Interactive Web — QR ordering, Three.js 3D floor plans, multi-role UI",
        status: "READY",
        metric: "▲ WEB",
        metricUp: true,
        equipped: true,
        effect: {
          en: "+High-FPS Responsive & 3D Web Experiences",
          id: "+Pengalaman Web Responsif & 3D 60fps",
        },
        info: {
          en: "Designs tactile multi-role interfaces, QR ordering flows, and interactive 3D spatial layouts optimized for mobile & desktop.",
          id: "Merancang antarmuka multi-role, alur pemesanan QR, dan denah spasial 3D interaktif yang mulus di HP maupun desktop.",
        },
      },
      {
        index: "02",
        title: "Software & Backend — Go, Node.js, Java, PHP, Relational SQL & Midtrans Sandbox",
        status: "READY",
        metric: "▲ API",
        metricUp: true,
        effect: {
          en: "+Atomic Transactions & Clean Service Layers",
          id: "+Transaksi Atomik & Arsitektur Service Bersih",
        },
        info: {
          en: "Engineers reliable REST APIs, payment gateway integrations, inventory tracking, and structured SQL schemas.",
          id: "Mengembangkan REST API yang andal, integrasi payment gateway, pelacakan inventaris, dan skema SQL terstruktur.",
        },
      },
      {
        index: "03",
        title: "ML & Computer Vision — YOLOv8 detection, EasyOCR, ResNet50, IndoBERT NLP",
        status: "READY",
        metric: "▲ AI/CV",
        metricUp: true,
        effect: {
          en: "+Applied Vision Detection & Text Intelligence",
          id: "+Deteksi Visi Terapan & Kecerdasan Teks",
        },
        info: {
          en: "Combines object detection, OCR, image classification, and Indonesian transformer NLP into real working prototypes.",
          id: "Menggabungkan deteksi objek, OCR, klasifikasi citra, dan NLP transformer Indonesia ke dalam prototipe nyata.",
        },
      },
      {
        index: "04",
        title: "Creative Media — Concepting, cinematography, editing, color grading & photography",
        status: "READY",
        metric: "▲ FILM",
        metricUp: true,
        effect: {
          en: "+End-to-End Storytelling & Visual Direction",
          id: "+Storytelling Visual & Penyutradaraan End-to-End",
        },
        info: {
          en: "Delivered freelance commercial video production (Akar Countryside) and national 1st-place short film visuals.",
          id: "Mengerjakan produksi video komersial freelance (Akar Countryside) serta visual film pendek juara 1 nasional.",
        },
      },
    ],
    details: {
      en: [
        "Bridges engineering rigor with visual storytelling — equally comfortable writing atomic SQL transactions, fine-tuning models, or directing a short film.",
        "Delivered freelance commercial video production (Akar Countryside) and end-to-end university web platforms.",
      ],
      id: [
        "Memadukan ketelitian rekayasa perangkat lunak dengan kekuatan visual — mulai dari transaksi SQL atomik, model AI, hingga penyutradaraan film pendek.",
        "Berpengalaman mengerjakan produksi video komersial freelance (Akar Countryside) serta platform web end-to-end.",
      ],
    },
  },
  {
    id: "organizations",
    badge: "IV",
    title: "EXPERIENCE",
    subtitle: "ORGANIZATIONS & LEADERSHIP",
    rank: 4,
    progress: "5 ROLES",
    panelTitle: "ORGANIZATIONAL & FIELD LOG",
    rows: [
      {
        index: "01",
        title: "INTERFACE 2025 — HIMA Ilmu Komputer UNNES (Staff, PDD Division)",
        status: "JUN–SEP 2025",
        metric: "▲ PDD",
        metricUp: true,
        equipped: true,
        effect: {
          en: "+Event Visual Identity & 3D Mascot Bumper",
          id: "+Identitas Visual Event & Bumper Maskot 3D",
        },
        info: {
          en: "Produced identity posters, monochrome event recaps, teasers, and a 3D robot mascot bumper video for HIMA Ilmu Komputer UNNES.",
          id: "Merancang poster identitas, recap monokrom, teaser acara, dan bumper video maskot robot 3D untuk HIMA Ilmu Komputer UNNES.",
        },
      },
      {
        index: "02",
        title: "UKM CLIC UNNES — Member (Photography & Cinematography)",
        status: "OCT–DEC 2024",
        metric: "• CINE",
        effect: {
          en: "+Campus Cinematography & Camera Craft",
          id: "+Sinematografi & Teknik Kamera Kampus",
        },
        info: {
          en: "Honed lighting, framing, and narrative visual pacing through hands-on photography and filmmaking sessions.",
          id: "Memperdalam teknik pencahayaan, komposisi kamera, dan ritme naratif lewat produksi foto serta film kampus.",
        },
      },
      {
        index: "03",
        title: "Pramuka & Ekstrakurikuler TIK — SMA N 1 Pemalang (Secretary)",
        status: "2022–2023",
        metric: "• SEC",
        effect: {
          en: "+Leadership, Administration & Tech Club",
          id: "+Kepemimpinan, Administrasi & Klub TIK",
        },
        info: {
          en: "Coordinated documentation, student technology sessions, and organizational operations across school programs.",
          id: "Mengelola dokumentasi, kegiatan ekstrakurikuler TIK, serta koordinasi operasional program sekolah.",
        },
      },
      {
        index: "04",
        title: "Relawan Kebaikan Pemalang — Volunteer Member (Social Drive)",
        status: "MAR–APR 2022",
        metric: "• SOC",
        effect: {
          en: "+Community Outreach & Field Coordination",
          id: "+Aksi Sosial & Koordinasi Lapangan",
        },
        info: {
          en: "Participated in local community outreach and grassroots social drives in Pemalang.",
          id: "Berpartisipasi langsung dalam kegiatan aksi sosial dan koordinasi lapangan bersama komunitas di Pemalang.",
        },
      },
      {
        index: "05",
        title: "Freelance Creative & Software Collaborator — Team JOS & Akar Coffee",
        status: "ACTIVE",
        metric: "▲ LIVE",
        metricUp: true,
        effect: {
          en: "+Cross-Campus UNNES–UNDIP & Brand Production",
          id: "+Kolaborasi Lintas Kampus & Produksi Brand",
        },
        info: {
          en: "Collaborates across UNNES & UNDIP with Team JOS on national-winning films and builds software/video assets for brands.",
          id: "Berkolaborasi lintas kampus UNNES–UNDIP bersama Tim JOS menjuarai kompetisi nasional serta mengerjakan proyek software & video brand.",
        },
      },
    ],
    details: {
      en: [
        "Designed identity posters, monochrome recaps, event teasers, and 3D robot mascot bumper video for INTERFACE 2025 HIMA Ilmu Komputer UNNES.",
        "Collaborates across UNNES & UNDIP with Team JOS to win national multimedia & short-film competitions.",
      ],
      id: [
        "Merancang poster identitas, teaser, recap monokrom, dan bumper video maskot 3D untuk INTERFACE 2025 HIMA Ilmu Komputer UNNES.",
        "Berkolaborasi lintas kampus UNNES & UNDIP bersama Tim JOS menjuarai kompetisi multimedia dan film pendek nasional.",
      ],
    },
  },
];

export const CERT_CATEGORIES = [
  {
    id: "honors",
    role: "AWARDS",
    roleColor: "#e8c100",
    label: "HONORS & AWARDS",
    subtitle: "04 NATIONAL & REGENCY",
    stats: [
      { tag: "WIN", value: "04", color: "#e8c100" },
      { tag: "1ST", value: "2×", color: "#ff335c" },
    ],
    items: [
      {
        text: "PEDIA AUDITION 2026 — 1ST PLACE NATIONAL SHORT MOVIE (UPI)",
        sub: "404: Humanity Not Found • Team JOS (UNNES–UNDIP)",
        pillLabel: "RANK",
        pillValue: "1ST NAT",
        isNew: true,
        href: "https://youtu.be/6ham_wTwqD8?si=jLJHk8BVrDOQxtRe",
      },
      {
        text: "DIGITAL CANVAS 2025 — 1ST PLACE NATIONAL CREATIVE VIDEO (UNDIP)",
        sub: "Sustainable Digital Economy Audiovisual • Universitas Diponegoro",
        pillLabel: "RANK",
        pillValue: "1ST NAT",
        isNew: true,
        href: "https://www.instagram.com/cahyadr._/reel/DQHkosLCX_M/",
      },
      {
        text: "KILMA 2026 — 3RD PLACE NATIONAL PUBLIC SERVICE AD (UNHASY)",
        sub: 'Anti-Cyberbullying PSA "Think It\'s a Joke?" • Verified by UNNES',
        pillLabel: "RANK",
        pillValue: "3RD NAT",
        isNew: true,
        href: "https://student.unnes.ac.id/verify/award/01a0f5b7-5dff-7253-941a-553ee9c581af/01a0f5b7-5ece-70e0-b4f9-570709f19d5d",
      },
      {
        text: "GLADI WIDYA SASRA BIRAWA III — 2ND PLACE REGENCY PSA (PEMALANG)",
        sub: "Iklan Layanan Masyarakat Putra • 2023",
        pillLabel: "RANK",
        pillValue: "2ND REG",
        isNew: false,
        href: "https://www.instagram.com/reel/Culks3GNdSa/",
      },
    ],
  },
  {
    id: "certs",
    role: "CERTS",
    roleColor: "#00e5ff",
    label: "VERIFIED CERTS",
    subtitle: "06 INDUSTRY CREDENTIALS",
    stats: [
      { tag: "CRT", value: "06", color: "#00e5ff" },
      { tag: "STS", value: "VALID", color: "#00e676" },
    ],
    items: [
      {
        text: "RED HAT: SYSTEM ADMINISTRATION I (RH124–RHA) VER. 10",
        sub: "Oct 2026 • 40 Hours • Credly Verified Badge",
        pillLabel: "ISSUER",
        pillValue: "RED HAT",
        isNew: true,
        href: "https://www.credly.com/badges/4500dcc4-8c10-42e1-99ff-6ef088dd85da",
      },
      {
        text: "GOOGLE FOR EDUCATION: GEMINI CERTIFIED UNIVERSITY STUDENT",
        sub: "Jul–Oct 2026 • Accredible Verified",
        pillLabel: "ISSUER",
        pillValue: "GOOGLE",
        isNew: true,
        href: "https://edu.google.accredible.com/f8d95a2b-2f17-43e2-8dde-6e2b31b2731b#acc.7YcPLfDx",
      },
      {
        text: "HUAWEI TALENT: AI EXPERT — HCIA-AI V3.5",
        sub: "Apr 2025 • Credential ID: EBG20250405010763",
        pillLabel: "ISSUER",
        pillValue: "HUAWEI",
        isNew: false,
        href: null,
      },
      {
        text: "DICODING INDONESIA: BELAJAR DASAR-DASAR DEVOPS & FINANCIAL LITERACY",
        sub: "Apr 2025 – Jan 2026 • Verified Certificate",
        pillLabel: "ISSUER",
        pillValue: "DICODING",
        isNew: false,
        href: "https://www.dicoding.com/certificates/72ZD5RL4LZYW",
      },
      {
        text: "WADHWANI FOUNDATION: IGNITE INDONESIA (ENTREPRENEURSHIP)",
        sub: "Apr 2026 • Business Modeling Verified Certificate",
        pillLabel: "ISSUER",
        pillValue: "WADHWANI",
        isNew: true,
        href: "https://web.certificate.wfglobal.org/en/certificate?certificateId=69eb6f351b3257329ac58ca1",
      },
      {
        text: "ID-NETWORKERS: LINUX, BASIC NETWORKING, PNETLAB & CISCO DASAR",
        sub: "Nov–Dec 2024 • 4 Verified Networking Courses",
        pillLabel: "ISSUER",
        pillValue: "IDN.ID",
        isNew: false,
        href: "https://lms.idn.id/?p=1065&certificate_id=IDN-1733411512-4357-48524",
      },
    ],
  },
  {
    id: "research",
    role: "PAPER",
    roleColor: "#ff335c",
    label: "PUBLICATIONS",
    subtitle: "02 PEER-REVIEWED PAPERS",
    stats: [
      { tag: "DOI", value: "02", color: "#ff335c" },
      { tag: "IDX", value: "SINTA4", color: "#7ff6ff" },
    ],
    items: [
      {
        text: "PPKM SENTIMENT CLASSIFICATION: MACHINE LEARNING VS INDOBERT",
        sub: "Jurnal Buana Informatika Vol. 17 No. 2 (2026) • SINTA 4 • 91.27% Acc",
        pillLabel: "INDEX",
        pillValue: "SINTA 4",
        isNew: true,
        href: "https://doi.org/10.24002/jbi.v17i2.15038",
      },
      {
        text: "AI PERFORMANCE IN CALCULUS LEARNING (CHATGPT CASE STUDY)",
        sub: "Journal of Education & Technology Vol. 4 No. 2, pp. 193–202 (2024)",
        pillLabel: "JOURNAL",
        pillValue: "JET 2024",
        isNew: false,
        href: "https://jurnalilmiah.org/journal/index.php/jet/article/view/983",
      },
    ],
  },
];

export const SOCIAL_CHANNELS = [
  {
    id: "linkedin",
    role: "PRO",
    roleColor: "#00a0dc",
    label: "LINKEDIN",
    handle: "/in/cahya-din-ramadhan",
    href: "https://www.linkedin.com/in/cahya-din-ramadhan/",
    stats: [
      { tag: "NET", value: "OPEN", color: "#00a0dc" },
      { tag: "PRO", value: "UNNES", color: "#00e676" },
    ],
    links: [
      {
        text: "LINKEDIN PROFILE — CAHYA DIN RAMADHAN",
        pillLabel: "STAT",
        pillValue: "ACTIVE",
        isNew: true,
        href: "https://www.linkedin.com/in/cahya-din-ramadhan/",
      },
      {
        text: "ORIGINAL ASTRO PORTFOLIO — LICHTTTT211.GITHUB.IO",
        pillLabel: "LIVE",
        pillValue: "WEB",
        isNew: false,
        href: "https://lichtttt211.github.io/",
      },
    ],
  },
  {
    id: "github",
    role: "DEV",
    roleColor: "#7ff6ff",
    label: "GITHUB",
    handle: "@Lichtttt211",
    href: "https://github.com/Lichtttt211",
    stats: [
      { tag: "REPO", value: "07+", color: "#7ff6ff" },
      { tag: "CODE", value: "OPEN", color: "#00e5ff" },
    ],
    links: [
      {
        text: "GITHUB PROFILE — LICHTTTT211",
        pillLabel: "USER",
        pillValue: "OPEN",
        isNew: true,
        href: "https://github.com/Lichtttt211",
      },
      {
        text: "SIDIK — YOLOV8 + RESNET50 + EASYOCR VEHICLE PIPELINE",
        pillLabel: "CV",
        pillValue: "PYTHON",
        isNew: true,
        href: "https://github.com/Lichtttt211/sidik",
      },
      {
        text: "BURJO MANG KUSNADI — NODE.JS + THREE.JS 3D RESTAURANT",
        pillLabel: "WEB",
        pillValue: "3D POS",
        isNew: false,
        href: "https://github.com/Lichtttt211/burjo-mang-kusnadi",
      },
      {
        text: "LAST FOREST — 3D ADVENTURE GAME IN UNITY 6 (URP)",
        pillLabel: "GAME",
        pillValue: "C# 3D",
        isNew: false,
        href: "https://github.com/Lichtttt211/last-forest",
      },
    ],
  },
  {
    id: "instagram",
    role: "FILM",
    roleColor: "#ff335c",
    label: "INSTAGRAM & YT",
    handle: "@cahyadr._",
    href: "https://www.instagram.com/cahyadr._/",
    stats: [
      { tag: "AWD", value: "2×1ST", color: "#ff335c" },
      { tag: "REEL", value: "LIVE", color: "#e8c100" },
    ],
    links: [
      {
        text: "INSTAGRAM — @CAHYADR._",
        pillLabel: "SOC",
        pillValue: "ACTIVE",
        isNew: true,
        href: "https://www.instagram.com/cahyadr._/",
      },
      {
        text: "WATCH '404: HUMANITY NOT FOUND' (1ST PLACE UPI 2026)",
        pillLabel: "YT",
        pillValue: "FILM",
        isNew: true,
        href: "https://youtu.be/6ham_wTwqD8?si=jLJHk8BVrDOQxtRe",
      },
      {
        text: "WATCH DIGITAL CANVAS 2025 REEL (1ST PLACE UNDIP)",
        pillLabel: "IG",
        pillValue: "REEL",
        isNew: false,
        href: "https://www.instagram.com/cahyadr._/reel/DQHkosLCX_M/",
      },
    ],
  },
  {
    id: "email",
    role: "MAIL",
    roleColor: "#e8c100",
    label: "DIRECT CONTACT",
    handle: "cahyagans6@students.unnes.ac.id",
    href: "mailto:cahyagans6@students.unnes.ac.id",
    stats: [
      { tag: "LOC", value: "SMG", color: "#e8c100" },
      { tag: "RSP", value: "FAST", color: "#00e676" },
    ],
    links: [
      {
        text: "CAMPUS EMAIL: CAHYAGANS6@STUDENTS.UNNES.AC.ID",
        pillLabel: "COPY",
        pillValue: "UNNES",
        isNew: true,
        copyValue: "cahyagans6@students.unnes.ac.id",
        href: "mailto:cahyagans6@students.unnes.ac.id",
      },
      {
        text: "PERSONAL EMAIL: CAHYAGANS6@GMAIL.COM",
        pillLabel: "COPY",
        pillValue: "GMAIL",
        isNew: false,
        copyValue: "cahyagans6@gmail.com",
        href: "mailto:cahyagans6@gmail.com",
      },
      {
        text: "LOCATION: SEMARANG / PEMALANG, CENTRAL JAVA, ID",
        pillLabel: "BASE",
        pillValue: "WIB",
        isNew: false,
        href: null,
      },
    ],
  },
];
