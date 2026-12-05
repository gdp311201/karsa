# Karsa

> Undangan pernikahan digital dengan personalisasi AI.
> _"Undangan yang mengerti hati."_

Karsa adalah platform undangan pernikahan digital yang dirancang untuk
memberikan pengalaman Premium ala cetakan mewah — envelope opening,
scroll-snap page-by-page, animasi sinematik — dengan layer AI yang
membantu pasangan menulis love story, membalas ucapan tamu, dan
menyarankan desain yang cocok.

Dibangun dengan strategi **AMATI - TIRU - MODIFIKASI** pada referensi
visual envelope.id (audit visual + clean-room rebuild, tanpa menyalin
source code proprietary).

## Stack

- **Next.js 16** App Router + Turbopack
- **TypeScript** strict
- **Tailwind CSS v4** + tw-animate-css
- **Framer Motion** untuk animasi & transisi
- **shadcn/ui** + Radix primitives
- **Prisma** (sqlite di dev, akan pindah ke Supabase di produksi)
- **lucide-react** icons
- **z-ai-web-dev-sdk** (LLM/AI integrasi masa depan)

## Demo routes

| Route                              | Deskripsi                                   |
| ---------------------------------- | ------------------------------------------- |
| `/`                                | Landing page Karsa (11 section)             |
| `/invitation/arya-andrea`          | Demo undangan Elegant — Heritage template   |
| `/invitation/senja-arya-rani`      | Demo undangan Immersive — Arcana template   |
| `/digital-guestbook`               | Sub-halaman: digital guest book             |
| `/custom-prewedding`               | Sub-halaman: custom prewedding service      |

Tambah `?to=Nama%20Tamu` di URL undangan untuk personalisasi greeting.

## Pengembangan lokal

```bash
bun install          # atau npm install / pnpm install
bun run dev          # http://localhost:3000
```

Build produksi:

```bash
bun run build
bun run start
```

## Deploy ke Vercel

1. Push repo ini ke GitHub.
2. Buat project baru di <https://vercel.com/new> dan import repo.
3. Framework preset: **Next.js** (auto-detected).
4. Tidak perlu environment variable apa pun untuk demo ini (AI masih mock,
   RSVP memakai in-memory store).
5. Deploy. Production URL otomatis dari Vercel.

> Catatan: pada demo ini RSVP ucapan disimpan in-memory dan akan reset
> setiap cold start. Integrasi Supabase untuk persistence ucapan + auth
> tamu ada di phase berikutnya.

## Struktur direktori

```
src/
  app/
    api/
      ai/love-story/    # POST: mock AI love story writer
      ai/design-match/  # POST: mock AI design match quiz
      rsvp/             # GET/POST: wishes (in-memory)
    invitation/[slug]/  # Dynamic invitation page (template-JSON driven)
    digital-guestbook/  # Sub-page
    custom-prewedding/  # Sub-page
    layout.tsx
    page.tsx            # Landing
  components/
    karsa/
      landing/          # 11 landing sections
      invitation/       # Envelope, Cover, Mempelai, Love Story, Event,
                        # Countdown, RSVP, Gallery, Amplop, IG Story, Footer
      section.tsx       # Generic reveal-on-scroll wrapper
      reveal.tsx
    ui/                 # shadcn/ui primitives
  data/
    invitation-template.ts   # Typed schema + 2 demo invitations
  hooks/
  lib/
    db.ts               # Prisma client
    rsvp-store.ts       # In-memory wishes store (MVP)
    utils.ts            # cn() helper
```

## Spec & Audit

Lihat [`download/Karsa_Spec_Sheet.md`](./download/Karsa_Spec_Sheet.md)
untuk audit visual lengkap referensi yang dipakai sebagai inspiration
dan design tokens yang dipakai Karsa.

## Lisensi & legal

Source code Karsa adalah proprietary. Audit visual referensi dilakukan
dengan observasi publik (computed styles, struktur DOM) tanpa
menyalin source code proprietary pihak lain.
