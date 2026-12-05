import { NextRequest, NextResponse } from "next/server";
import { addWish, getWishes } from "@/lib/rsvp-store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  if (!slug) {
    return NextResponse.json(
      { ok: false, error: "slug diperlukan" },
      { status: 400 },
    );
  }
  const wishes = getWishes(slug);
  return NextResponse.json({ ok: true, wishes });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "body tidak valid" },
        { status: 400 },
      );
    }

    const slug = String(body.slug ?? "").trim();
    const name = String(body.name ?? "").trim();
    const attendance: "Hadir" | "Tidak Hadir" =
      body.attendance === "Tidak Hadir" ? "Tidak Hadir" : "Hadir";
    const guests = Number(body.guests ?? 0);
    const message = String(body.message ?? "").trim();

    if (!slug || !name) {
      return NextResponse.json(
        { ok: false, error: "slug dan name wajib diisi" },
        { status: 400 },
      );
    }

    const wish = addWish({ slug, name, attendance, guests, message });
    return NextResponse.json({ ok: true, wish }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "terjadi kesalahan server" },
      { status: 500 },
    );
  }
}
