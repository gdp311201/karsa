# Karsa — High-Fidelity Spec Sheet (Source of Truth)

> Rebuild spec hasil audit visual envelope.id. Dokumen ini jadi acuan tunggal untuk rebuild Karsa supaya *fidelity* tinggi ke envelope.id (struktur, section flow, copy pattern, UX), tapi kode 100% milik Karsa + layer AI differentiation. **Bukan clone source code** — ini observasi & re-ekspresi.

---

## 0. Brand Direction Karsa

| Item | Keputusan |
|---|---|
| Nama | **Karsa** (karsa.id) — "karsa" = kehendak/hati (Kawi) |
| Tagline | "Undangan yang mengerti hati" |
| Market | Pernikahan Indonesia, tone emosional-premium |
| Differentiation | **AI personalisasi** (love story writer, auto-balas ucapan, design match quiz, voice memo mempelai) |
| Palet | Adopt envelope-like foundation: **dark ink #0E1410 / champagne gold #C9A96A / cream #F6F0E6** + signature accent **terracotta-clay #B5634A** (utk AI/heart theme) |
| Tipografi | Headline serif **Fraunces** (atau Cormorant Garamond utk script), body **Inter**, accent script utk nama pasangan |
| Bahasa | Indonesia (copy marketing & undangan), beberapa label Inggris kepretis kayak envelope ("THE WEDDING OF", "OPEN INVITATION") |

---

## 1. Marketing Landing (`/`) — Section Flow (audit envelope.id)

Urutan & pola copy dijiplak struktur, isi ditulis ulang milik Karsa.

1. **Navbar** — transparan di hero → solid on scroll. Menu: `Cara Kerja • Testimoni • Paket • Katalog • FAQ` + `Dashboard` (kanan). Logo kiri. CTA `Buat Undangan`.
2. **Hero** — headline besar italic accent: `An invitation your guests will *remember*` (versi Karsa: `Undangan yang tamu lu akan *ingat selamanya*`). Subhead 1 kalimat emosional. 2 CTA: `Buat Undangan` / `Katalog Desain`. Indikator scroll.
3. **What We Believe** — heading `A memorable wedding starts with a *memorable invitation.*`. 3 pilar: **Emotion First**, **Beauty In The Details**, **Effortless Sharing**. Tambah pilar ke-4 / highlight: **AI yang Mengerti** (differentiation Karsa). Tiap pilar 2-3 kalimat.
4. **The Process** — `Tiga langkah praktis, undangan siap dibagikan.` 3 step numbered: (1) Pilih paket & desain, (2) Lengkapi detail acara, (3) Bagikan ke tamu. Tiap step 1 kalimat.
5. **AI Spotlight** (UNIK KARSA) — showcase 4 fitur AI: Love Story Writer, Ucapan Otomatis, Design Match Quiz, Voice Memo (coming soon). Kartu dengan ikon + deskripsi.
6. **Packages** — 3 tier: **Essential** / **Premium** (badge "Paling Laris") / **Royal**. Harga Karsa: Rp350K / Rp500K / Rp950K (lifetime). Strikethrough "normal price" utk urgensi. Checklist fitur per tier.
7. **Design Collection** — tab switcher 2 series: **ELEGANT SERIES** & **IMMERSIVE SERIES**. Grid kartu desain. Lihat §3 utk detail.
8. **Testimonials** — 3-4 testimoni pasangan (nama, tanggal, kutipan, rating bintang).
9. **FAQ** — accordion 6 Q&A (garansi, revisi, pembayaran, durasi, musik, tamu max).
10. **Final CTA** — band gelap: `Siap wujudkan undangan spesialmu?` + tombol `Konsultasi Gratis`.
11. **Footer** — kolom: Produk (Undangan, e-Guestbook, Custom Prewedding) / Perusahaan (Tentang, Testimoni, FAQ) / Legal (Syarat, Privasi). Sosial IG/TikTok/WA. Copyright.

---

## 2. Sub-pages Produk (audit)

### 2a. Digital Guestbook / e-Guestbook (`/digital-guestbook`)
- Navbar: `ABOUT • THE PROCESS • FREE CONSULT`
- Hero: badge `e-Guestbook by Karsa`, headline `A perfect *entrance* for your wedding`, subhead `Registrasi tamu yang cepat, akurat, dan elegan untuk hari spesialmu.`
- **#why** — 3 poin: (1) Seamless check-in — 3 mekanisme: **Scan QR / Cari Nama / Input Manual**; (2) Real-time & integrated — pax, tamu VIP, nomor meja, pendataan angpao, 1 dashboard; (3) Modern & elegant touch.
- **#steps** — `Step-by-step Process`, dari undangan → hari-H, terintegrasi.
- **#consult** — CTA `Siap buat *kesan modern* untuk hari spesialmu? Konsultasi sekarang.` Pricing `Mulai dari Rp1.050.000, free undangan digital.` Tombol `Konsultasi Gratis`.
- Cross-link ke Signature Design Collection + Custom Prewedding.

### 2b. Custom Prewedding (`/custom-prewedding`)
- Navbar: `ABOUT • DEMO • BOOK NOW • FAQ`
- Hero: `More Than an Invitation. It's Your *Love Story.*`, subhead `Undangan 3D immersive yang eksklusif dan sangat personal dari momen preweddingmu.`
- **#about** — `An Invitation That Feels *Personal*`. 3 pilar: Personalized Invitation (eksklusif dari foto prewed), Immersive Storytelling (3D scroll), Integrated Features (RSVP, galeri, amplop, link personal tamu).
- **#demo** — `Try the *Experience.*` + portfolio grid (4 pasangan demo).
- **#book** — `Siap wujudkan *undangan spesialmu?*` `Mulai dari Rp950.000. Slot terbatas.` + promo banner `June Delights ✨ Booking sekarang & dapatkan FREE Digital Guestbook.` Tombol `Konsultasi & Booking`.
- **#faq** — accordion (proses custom, durasi, revisi, syarat foto, pricing detail).

---

## 3. Design Catalog — 2 Series, 13 Desain (audit envelope.id/#catalog)

> Catatan: mapping tab di envelope.id antara fetch & observasi URL demo ada ambiguitas. Untuk Karsa, gua pakai mapping berdasarkan pola URL demo (`-royal-demo` = Elegant/Majestic; tanpa royal = Immersive). Tab labels bebas gua adjust.

### ELEGANT SERIES (Royal / Majestic / Classic) — 5 desain
| Desain | Mood | Badge | Demo ref |
|---|---|---|---|
| Elixir | Majestic • Classic • Timeless | NEW | elixir-royal-demo |
| Heritage | Majestic • Classic • Timeless | NEW | heritage-royal-demo |
| Velvet | Majestic • Classic • Timeless | NEW | velvet-royal-demo |
| Sora | Majestic • Classic • Timeless | NEW | sora-royal-demo |
| Zen | Majestic • Classic • Timeless | NEW | zen-royal-demo |

### IMMERSIVE SERIES (3D / Dreamy / Nature) — 8 desain
| Desain | Mood | Badge | Demo ref |
|---|---|---|---|
| Sunny | Vibrant • Outdoor • Cheerful | NEW | sunny-demo |
| Harmony | Elegant • Warm • Rustic | BEST SELLER | harmony-demo |
| Arcana | Nature • Lush • Dreamy | BEST SELLER | arcana-demo |
| Paradise | Dreamy • Coastal • Soft | — | paradise-demo |
| Sienna | Majestic • Classic • Timeless | — | sienna-demo |
| Roseline | Romantic • Blush • Soft | — | roseline-demo |
| Aether Blue | Fresh • Airy • Breezy | — | aether-blue-demo |
| Aether Red | Romantic • Bold • Passionate | — | aether-red-demo |

**UI katalog**: tab switcher (2 tab) → grid kartu. Tiap kartu: preview image, nama desain (serif), 3 mood tags kecil, badge (BEST SELLER / NEW) pojok. Hover: lift + overlay tombol `Preview`. Untuk Karsa MVP: 1-2 desain live-link ke `/invitation/[slug]`, lainnya tag `segera hadir`.

---

## 4. Live Invitation Demo — Section Flow (audit Arcana/Roseline/Heritage)

Struktur undangan envelope.id (gabungan Elegant + Immersive), ini yang direplikasi di template Karsa:

### Opening / Cover
- **Envelope opening** (Immersive series): wax seal dgn inisial pasangan, flap buka, kartu slide up. Atau **tap-to-open** (Elegant series): "OPEN INVITATION" button.
- Cover: label `THE WEDDING OF` (kecil, letterspaced), nama pasangan (serif besar/script), inisial besar (Elegant: dua huruf besar J & A), tanggal, quote puitis (+ sumber), dan `Dear, [Nama Tamu]` + `Kami mohon maaf apabila terdapat kesalahan penulisan nama/gelar.` (personalisasi per tamu).
- Hashtag pasangan (mis. `#JOurneywithANDREA`).

### Sticky Nav
Menu: `Home • Mempelai • Love Story • Acara • RSVP & Ucapan • Galeri • Amplop`. Smooth scroll ke section.

### Section order (top → bottom)
1. **Opening quote / verse** — ayat (Mark 10:6-9 utk Heritage / Quran verse utk Arcana) atau quote film. Style pull-quote besar.
2. **Mempelai (Groom & Bride)** — label `The GROOM` / `The BRIDE`, nama lengkap, IG handle (link), `Putra/Putri pertama dari Bapak X & Ibu Y`. Foto profil.
3. **Love Story** — timeline 2-3 chapter (tahun: 2019 / 2024 / 2026 atau phase: AWAL BERTEMU / TUNANGAN / PERNIKAHAN). Tiap chapter paragraf naratif.
   - **Layer Karsa**: badge `Ditulis dengan AI Karsa` — love story di-generate dari input mempelai (nama, cara ketemu, tanggal milestone).
4. **Event Details** — Akad (tgl, jam WIB, venue) + Resepsi (tgl, jam, venue). Map embed. **Live streaming** link. Dresscode + color palette tamu.
5. **Countdown** — timer live ke tanggal akad (hari/jam/menit/detik).
6. **RSVP & Wishes** — form: nama, konfirmasi kehadiran (Hadir/Tidak), jumlah tamu (pax), pesan/ucapan. Submit → muncul di **Wishes Wall** real-time.
   - **Layer Karsa**: balasan ucapan otomatis dari mempelai di-generate AI (badge `Balasan AI`).
7. **Galeri** — masonry/grid foto prewed + lightbox.
8. **Wedding Gift / Amplop** — rekening bank (BCA/Mandiri, no + nama), QRIS, alamat kirim hadiah fisik.
9. **Instagram Story Template** — template story tamu (overlay nama pasangan) utk repost.
10. **Footer** — ucapan terima kasih, nav, sosial.

### Floating UI
- **Music toggle** (pojok, persist) — play/pause bg music, animasi disc/bar.
- (Immersive) **scroll progress indicator** & section dots.

---

## 5. Design Tokens Karsa (rebuild target)

```css
/* Palette */
--ink:        #0E1410;   /* bg dark utama */
--ink-soft:   #161D17;
--cream:      #F6F0E6;   /* bg light */
--cream-soft: #EFE7D8;
--gold:       #C9A96A;   /* accent premium */
--gold-deep:  #A88A4E;
--clay:       #B5634A;   /* signature accent Karsa (AI/heart) */
--clay-soft:  #D08A6F;
--text-dark:  #1A1F1B;
--text-muted: #6B6557;

/* Typography */
--font-serif:    'Fraunces', serif;       /* headline */
--font-script:   'Cormorant Garamond', serif; /* nama pasangan, accent */
--font-sans:     'Inter', sans-serif;     /* body */

/* Radius & Shadow */
--radius-sm: 6px;  --radius: 14px;  --radius-lg: 24px;
--shadow-soft: 0 8px 30px rgba(14,20,16,0.08);
--shadow-card: 0 20px 60px rgba(14,20,16,0.12);
```

## 6. Stack
Next.js 16 App Router + TS + Tailwind + Framer Motion. Mock API (`/api/rsvp`, `/api/ai/love-story`, `/api/ai/design-match`). Template JSON-driven invitation. Port 3000, preview-check wajib.

## 6b. Animation & Fidelity Audit — Elixir Royal (live via agent-browser)

**Stack asli envelope.id elegant series**: WordPress + Elementor Pro + jQuery 3.7.1 + `@lottiefiles/lottie-player` + webfontloader (Google Fonts). **Bukan** React/GSAP/Three.js. Animasinya simple & fully re-creatable.

**Palette asli (computed)**: cover & body bg = **pure black `#000000`**, text white, label letterspaced. Elixir Royal pakai BLACK murni. → Untuk Karsa elegant demo, switch dari ink-green ke **black `#0A0A0A` + champagne gold `#C9A96A`** supaya match royal feel-nya.

**Fonts asli (computed)**:
- Label uppercase (`THE WEDDING OF`, `THE GROOM`, `SATURDAY`): **Metropolis**, 12-16px, wide letterspacing, white
- Nama pasangan besar: **Cormorant** (serif)
- Body: **Inter** · Quote/script: Cormorant italic

**Animasi = 5 CSS keyframes** (diekstrak dari stylesheet asli Elixir):
```css
@keyframes move-up   { 0%{top:6rem;opacity:0} 100%{top:0;opacity:1} }
@keyframes fadeInOut { 0%{opacity:0} 20%{opacity:1} 80%{opacity:1} 100%{opacity:0} }
@keyframes fadeIn    { 0%{opacity:0} 100%{opacity:1} }
@keyframes slideDown { 0%{transform:translate(-50%,-50%)} 100%{transform:translate(-50%,calc(-50% + 15px))} }
@keyframes pulse     { 0%{transform:scale(0.9)} 50%{transform:scale(1)} 100%{transform:scale(0.9)} }
```
Trigger: IntersectionObserver → element masuk viewport → tambah `animated` + animation-name, durasi 0.6-1s ease-out.

**Scroll indicator**: `<lottie-player>` 390×200 (mouse/chevron animasi). Karsa pakai CSS+SVG chevron sendiri (bounce `slideDown`+`pulse`) — **gak copy JSON mereka**.

**Floating UI**: 1 fixed `music-and-video` widget pojok + sticky nav-menu.

**Cover flow (Elixir, confirmed live)**: black bg → `THE WEDDING OF` (Metropolis) → big serif names + `&` → nav hint → date `SATURDAY, DD/MM/YYYY` → `Dear, Guest` + apology → big initials + hashtag → verse (Mark 10:6-9) → Groom → Bride → Love Story (title → 2-3 chapters → "Scroll to read more").

## 6c. Scroll-Snap & Reveal System — Elixir (deep audit, round 2)

**"Page-by-page" feel = CSS scroll-snap (BUKAN library smooth-scroll)**:
```css
html, body { scroll-snap-type: y mandatory; }
html { scroll-behavior: smooth; }
/* 17 section, masing-masing: */
section { min-height: 844px; /* = 100vh mobile */ scroll-snap-align: start; }
```
Total page height 14701px, 17 snap-sections full-viewport. **No Lenis/Locomotive** — pure native scroll-snap. Ini yang bikin tiap section nge-snap kayak halaman terpisah saat user scroll.

**Reveal system asli (`.reanimate` custom class, BUKAN Elementor default)**:
- **92 element** pakai `.fade.reanimate` — **cuma opacity fade, 0 slide direction** di page ini
- Base state: `.fade { opacity: 0; transition: opacity 2s; }`
- Reveal: `.fade.reanimate.in-view { opacity: 1; transition: opacity 2s; }` — **duration 2s** (LAMBAT & elegan = rahasia premium feel)
- Slide variants ada di CSS tapi gak dipake di Elixir page ini: `.left` (translateX, opacity 1.5s+transform 2s), `.right` (1s+2s), `.up` (translateY, 1s+2s)
- Trigger: IntersectionObserver tambah `.in-view` saat element masuk viewport

**Insight kunci**: Elixir lebih simple dari assumption awal. Reveal = **opacity 0→1 selama 2 detik**, bukan slide+fade 1s. Kelambatan itu yg bikin "premium". Heading pake `move-up` keyframe (top 6rem→0 + opacity) utk variation, body widgets pake pure fade 2s.

**Background photos**: di `::before` pseudo-element section (bukan inline style), full-bleed cover.

**Rebuild target Karsa elegant demo (update)**:
1. Scroll container: `scroll-snap-type: y mandatory` + `scroll-behavior: smooth` (mobile-first, tapi di desktop bisa optional snap)
2. Tiap major section: `min-h-screen` + `scroll-snap-align: start`
3. Reveal: ganti variant `moveUp` 1s → utk sebagian besar element pakai **`fadeIn` duration 2s ease** (match Elixir); heading boleh tetep `moveUp` utk variation
4. Cover/section bg photos via pseudo-element `::before` full-bleed (atau absolute inset-0 img)

**Rebuild target Karsa elegant demo** (`/invitation/arya-andrea`): black bg + Metropolis labels + Cormorant names + 5 keyframe reveals (Framer Motion `whileInView`, viewport once, amount 0.3, variants `moveUp`/`fadeIn` matching keyframes di atas) + CSS chevron scroll indicator + fixed music widget + parallax halus cover via `useScroll`+`useTransform`.

## 7. Definition of Done (sesi rebuild ini)
- [ ] Landing `/` match section flow §1 (11 section) + copy Bahasa Indonesia milik Karsa
- [ ] Sub-page `/digital-guestbook` (§2a) dan `/custom-prewedding` (§2b)
- [ ] Catalog section dengan 2 tab + 13 desain (§3), 2 live-link ke demo undangan
- [ ] Min 2 live invitation demo: 1 Elegant (Heritage-style, nama pasangan baru) + 1 Immersive (Arcana/Roseline-style), match section flow §4 + AI layer
- [ ] Design tokens §5 diterapin konsisten
- [ ] Responsive mobile-first, gak overflow di 375px
- [ ] Lint clean, preview-check ready, dev server jalan
