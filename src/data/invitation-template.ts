// Karsa invitation template — canonical typed schema + both live demos.
// Spec §4: template-JSON driven invitation consumed by <InvitationExperience />.

export type InvitationTone = "elegant" | "immersive" | "romantic";

export type EventSession = {
  title: string;
  date: string; // ISO date
  time: string;
  venue: string;
  address: string;
  mapUrl: string; // google maps embed url
  dresscode?: string;
  colorPalette?: string[]; // suggested guest palette
  liveStreamUrl?: string; // live streaming / youtube link
};

export type CoupleMember = {
  name: string;
  nickname: string;
  role: string; // "Putra" | "Putri"
  father: string;
  mother: string;
  bio: string;
  monogram: string; // initials
  bigInitial: string; // single large letter (Elegant cover)
  igHandle?: string;
  accent: string; // gradient css
};

export type GalleryImage = {
  id: string;
  alt: string;
  gradient: string;
};

export type BankAccount = {
  bank: string;
  number: string;
  holder: string;
};

export type LoveStoryChapter = {
  phase: string; // e.g. "2019" / "AWAL BERTEMU"
  title: string;
  body: string;
};

export type InvitationData = {
  slug: string;
  designName: string;
  designTags: string[];
  tone: InvitationTone;
  accentSymbol?: string; // ⟡ for immersive
  couple: {
    groom: CoupleMember;
    bride: CoupleMember;
    initials: string;
    namesLine: string; // "Arya & Rani"
    hashtag: string;
  };
  openingVerse: {
    text: string;
    source: string;
  };
  apologyLine: string; // per-tamu apology line
  loveStoryChapters: LoveStoryChapter[];
  loveStory: string; // legacy prose block (kept for backward compat)
  events: EventSession[];
  countdownTarget: string; // ISO datetime
  gallery: GalleryImage[];
  banks: BankAccount[];
  qrisLabel: string;
  giftAddress?: string; // physical gift address
  igStory: {
    headline: string; // couple line
    sub: string;
    hashtag: string;
    gradient: string;
  };
  music: {
    src: string;
    title: string;
  };
};

// ---- shared helpers ----

function weddingDate(monthsAhead = 3, hour = 9): Date {
  const d = new Date();
  d.setMonth(d.getMonth() + monthsAhead);
  d.setDate(Math.min(28, d.getDate()));
  d.setHours(hour, 0, 0, 0);
  return d;
}

// ---- DEMO 1: Arya & Andrea (ELEGANT / Heritage-style) ----

const ELEGANT_WEDDING = weddingDate(3, 10);
const ELEGANT_ISO = ELEGANT_WEDDING.toISOString();

const ELEGANT_GROOM_GRADIENT =
  "linear-gradient(135deg,#0E1410 0%,#2A2620 45%,#C9A96A 100%)";
const ELEGANT_BRIDE_GRADIENT =
  "linear-gradient(135deg,#161D17 0%,#5C2A3E 55%,#C9A96A 100%)";

export const aryaAndrea: InvitationData = {
  slug: "arya-andrea",
  designName: "Heritage",
  designTags: ["Majestic", "Classic", "Timeless"],
  tone: "elegant",
  couple: {
    groom: {
      name: "Arya Wicaksono Hadinata",
      nickname: "Arya",
      role: "Putra",
      father: "Bpk. Drs. Hadinata Wibowo",
      mother: "Ibu. Sri Rejeki Hartono",
      bio: "A banker by trade, a sailor at heart. Arya finds home in long Sunday mornings, vinyl records, and Andrea's laughter echoing through the hallway.",
      monogram: "A",
      bigInitial: "A",
      igHandle: "@arya.hadinata",
      accent: ELEGANT_GROOM_GRADIENT,
    },
    bride: {
      name: "Andrea Calista Permata",
      nickname: "Andrea",
      role: "Putri",
      father: "Bpk. Ir. Permata Adhi",
      mother: "Ibu. Margaretha Tanjung",
      bio: "An architect who sketches in pencil and dreams in gold. Andrea believes every great love deserves a building — and Arya became hers.",
      monogram: "A",
      bigInitial: "A",
      igHandle: "@andrea.permata",
      accent: ELEGANT_BRIDE_GRADIENT,
    },
    initials: "A & A",
    namesLine: "Arya & Andrea",
    hashtag: "#AandAHappilyEverAfter",
  },
  openingVerse: {
    text:
      "Therefore what God has joined together, let no one separate. For from the beginning, two shall become one flesh — and they are no longer two, but one.",
    source: "Mark 10:9",
  },
  apologyLine:
    "Kami mohon maaf apabila terdapat kesalahan penulisan nama/gelar.",
  loveStoryChapters: [
    {
      phase: "2019",
      title: "Awal Bertemu",
      body:
        "A boardroom in Sudirman, a leaking ceiling, and a borrowed umbrella. Arya was there to close a deal; Andrea was there to redesign the very room it rained into. Neither remembers the agenda that day — only the way the other held a coffee cup like it mattered.",
    },
    {
      phase: "2024",
      title: "Tunangan",
      body:
        "Five years of Sunday mornings and shared spreadsheets later, Arya asked the question under a sky full of paper lanterns in Ubud. Andrea said yes before he finished the sentence. The ring was gold, the night was warm, and the world, for one quiet minute, was only theirs.",
    },
    {
      phase: "2026",
      title: "Pernikahan",
      body:
        "Now they stand here, surrounded by the people who shaped them, ready to trade ambition for alliance and weekends for a lifetime. This is not the end of the story — only the page where the chapter title finally reads 'us'.",
    },
  ],
  loveStory:
    "Pertemuan pertama Arya dan Andrea bukan di tempat romantis biasa — melainkan di ruang rapat yang atapnya bocor di kawasan Sudirman. Arya datang untuk menutup kesepakatan; Andrea untuk merancang ulang ruangan itu sendiri. Sebuah payung pinjaman menjadi alasan pertama mereka berbicara.\n\nLima tahun penuh Minggu pagi dan kopi yang tak pernah dingin, Arya melamar Andrea di bawah langit penuh lentera kertas di Ubud. Andrea menjawab 'ya' sebelum Arya selesai bertanya. Cincin itu emas, malam itu hangat, dan untuk satu menit sunyi, dunia hanya milik mereka berdua.\n\nKini mereka berdiri di sini, dikelilingi orang-orang yang membentuk mereka, siap menukar ambisi dengan aliansi dan akhir pekan dengan seumur hidup. Ini bukan akhir cerita — hanya halaman di mana judul bab akhirnya berbunyi 'kita'.",
  events: [
    {
      title: "Akad Nikah",
      date: ELEGANT_ISO,
      time: "10.00 — 12.00 WIB",
      venue: "Gereja Santa Pelagia",
      address: "Jl. H.R. Rasuna Said No. 21, Jakarta Selatan",
      mapUrl:
        "https://www.google.com/maps?q=Gereja+Santa+Pelagia+Jakarta&output=embed",
      dresscode: "Formal · Black Tie Optional",
      colorPalette: ["#0E1410", "#C9A96A", "#F6F0E6", "#B5634A"],
      liveStreamUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
    {
      title: "Resepsi",
      date: ELEGANT_ISO,
      time: "19.00 — 22.00 WIB",
      venue: "The Dharmawangsa Ballroom",
      address: "Jl. Brawijaya Raya No. 26, Jakarta Selatan",
      mapUrl:
        "https://www.google.com/maps?q=The+Dharmawangsa+Jakarta&output=embed",
      dresscode: "Cocktail · Earthy Gold & Cream",
      colorPalette: ["#0E1410", "#C9A96A", "#F6F0E6", "#A88A4E"],
      liveStreamUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
  ],
  countdownTarget: ELEGANT_ISO,
  gallery: [
    { id: "g1", alt: "Sidewalk di Sudirman", gradient: "linear-gradient(135deg,#0E1410 0%,#2A2620 55%,#C9A96A 100%)" },
    { id: "g2", alt: "Lentera Ubud", gradient: "linear-gradient(135deg,#161D17 0%,#5C2A3E 55%,#C9A96A 100%)" },
    { id: "g3", alt: "Cincin emas", gradient: "linear-gradient(135deg,#0E1410 0%,#A88A4E 60%,#F6F0E6 100%)" },
    { id: "g4", alt: "Tangan berpelukan", gradient: "linear-gradient(135deg,#2A2620 0%,#6B4A35 55%,#C9A96A 100%)" },
    { id: "g5", alt: "Ballroom menyala", gradient: "linear-gradient(135deg,#0E1410 0%,#3B2A1E 60%,#C9A96A 100%)" },
    { id: "g6", alt: "Senja Jakarta", gradient: "linear-gradient(135deg,#2A1A14 0%,#B5634A 50%,#C9A96A 100%)" },
    { id: "g7", alt: "Surat cinta", gradient: "linear-gradient(135deg,#0E1410 0%,#1E2620 60%,#A88A4E 100%)" },
    { id: "g8", alt: "Kopi pagi", gradient: "linear-gradient(135deg,#161D17 0%,#6B4A35 55%,#F6F0E6 100%)" },
  ],
  banks: [
    { bank: "BCA", number: "8821103345", holder: "Arya Wicaksono Hadinata" },
    { bank: "Mandiri", number: "1200099887766", holder: "Andrea Calista Permata" },
  ],
  qrisLabel: "Scan QRIS — atas nama Arya & Andrea",
  giftAddress:
    "Jl. Cipete Raya No. 17, Jakarta Selatan 12410 (atas nama Keluarga Hadinata)",
  igStory: {
    headline: "Arya & Andrea",
    sub: "The Wedding · 2026",
    hashtag: "#AandAHappilyEverAfter",
    gradient: "linear-gradient(135deg,#0E1410 0%,#2A2620 50%,#C9A96A 100%)",
  },
  music: {
    src: "https://cdn.pixabay.com/audio/2022/10/30/audio_347a8d3e34.mp3",
    title: "Heritage — musik latar",
  },
};

// ---- DEMO 2: Arya & Rani (IMMERSIVE / Arcana-Roseline-style) ----

const IMMERSIVE_WEDDING = weddingDate(3, 9);
const IMMERSIVE_ISO = IMMERSIVE_WEDDING.toISOString();

const IMMERSIVE_GROOM_GRADIENT =
  "linear-gradient(135deg,#3B2A1E 0%,#B5634A 60%,#C9A96A 100%)";
const IMMERSIVE_BRIDE_GRADIENT =
  "linear-gradient(135deg,#5C2A3E 0%,#B5634A 55%,#E8D5C4 100%)";

export const senjaAryaRani: InvitationData = {
  slug: "senja-arya-rani",
  designName: "Arcana",
  designTags: ["Nature", "Lush", "Dreamy"],
  tone: "immersive",
  accentSymbol: "⟡",
  couple: {
    groom: {
      name: "Arya Pratama Wibawa",
      nickname: "Arya",
      role: "Putra",
      father: "Bpk. Wibawa Sentosa",
      mother: "Ibu. Larasati Dewi",
      bio: "Seorang arsitek yang mencintai kopi pahit dan senja di Bandung. Selalu percaya bahwa ruang-ruang kecil menyimpan cerita paling besar.",
      monogram: "A",
      bigInitial: "A",
      igHandle: "@arya.wibawa",
      accent: IMMERSIVE_GROOM_GRADIENT,
    },
    bride: {
      name: "Rani Maharani Putri",
      nickname: "Rani",
      role: "Putri",
      father: "Bpk. Putra Mahendra",
      mother: "Ibu. Sekar Ayu Lestari",
      bio: "Penulis dan pembaca setia. Mempercayai bahwa kalimat yang tepat bisa membuat seseorang merasa di rumah, di mana pun ia berada.",
      monogram: "R",
      bigInitial: "R",
      igHandle: "@rani.maharani",
      accent: IMMERSIVE_BRIDE_GRADIENT,
    },
    initials: "A & R",
    namesLine: "Arya & Rani",
    hashtag: "#SenjaAryaRani",
  },
  openingVerse: {
    text:
      "Dan di antara tanda-tanda kekuasaan-Nya, Dia menciptakan untukmu pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
    source: "QS. Ar-Rum: 21",
  },
  apologyLine:
    "Kami mohon maaf apabila terdapat kesalahan penulisan nama/gelar.",
  loveStoryChapters: [
    {
      phase: "2019",
      title: "Awal Bertemu",
      body:
        "Pertemuan pertama mereka bukan di tempat romantis biasa, melainkan di sudut kedai kopi temaram di kawasan Cisitu, Bandung. Arya sedang menyusun sketsa bangunan tua; Rani mengetik paragraf terakhir esainya. Secangkir kopi yang salah antar menjadi alasan pertama mereka berbicara.",
    },
    {
      phase: "2024",
      title: "Tunangan",
      body:
        "Tiga tahun bersama menemani musim hujan dan kemarau Bandung, Arya melamar Rani di sudut kedai yang sama, di kursi yang sama, dengan cangkir yang sama. Bukan karena malas mencari tempat baru — tapi karena setiap babak penting layak ditutup di tempat ia dimulai.",
    },
    {
      phase: "2026",
      title: "Pernikahan",
      body:
        "Kini mereka ingin memulai babak baru bersama Anda — orang-orang yang membuat kisah ini terasa lengkap. Bukan undangan biasa, melainkan permintaan tangan: hadirlah, dan jadilah saksi bahwa dua nama kecil di Bandung ini akan menjadi satu.",
    },
  ],
  loveStory:
    "Pertemuan pertama mereka bukan di tempat romantis biasa, melainkan di sudut kedai kopi temaram di kawasan Cisitu, Bandung. Arya sedang menyusun sketsa bangunan tua; Rani mengetik paragraf terakhir esainya. Secangkir kopi yang salah antar menjadi alasan pertama mereka berbicara.\n\nHari itu berlalu cepat, tapi percakapan mereka tidak. Dari obrolan tentang kota yang berubah, mereka menemukan sesuatu yang tidak berubah: rasa nyaman, seperti pulang ke ruang yang belum pernah dikunjungi. Senja demi senja, kopi itu menjadi rutinitas, lalu menjadi janji.\n\nTiga tahun bersama menemani musim hujan dan kemarau Bandung, Arya melamar Rani di sudut kedai yang sama, di kursi yang sama, dengan cangkir yang sama. Kini mereka ingin memulai babak baru bersama Anda — orang-orang yang membuat kisah ini terasa lengkap.",
  events: [
    {
      title: "Akad Nikah",
      date: IMMERSIVE_ISO,
      time: "09.00 — 11.00 WIB",
      venue: "Masjid Al-Hikmah",
      address: "Jl. Cisitu Lama No. 14, Bandung",
      mapUrl:
        "https://www.google.com/maps?q=Masjid+Al-Hikmah+Bandung&output=embed",
      dresscode: "Sopan · Earthy & Sage Green",
      colorPalette: ["#0E1410", "#B5634A", "#C9A96A", "#5B8A77"],
      liveStreamUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
    {
      title: "Resepsi",
      date: IMMERSIVE_ISO,
      time: "19.00 — 22.00 WIB",
      venue: "Ballroom Savoy Homann",
      address: "Jl. Asia-Afrika No. 112, Bandung",
      mapUrl:
        "https://www.google.com/maps?q=Savoy+Homann+Bandung&output=embed",
      dresscode: "Garden Party · Warm Earth Tones",
      colorPalette: ["#3B2A1E", "#B5634A", "#C9A96A", "#E8D5C4"],
      liveStreamUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
  ],
  countdownTarget: IMMERSIVE_ISO,
  gallery: [
    { id: "g1", alt: "Pertemuan di kedai kopi", gradient: "linear-gradient(135deg,#3B2A1E 0%,#B5634A 60%,#C9A96A 100%)" },
    { id: "g2", alt: "Senja di Bandung", gradient: "linear-gradient(135deg,#2A2520 0%,#6B4A35 55%,#C9A96A 100%)" },
    { id: "g3", alt: "Tangan berpelukan", gradient: "linear-gradient(135deg,#5C2A3E 0%,#B5634A 55%,#E8D5C4 100%)" },
    { id: "g4", alt: "Bunga di meja", gradient: "linear-gradient(135deg,#16302A 0%,#5B8A77 60%,#E8D5C4 100%)" },
    { id: "g5", alt: "Cincin", gradient: "linear-gradient(135deg,#0E1410 0%,#2A4540 60%,#C9A96A 100%)" },
    { id: "g6", alt: "Tawa bersama", gradient: "linear-gradient(135deg,#6B4A35 0%,#B5634A 55%,#F6F0E6 100%)" },
    { id: "g7", alt: "Surat cinta", gradient: "linear-gradient(135deg,#5C2A3E 0%,#3B2A1E 60%,#C9A96A 100%)" },
    { id: "g8", alt: "Lampu temaram", gradient: "linear-gradient(135deg,#2A2520 0%,#B5634A 50%,#C9A96A 100%)" },
  ],
  banks: [
    { bank: "BCA", number: "1234567890", holder: "Arya Pratama Wibawa" },
    { bank: "Mandiri", number: "0987654321", holder: "Rani Maharani Putri" },
  ],
  qrisLabel: "Scan QRIS — atas nama Arya & Rani",
  giftAddress:
    "Jl. Cisitu Lama No. 14, Bandung 40135 (atas nama Keluarga Wibawa)",
  igStory: {
    headline: "Arya & Rani",
    sub: "Senja · Bandung 2026",
    hashtag: "#SenjaAryaRani",
    gradient: "linear-gradient(135deg,#3B2A1E 0%,#B5634A 55%,#C9A96A 100%)",
  },
  music: {
    src: "https://cdn.pixabay.com/audio/2022/10/30/audio_347a8d3e34.mp3",
    title: "Senja — musik latar",
  },
};

// ---- DEMO 3: Rama & Vanya (ELEGANT / Velvet-style) ----
// Velvet purple bg + champagne gold. Same elegant scroll-snap pattern as
// Heritage but with a deep plum/wine root palette for a more regal feel.
const VELVET_WEDDING = weddingDate(4, 11);
const VELVET_ISO = VELVET_WEDDING.toISOString();

const VELVET_GROOM_GRADIENT =
  "linear-gradient(135deg,#1A0E1A 0%,#3D1F3D 45%,#C9A96A 100%)";
const VELVET_BRIDE_GRADIENT =
  "linear-gradient(135deg,#2A1A2E 0%,#5C2A3E 55%,#C9A96A 100%)";

export const velvetRoyal: InvitationData = {
  slug: "velvet-royal",
  designName: "Velvet",
  designTags: ["Majestic", "Classic", "Timeless"],
  tone: "elegant",
  couple: {
    groom: {
      name: "Rama Wicaksana Hadiprawira",
      nickname: "Rama",
      role: "Putra",
      father: "Bpk. Hadiprawira Wibowo",
      mother: "Ibu. Lestari Anggraini",
      bio: "Seorang kurator seni yang menemukan ketenangan di antara kanvas-kanvas tua dan senja di galeri. Rama percaya bahwa cinta, seperti seni, butuh waktu untuk dipahami.",
      monogram: "R",
      bigInitial: "R",
      igHandle: "@rama.hadiprawira",
      accent: VELVET_GROOM_GRADIENT,
    },
    bride: {
      name: "Vanya Saraswati Mahendra",
      nickname: "Vanya",
      role: "Putri",
      father: "Bpk. Mahendra Adhi",
      mother: "Ibu. Ratna Sari",
      bio: "Penulis dan pecinta hujan. Vanya mengumpulkan kalimat-kalimat yang belum sempat diucapkan, dan menemukan bahwa cinta adalah kalimat yang akhirnya selesai.",
      monogram: "V",
      bigInitial: "V",
      igHandle: "@vanya.mahendra",
      accent: VELVET_BRIDE_GRADIENT,
    },
    initials: "R & V",
    namesLine: "Rama & Vanya",
    hashtag: "RamaVanyaRoyal",
  },
  openingVerse: {
    text:
      "Cinta tidak diciptakan oleh kata-kata, melainkan oleh keheningan yang dua jiwa pilih untuk berbagi. Dan dalam keheningan itu, mereka menemukan satu sama lain.",
    source: "Catatan Karsa — terinspirasi Rgveda",
  },
  apologyLine:
    "Kami mohon maaf apabila terdapat kesalahan penulisan nama/gelar.",
  loveStoryChapters: [
    {
      phase: "2019",
      title: "Awal Bertemu",
      body:
        "Sebuah pameran seni kontemporer di Menteng, sebuah kanvas yang salah digantung, dan dua orang yang sama-sama membaca labelnya lebih lama dari biasanya. Rama adalah kurator pameran; Vanya datang untuk menulis ulasan. Mereka berdebat tentang warna merah yang dipakai pelukis — dan setuju bahwa merah itu bukan marah, melainkan rindu.",
    },
    {
      phase: "2024",
      title: "Tunangan",
      body:
        "Lima tahun dan banyak pameran kemudian, Rama melamar Vanya di sudut galeri yang sama, di depan kanvas yang sama. Vanya menangis sebelum Rama selesai berlutut. Cincin itu emas dengan batu kecil — bukan yang termahal, tapi yang paling tepat untuk jari yang sudah biasa memegang pulpen.",
    },
    {
      phase: "2026",
      title: "Pernikahan",
      body:
        "Kini mereka berdiri di sini, di antara keluarga dan kanvas-kanvas kehidupan yang mereka lukis bersama. Bukan akhir dari cerita — melainkan kalimat pertama dari bab yang akhirnya berbunyi 'kita'.",
    },
  ],
  loveStory:
    "Pertemuan pertama Rama dan Vanya bukan di tempat romantis biasa — melainkan di pameran seni kontemporer di Menteng. Sebuah kanvas yang salah digantung menjadi alasan pertama mereka berbicara. Rama datang sebagai kurator; Vanya untuk menulis ulasan.\n\nLima tahun dan banyak pameran kemudian, Rama melamar Vanya di sudut galeri yang sama, di depan kanvas yang sama. Vanya menangis sebelum Rama selesai berlutut. Cincin itu emas dengan batu kecil — bukan yang termahal, tapi yang paling tepat untuk jari yang sudah biasa memegang pulpen.\n\nKini mereka berdiri di sini, di antara keluarga dan kanvas-kanvas kehidupan yang mereka lukis bersama.",
  events: [
    {
      title: "Akad Nikah",
      date: VELVET_ISO,
      time: "11.00 — 13.00 WIB",
      venue: "Gereja Santa Pelagia",
      address: "Jl. H.R. Rasuna Said No. 21, Jakarta Selatan",
      mapUrl:
        "https://www.google.com/maps?q=Gereja+Santa+Pelagia+Jakarta&output=embed",
      dresscode: "Formal · Velvet & Gold",
      colorPalette: ["#1A0E1A", "#C9A96A", "#F6F0E6", "#5C2A3E"],
      liveStreamUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
    {
      title: "Resepsi",
      date: VELVET_ISO,
      time: "19.00 — 22.00 WIB",
      venue: "The Dharmawangsa Ballroom",
      address: "Jl. Brawijaya Raya No. 26, Jakarta Selatan",
      mapUrl:
        "https://www.google.com/maps?q=The+Dharmawangsa+Jakarta&output=embed",
      dresscode: "Cocktail · Plum & Champagne",
      colorPalette: ["#1A0E1A", "#C9A96A", "#F6F0E6", "#3D1F3D"],
      liveStreamUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
  ],
  countdownTarget: VELVET_ISO,
  gallery: [
    { id: "g1", alt: "Pameran di Menteng", gradient: "linear-gradient(135deg,#1A0E1A 0%,#3D1F3D 55%,#C9A96A 100%)" },
    { id: "g2", alt: "Kanvas merah", gradient: "linear-gradient(135deg,#2A1A2E 0%,#5C2A3E 55%,#C9A96A 100%)" },
    { id: "g3", alt: "Cincin emas", gradient: "linear-gradient(135deg,#1A0E1A 0%,#A88A4E 60%,#F6F0E6 100%)" },
    { id: "g4", alt: "Tangan berpelukan", gradient: "linear-gradient(135deg,#3D1F3D 0%,#6B4A35 55%,#C9A96A 100%)" },
    { id: "g5", alt: "Ballroom menyala", gradient: "linear-gradient(135deg,#1A0E1A 0%,#3D1F2A 60%,#C9A96A 100%)" },
    { id: "g6", alt: "Senja Jakarta", gradient: "linear-gradient(135deg,#2A1A2E 0%,#B5634A 50%,#C9A96A 100%)" },
    { id: "g7", alt: "Surat cinta", gradient: "linear-gradient(135deg,#1A0E1A 0%,#2A1A2E 60%,#A88A4E 100%)" },
    { id: "g8", alt: "Kopi pagi", gradient: "linear-gradient(135deg,#3D1F3D 0%,#6B4A35 55%,#F6F0E6 100%)" },
  ],
  banks: [
    { bank: "BCA", number: "7721104456", holder: "Rama Wicaksana Hadiprawira" },
    { bank: "Mandiri", number: "1300099887755", holder: "Vanya Saraswati Mahendra" },
  ],
  qrisLabel: "Scan QRIS — atas nama Rama & Vanya",
  giftAddress:
    "Jl. Cipete Raya No. 21, Jakarta Selatan 12410 (atas nama Keluarga Hadiprawira)",
  igStory: {
    headline: "Rama & Vanya",
    sub: "The Wedding · 2026",
    hashtag: "#RamaVanyaRoyal",
    gradient: "linear-gradient(135deg,#1A0E1A 0%,#3D1F3D 50%,#C9A96A 100%)",
  },
  music: {
    src: "https://cdn.pixabay.com/audio/2022/10/30/audio_347a8d3e34.mp3",
    title: "Velvet — musik latar",
  },
};

// ---- DEMO 4: Bima & Kirana (IMMERSIVE / Harmony-style) ----
// Earthy palette: sage green + terracotta + cream. Immersive radial bg
// with nature tones. BEST SELLER badge in catalog.
const HARMONY_WEDDING = weddingDate(4, 9);
const HARMONY_ISO = HARMONY_WEDDING.toISOString();

const HARMONY_GROOM_GRADIENT =
  "linear-gradient(135deg,#2A2520 0%,#6B4A35 60%,#E8D5C4 100%)";
const HARMONY_BRIDE_GRADIENT =
  "linear-gradient(135deg,#16302A 0%,#5B8A77 55%,#E8D5C4 100%)";

export const harmonyDemo: InvitationData = {
  slug: "harmony-demo",
  designName: "Harmony",
  designTags: ["Elegant", "Warm", "Rustic"],
  tone: "immersive",
  accentSymbol: "&",
  couple: {
    groom: {
      name: "Bima Sakti Pranata",
      nickname: "Bima",
      role: "Putra",
      father: "Bpk. Pranata Wibowo",
      mother: "Ibu. Larasati Dewi",
      bio: "Pemandu gunung dan pecinta kopi pahit. Bima menemukan rumah bukan dalam empat dinding, melainkan dalam tenda yang berderak tertiup angin malam.",
      monogram: "B",
      bigInitial: "B",
      igHandle: "@bima.pranata",
      accent: HARMONY_GROOM_GRADIENT,
    },
    bride: {
      name: "Kirana Ayu Lestari",
      nickname: "Kirana",
      role: "Putri",
      father: "Bpk. Ayu Mahendra",
      mother: "Ibu. Sekar Anggraini",
      bio: "Arsitek lanskap yang merancang taman-taman kecil untuk orang yang lupa kalau mereka butuh tanaman. Kirana percaya bahwa keindahan tumbuh perlahan, seperti cinta.",
      monogram: "K",
      bigInitial: "K",
      igHandle: "@kirana.lestari",
      accent: HARMONY_BRIDE_GRADIENT,
    },
    initials: "B & K",
    namesLine: "Bima & Kirana",
    hashtag: "HarmonyBimaKirana",
  },
  openingVerse: {
    text:
      "Dan di antara tanda-tanda kekuasaan-Nya, Dia menciptakan untukmu pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
    source: "QS. Ar-Rum: 21",
  },
  apologyLine:
    "Kami mohon maaf apabila terdapat kesalahan penulisan nama/gelar.",
  loveStoryChapters: [
    {
      phase: "2019",
      title: "Awal Bertemu",
      body:
        "Sebuah pendakian Gunung Gede yang diceritakan teman, satu tenda yang bocor, dan dua orang asing yang berbagi kopi panas terakhir. Bima pemandunya; Kirana tersesat di jalur yang salah. Mereka tidak tahu kalau itu awal — mereka hanya tahu kalau malam itu terasa hangat.",
    },
    {
      phase: "2024",
      title: "Tunangan",
      body:
        "Lima tahun kemudian, Bima membawa Kirana kembali ke Gunung Gede. Bukan untuk mendaki — hanya untuk duduk di pondok kayu yang sama, minum kopi dari thermos yang sama. Di sana, di antara kabut dan suara burung, Bima bertanya. Kirana menjawab sebelum suara Bima benar-benar selesai.",
    },
    {
      phase: "2026",
      title: "Pernikahan",
      body:
        "Kini mereka ingin memulai babak baru bersama Anda — orang-orang yang menemani pendakian-pendakian kecil dalam hidup mereka. Bukan undangan biasa, melainkan ajakan: datang, dan jadilah saksi bahwa dua jiwa yang bertemu di gunung ini akan turun bersama ke dataran yang baru.",
    },
  ],
  loveStory:
    "Pertemuan pertama Bima dan Kirana bukan di tempat romantis biasa — melainkan di Gunung Gede, dalam tenda yang bocor. Bima pemandunya; Kirana tersesat di jalur yang salah. Satu thermos kopi panas yang dibagi menjadi alasan pertama mereka bicara sampai pagi.\n\nLima tahun kemudian, Bima membawa Kirana kembali ke pondok yang sama. Di sana, di antara kabut dan suara burung, Bima bertanya. Kirana menjawab sebelum suara Bima benar-benar selesai.\n\nKini mereka ingin memulai babak baru bersama Anda — orang-orang yang menemani pendakian-pendakian kecil dalam hidup mereka.",
  events: [
    {
      title: "Akad Nikah",
      date: HARMONY_ISO,
      time: "09.00 — 11.00 WIB",
      venue: "Masjid Al-Hikmah",
      address: "Jl. Cisitu Lama No. 14, Bandung",
      mapUrl:
        "https://www.google.com/maps?q=Masjid+Al-Hikmah+Bandung&output=embed",
      dresscode: "Sopan · Sage Green & Earth Tones",
      colorPalette: ["#2A2520", "#5B8A77", "#C9A96A", "#E8D5C4"],
      liveStreamUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
    {
      title: "Resepsi",
      date: HARMONY_ISO,
      time: "11.30 — 14.00 WIB",
      venue: "The Forest Garden Pavilion",
      address: "Jl. Dago Pakar No. 88, Bandung",
      mapUrl:
        "https://www.google.com/maps?q=Dago+Pakar+Bandung&output=embed",
      dresscode: "Garden Party · Warm Earth Tones",
      colorPalette: ["#2A2520", "#6B4A35", "#5B8A77", "#E8D5C4"],
      liveStreamUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
  ],
  countdownTarget: HARMONY_ISO,
  gallery: [
    { id: "g1", alt: "Tenda di gunung", gradient: "linear-gradient(135deg,#2A2520 0%,#6B4A35 60%,#E8D5C4 100%)" },
    { id: "g2", alt: "Kopi pagi", gradient: "linear-gradient(135deg,#16302A 0%,#5B8A77 55%,#E8D5C4 100%)" },
    { id: "g3", alt: "Kabut gunung", gradient: "linear-gradient(135deg,#2A2520 0%,#5B8A77 60%,#C9A96A 100%)" },
    { id: "g4", alt: "Bunga liar", gradient: "linear-gradient(135deg,#16302A 0%,#5B8A77 60%,#E8D5C4 100%)" },
    { id: "g5", alt: "Cincin", gradient: "linear-gradient(135deg,#2A2520 0%,#6B4A35 60%,#C9A96A 100%)" },
    { id: "g6", alt: "Tawa bersama", gradient: "linear-gradient(135deg,#6B4A35 0%,#B5634A 55%,#F6F0E6 100%)" },
    { id: "g7", alt: "Surat cinta", gradient: "linear-gradient(135deg,#16302A 0%,#2A2520 60%,#C9A96A 100%)" },
    { id: "g8", alt: "Lampu temaram", gradient: "linear-gradient(135deg,#2A2520 0%,#5B8A77 50%,#C9A96A 100%)" },
  ],
  banks: [
    { bank: "BCA", number: "8855443322", holder: "Bima Sakti Pranata" },
    { bank: "Mandiri", number: "1200099776655", holder: "Kirana Ayu Lestari" },
  ],
  qrisLabel: "Scan QRIS — atas nama Bima & Kirana",
  giftAddress:
    "Jl. Cisitu Lama No. 14, Bandung 40135 (atas nama Keluarga Pranata)",
  igStory: {
    headline: "Bima & Kirana",
    sub: "Harmony · Bandung 2026",
    hashtag: "#HarmonyBimaKirana",
    gradient: "linear-gradient(135deg,#2A2520 0%,#5B8A77 55%,#C9A96A 100%)",
  },
  music: {
    src: "https://cdn.pixabay.com/audio/2022/10/30/audio_347a8d3e34.mp3",
    title: "Harmony — musik latar",
  },
};

// ---- DEMO 5: Arsa & Mawar (ROMANTIC / Roseline-style) ----
// Deep wine bg + rose gold + blush accents. New 'romantic' tone —
// softer, warmer palette than elegant/immersive. Distinct root bg.
const ROSELINE_WEDDING = weddingDate(5, 10);
const ROSELINE_ISO = ROSELINE_WEDDING.toISOString();

const ROSELINE_GROOM_GRADIENT =
  "linear-gradient(135deg,#4A2F35 0%,#B76E79 55%,#F5E1E0 100%)";
const ROSELINE_BRIDE_GRADIENT =
  "linear-gradient(135deg,#5C2A3E 0%,#B76E79 55%,#F5E1E0 100%)";

export const roselineDemo: InvitationData = {
  slug: "roseline-demo",
  designName: "Roseline",
  designTags: ["Romantic", "Blush", "Soft"],
  tone: "romantic",
  accentSymbol: "&",
  couple: {
    groom: {
      name: "Arsa Wijaya Pratama",
      nickname: "Arsa",
      role: "Putra",
      father: "Bpk. Wijaya Sentosa",
      mother: "Ibu. Indah Permatasari",
      bio: "Floris yang menata bunga seolah menyusun kalimat. Arsa percaya bahwa setiap kelopak punya tempatnya sendiri — seperti setiap orang punya waktu untuk jatuh cinta.",
      monogram: "A",
      bigInitial: "A",
      igHandle: "@arsa.flora",
      accent: ROSELINE_GROOM_GRADIENT,
    },
    bride: {
      name: "Mawar Sekar Anggraini",
      nickname: "Mawar",
      role: "Putri",
      father: "Bpk. Anggraini Adhi",
      mother: "Ibu. Rose Melati",
      bio: "Pâtissière yang membuat makaron berbentuk hati tanpa sengaja. Mawar mengumpulkan resep-resep yang belum pernah ditulis, dan menemukan bahwa cinta adalah satu-satunya bahan yang tidak bisa diukur.",
      monogram: "M",
      bigInitial: "M",
      igHandle: "@mawar.sekar",
      accent: ROSELINE_BRIDE_GRADIENT,
    },
    initials: "A & M",
    namesLine: "Arsa & Mawar",
    hashtag: "RoselineArsaMawar",
  },
  openingVerse: {
    text:
      "Mawar tidak mekar karena diminta. Ia mekar karena waktunya sudah tiba. Dan cinta — cinta tumbuh dengan cara yang sama: perlahan, tanpa paksaan, dan selalu pada musim yang tepat.",
    source: "Catatan Karsa — tentang mawar & waktu",
  },
  apologyLine:
    "Kami mohon maaf apabila terdapat kesalahan penulisan nama/gelar.",
  loveStoryChapters: [
    {
      phase: "2019",
      title: "Awal Bertemu",
      body:
        "Sebuah toko bunga kecil di Pasar Bunga Cikini, satu pesanan mawar putih yang salah antar, dan dua orang yang sama-sama tidak tahu harus marah atau tertawa. Arsa pemilik toko; Mawar pelanggan yang pesanannya tertukar dengan mawar merah. Mereka berakhir di kafe sebelah, minum teh, dan berdebat tentang warna yang lebih jujur.",
    },
    {
      phase: "2024",
      title: "Tunangan",
      body:
        "Lima tahun kemudian, Arsa menutup toko bunga selama satu hari — pertama kalinya sejak buka. Ia membawa Mawar ke Kebun Raya Bogor, ke sudut satu pohon mawar liar yang mereka kunjungi pada kencan pertama. Di sana, di antara bunga-bunga yang tidak pernah dijualnya, Arsa bertanya. Mawar menjawab sambil mencium sebuah mawar yang dipetik Arsa.",
    },
    {
      phase: "2026",
      title: "Pernikahan",
      body:
        "Kini mereka berdiri di sini, di antara keluarga dan bunga-bunga yang Arsa tata sendiri. Bukan akhir dari cerita — melainkan musim pertama di mana mawar-mawar mereka akhirnya mekar bersama, di taman yang sama.",
    },
  ],
  loveStory:
    "Pertemuan pertama Arsa dan Mawar bukan di tempat romantis biasa — melainkan di toko bunga kecil di Pasar Bunga Cikini. Satu pesanan mawar putih yang salah antar menjadi alasan pertama mereka berbicara. Arsa pemilik toko; Mawar pelanggan yang pesanannya tertukar dengan mawar merah.\n\nLima tahun kemudian, Arsa menutup toko bunga selama satu hari — pertama kalinya sejak buka. Ia membawa Mawar ke Kebun Raya Bogor, ke sudut satu pohon mawar liar yang mereka kunjungi pada kencan pertama. Di sana, di antara bunga-bunga yang tidak pernah dijualnya, Arsa bertanya. Mawar menjawab sambil mencium sebuah mawar yang dipetik Arsa.\n\nKini mereka berdiri di sini, di antara keluarga dan bunga-bunga yang Arsa tata sendiri.",
  events: [
    {
      title: "Akad Nikah",
      date: ROSELINE_ISO,
      time: "10.00 — 12.00 WIB",
      venue: "Gereja Santa Pelagia",
      address: "Jl. H.R. Rasuna Said No. 21, Jakarta Selatan",
      mapUrl:
        "https://www.google.com/maps?q=Gereja+Santa+Pelagia+Jakarta&output=embed",
      dresscode: "Soft Formal · Blush & Rose Gold",
      colorPalette: ["#4A2F35", "#B76E79", "#F5E1E0", "#F6F0E6"],
      liveStreamUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
    {
      title: "Resepsi",
      date: ROSELINE_ISO,
      time: "18.00 — 21.00 WIB",
      venue: "The Rose Garden Pavilion",
      address: "Jl. Cikini Raya No. 75, Jakarta Pusat",
      mapUrl:
        "https://www.google.com/maps?q=Rose+Garden+Jakarta&output=embed",
      dresscode: "Garden Romantic · Blush & Cream",
      colorPalette: ["#5C2A3E", "#B76E79", "#F5E1E0", "#F6F0E6"],
      liveStreamUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
  ],
  countdownTarget: ROSELINE_ISO,
  gallery: [
    { id: "g1", alt: "Toko bunga Cikini", gradient: "linear-gradient(135deg,#4A2F35 0%,#B76E79 55%,#F5E1E0 100%)" },
    { id: "g2", alt: "Mawar putih", gradient: "linear-gradient(135deg,#5C2A3E 0%,#B76E79 55%,#F5E1E0 100%)" },
    { id: "g3", alt: "Cincin mawar", gradient: "linear-gradient(135deg,#4A2F35 0%,#B76E79 60%,#F6F0E6 100%)" },
    { id: "g4", alt: "Tangan berpelukan", gradient: "linear-gradient(135deg,#5C2A3E 0%,#B76E79 55%,#F5E1E0 100%)" },
    { id: "g5", alt: "Kebun mawar", gradient: "linear-gradient(135deg,#4A2F35 0%,#5C2A3E 60%,#B76E79 100%)" },
    { id: "g6", alt: "Senja kebun", gradient: "linear-gradient(135deg,#5C2A3E 0%,#B76E79 50%,#F5E1E0 100%)" },
    { id: "g7", alt: "Surat cinta", gradient: "linear-gradient(135deg,#4A2F35 0%,#5C2A3E 60%,#B76E79 100%)" },
    { id: "g8", alt: "Makaron hati", gradient: "linear-gradient(135deg,#B76E79 0%,#F5E1E0 55%,#F6F0E6 100%)" },
  ],
  banks: [
    { bank: "BCA", number: "6677889900", holder: "Arsa Wijaya Pratama" },
    { bank: "Mandiri", number: "1200099886655", holder: "Mawar Sekar Anggraini" },
  ],
  qrisLabel: "Scan QRIS — atas nama Arsa & Mawar",
  giftAddress:
    "Jl. Cikini Raya No. 75, Jakarta Pusat 10330 (atas nama Keluarga Pratama)",
  igStory: {
    headline: "Arsa & Mawar",
    sub: "Roseline · Jakarta 2026",
    hashtag: "#RoselineArsaMawar",
    gradient: "linear-gradient(135deg,#4A2F35 0%,#B76E79 55%,#F5E1E0 100%)",
  },
  music: {
    src: "https://cdn.pixabay.com/audio/2022/10/30/audio_347a8d3e34.mp3",
    title: "Roseline — musik latar",
  },
};

export const allDemos: InvitationData[] = [
  aryaAndrea,
  senjaAryaRani,
  velvetRoyal,
  harmonyDemo,
  roselineDemo,
];

export function getDemoBySlug(slug: string): InvitationData | undefined {
  return allDemos.find((d) => d.slug === slug);
}
