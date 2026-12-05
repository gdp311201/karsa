import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type Body = {
  names?: string;
  howWeMet?: string;
  vibe?: string;
};

// MOCK AI love story writer.
// This stitches a templated narrative server-side — clearly NOT a real LLM call,
// kept this way intentionally for the MVP per project spec.
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as Body;
    const names = (body.names || "Arya & Rani").trim();
    const howWeMet = (body.howWeMet || "")
      .trim()
      .slice(0, 400);
    const vibe = (body.vibe || "hangat dan rustic").trim().slice(0, 60);

    const story = buildStory({ names, howWeMet, vibe });

    return NextResponse.json({
      ok: true,
      mock: true,
      note: "Hasil ini dirangkai dari template server-side (mock AI). Pada versi produksi akan dipanggil model AI Karsa.",
      story,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Gagal merangkai love story." },
      { status: 500 },
    );
  }
}

function buildStory({ names, howWeMet, vibe }: Required<Body>): string {
  const [first, second] = names.split("&").map((s) => s.trim());
  const a = first || "Arya";
  const b = second || "Rani";

  const meeting = howWeMet
    ? `Awal mula kisah ini bermula ketika ${a} dan ${b} ${howWeMet}.`
    : `Pertemuan pertama ${a} dan ${b} tidak terduga — datang diam-diam, seperti senja yang turun perlahan.`;

  return `${meeting} Tidak ada yang membayangkan pertemuan biasa itu akan menjadi awal dari sebuah cerita yang panjang dan ${vibe}.

Hari demi hari berlalu, percakapan kecil menjelma jadi rutinitas, dan rutinitas menjelma jadi rasa. Mereka menemukan bahwa kebersamaan bukan soal kesempurnaan, melainkan tentang memilih satu sama lain setiap hari — di saat mudah maupun sulit.

Kini, ${a} & ${b} memutuskan untuk melangkah bersama, memulai babak baru dengan Anda sebagai saksi. Kehadiran dan doa Anda adalah hadiah paling berarti yang bisa mereka terima.`;
}
