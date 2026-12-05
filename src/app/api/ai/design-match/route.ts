import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// MOCK AI design matcher — recommends a design based on quiz answers.
type Body = {
  // answers is a map of questionId -> value
  answers?: Record<string, string>;
};

const designs = [
  { name: "Senja", vibe: "rustic", tags: ["warm", "rustic", "earthy"] },
  { name: "Aurora", vibe: "dreamy", tags: ["soft", "bright", "romantic"] },
  { name: "Sora", vibe: "modern", tags: ["clean", "modern", "calm"] },
  { name: "Tanah", vibe: "earthy", tags: ["earthy", "warm", "natural"] },
  { name: "Mekar", vibe: "romantic", tags: ["romantic", "blush", "soft"] },
  { name: "Niskala", vibe: "cinematic", tags: ["moody", "dark", "cinematic"] },
];

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as Body;
    const answers = body.answers ?? {};

    // Simple scoring: count keyword matches across answers.
    const text = Object.values(answers).join(" ").toLowerCase();
    const scores = designs.map((d) => {
      let score = 0;
      if (text.includes(d.vibe)) score += 3;
      for (const t of d.tags) {
        if (text.includes(t)) score += 1;
      }
      return { ...d, score };
    });

    scores.sort((a, b) => b.score - a.score);
    const best = scores[0];

    return NextResponse.json({
      ok: true,
      mock: true,
      note: "Rekomendasi berbasis pencocokan kata kunci sederhana (mock AI). Versi produksi akan memakai model AI Karsa.",
      recommended: best?.name ?? "Senja",
      vibe: best?.vibe ?? "rustic",
      alternatives: scores.slice(1, 3).map((s) => s.name),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Gagal merekomendasikan desain." },
      { status: 500 },
    );
  }
}
