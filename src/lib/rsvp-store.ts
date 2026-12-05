import { seedWishes, type Wish } from "@/data/invitations/wishes";
import { getDemoBySlug } from "@/data/invitation-template";

// Module-level in-memory store (resets on server restart — MVP only).
const store: Wish[] = [...seedWishes];

export function getWishes(slug: string): Wish[] {
  return store
    .filter((w) => w.slug === slug)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

// MOCK AI auto-reply generator (spec §4 #6 — "Balasan AI" badge).
// Stitches a templated reply from the couple based on the guest's message &
// attendance. Not a real LLM — clearly marked as mock per project spec.
function buildAiReply(input: {
  slug: string;
  name: string;
  attendance: "Hadir" | "Tidak Hadir";
  message: string;
}): string {
  const demo = getDemoBySlug(input.slug);
  const coupleLine = demo?.couple.namesLine ?? "Kami";
  const first = input.name.split(" ")[0] || "Sahabat";
  const hadir = input.attendance === "Hadir";

  const opener = hadir
    ? `${first}, kami menanti kehadiran Anda.`
    : `${first}, jarak tak menghapus doa Anda dari kami.`;

  const body = hadir
    ? `Kursi terbaik sudah kami simpan — kehadiran Anda adalah hadiah yang lebih berarti dari apapun yang bisa dibungkus.`
    : `Meski tak bisa hadir, ucapan Anda kami simpan rapat-rapat. Foto pertama dari hari bahagia akan langsung kami kirim.`;

  const tail =
    input.message && input.message.length > 0
      ? ` Setiap kata Anda — "${input.message.slice(0, 60)}${
          input.message.length > 60 ? "…" : ""
        }" — kami bawa sebagai doa menuju ${coupleLine} yang baru.`
      : ` ${coupleLine} tidak akan lupa siapa yang berdiri di belakang mereka.`;

  return `${opener} ${body}${tail}`;
}

export function addWish(input: {
  slug: string;
  name: string;
  attendance: "Hadir" | "Tidak Hadir";
  guests: number;
  message: string;
}): Wish {
  const wish: Wish = {
    id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    slug: input.slug,
    name: input.name.slice(0, 80),
    attendance: input.attendance,
    guests: Math.max(0, Math.min(20, Number(input.guests) || 0)),
    message: input.message.slice(0, 600),
    aiReply: buildAiReply(input),
    createdAt: new Date().toISOString(),
  };
  store.unshift(wish);
  return wish;
}
