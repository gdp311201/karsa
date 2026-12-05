export type Wish = {
  id: string;
  slug: string;
  name: string;
  attendance: "Hadir" | "Tidak Hadir";
  guests: number;
  message: string;
  aiReply?: string; // Karsa AI auto-reply from the couple (spec §4 #6)
  createdAt: string; // ISO
};

export const seedWishes: Wish[] = [
  {
    id: "seed-1",
    slug: "senja-arya-rani",
    name: "Keluarga Besar Wibawa",
    attendance: "Hadir",
    guests: 4,
    message:
      "Selamat menempuh hidup baru, Arya & Rani. Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Doa restu kami selalu menyertai.",
    aiReply:
      "Terima kasih, Keluarga Wibawa. Kehadiran Anda adalah doa yang kami bawa sejak hari pertama. Senja Bandung rasanya belum lengkap tanpa Anda di kursi depan.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
  },
  {
    id: "seed-2",
    slug: "senja-arya-rani",
    name: "Dimas Pratama",
    attendance: "Hadir",
    guests: 1,
    message:
      "Akhirnya! Sudah lama nunggu hari ini. Love story kalian emang kayak novel. Selamat ya, see you di Bandung!",
    aiReply:
      "Dimas, sahabat paling setia dari semester satu. Kalau bukan kamu yang lempar cangkir pertama, mungkin kami gak pernah kenal. Bayar utang kopi ya di resepsi.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
  },
  {
    id: "seed-3",
    slug: "senja-arya-rani",
    name: "Sari Anggraini",
    attendance: "Tidak Hadir",
    guests: 0,
    message:
      "Maaf belum bisa hadir, tapi dari jauh kami ikut mendoakan yang terbaik untuk kalian berdua. Bahagia selalu!",
    aiReply:
      "Sari, jarak bukan alasan untuk berhenti mendoakan. Doa Anda kami simpan rapat-rapat. Janji, foto pertama kami langsung dikirim ke Anda.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 9).toISOString(),
  },
  {
    id: "seed-4",
    slug: "senja-arya-rani",
    name: "Tara & Bima",
    attendance: "Hadir",
    guests: 2,
    message:
      "Undangannya bikin baca sampe selesai, serius. Selamat Arya & Rani, jadi saksi hari bahagia kalian jadi kehormatan.",
    aiReply:
      "Tara & Bima, kalau undangannya dibaca sampai selesai, itu berarti cerita kami berhasil sampai. Terima kasih sudah jadi penjaga cerita dari bab pertama.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
  },
  // Arya & Andrea (Elegant demo) seeds
  {
    id: "seed-a1",
    slug: "arya-andrea",
    name: "Keluarga Hadinata",
    attendance: "Hadir",
    guests: 5,
    message:
      "Watching you two grow from boardroom colleagues into a family has been a privilege. Wishing you a lifetime of Sunday mornings and gold-rimmed memories.",
    aiReply:
      "Thank you, Keluarga Hadinata. From the first umbrella to this day, you have been the quiet scaffolding behind every step. Sunday morning is officially your seat.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
  },
  {
    id: "seed-a2",
    slug: "arya-andrea",
    name: "Vincent Lauwrence",
    attendance: "Hadir",
    guests: 1,
    message:
      "Sudah lama nunggu hari ini. Selamat Arya & Andrea, may your love be as timeless as the design you both build.",
    aiReply:
      "Vincent, the architect of half our chaos. If the ceiling ever leaks again, you know who to call. Bring an umbrella — and a dance.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  },
  {
    id: "seed-a3",
    slug: "arya-andrea",
    name: "Margaretha Permata",
    attendance: "Hadir",
    guests: 3,
    message:
      "My Andrea, you were gold long before the ring. Selamat, sayang. Mama doakan kebahagiaan tanpa batas untukmu dan Arya.",
    aiReply:
      "Mama, kalimat itu kami simpan di bingkai emas. Anda mengajarkan bahwa rumah bukan dibangun dari batu, tapi dari nama-nama yang dipanggil pulang.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
];
