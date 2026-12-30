import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { WEDDING_DATA, type GuestWish } from "@/data/wedding";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "rsvp.json");

const DEFAULT_WISHES: GuestWish[] = [
  {
    id: "seed-1",
    name: "Keluarga Besar Kisaran",
    attendance: "hadir",
    guestsCount: 4,
    message: `Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga menjadi keluarga sakinah, mawaddah, warahmah untuk ${WEDDING_DATA.displayTitle}.`,
    createdAt: "2026-12-29T05:00:00.000Z",
  },
];

async function readLocalWishes(): Promise<GuestWish[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    return DEFAULT_WISHES;
  } catch {
    return DEFAULT_WISHES;
  }
}

async function writeLocalWishes(wishes: GuestWish[]): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(wishes, null, 2), "utf-8");
  } catch {
    // Ignore read-only serverless filesystem errors gracefully
  }
}

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ""), key };
}

export async function GET() {
  const sb = getSupabaseConfig();
  if (sb) {
    try {
      const res = await fetch(
        `${sb.url}/rest/v1/rsvp_wishes?select=*&order=created_at.desc&limit=100`,
        {
          headers: {
            apikey: sb.key,
            Authorization: `Bearer ${sb.key}`,
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = await res.json();
        const wishes: GuestWish[] = rows.map(
          (r: {
            id: string | number;
            name: string;
            attendance: GuestWish["attendance"];
            guests_count?: number;
            message: string;
            created_at: string;
          }) => ({
            id: String(r.id),
            name: r.name,
            attendance: r.attendance,
            guestsCount: r.guests_count ?? 1,
            message: r.message,
            createdAt: r.created_at,
          })
        );
        return NextResponse.json({ wishes });
      }
      console.error("Supabase GET error:", res.status, await res.text());
    } catch (err) {
      console.error("Supabase GET exception:", err);
    }
    return NextResponse.json(
      { error: "Gagal memuat ucapan dari database." },
      { status: 500 }
    );
  }

  const wishes = await readLocalWishes();
  return NextResponse.json({ wishes });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim().slice(0, 80);
    const message = String(body.message ?? "").trim().slice(0, 500);
    const rawAtt = String(body.attendance ?? "hadir");
    const attendance: GuestWish["attendance"] =
      rawAtt === "hadir" || rawAtt === "ragu" || rawAtt === "tidak_hadir"
        ? rawAtt
        : "hadir";
    const guestsCount = Math.max(0, Math.min(10, Number(body.guestsCount ?? 1)));

    if (!name || !message) {
      return NextResponse.json(
        { error: "Nama dan ucapan wajib diisi." },
        { status: 400 }
      );
    }

    const newWish: GuestWish = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      attendance,
      guestsCount,
      message,
      createdAt: new Date().toISOString(),
    };

    const sb = getSupabaseConfig();
    if (sb) {
      try {
        const res = await fetch(`${sb.url}/rest/v1/rsvp_wishes`, {
          method: "POST",
          headers: {
            apikey: sb.key,
            Authorization: `Bearer ${sb.key}`,
            "Content-Type": "application/json",
            Prefer: "return=representation",
          },
          body: JSON.stringify({
            name: newWish.name,
            attendance: newWish.attendance,
            guests_count: newWish.guestsCount,
            message: newWish.message,
          }),
        });
        if (res.ok) {
          const inserted = await res.json();
          if (Array.isArray(inserted) && inserted[0]) {
            newWish.id = String(inserted[0].id);
            newWish.createdAt = inserted[0].created_at || newWish.createdAt;
          }
          return NextResponse.json({ wish: newWish }, { status: 201 });
        }
        console.error("Supabase POST error:", res.status, await res.text());
      } catch (err) {
        console.error("Supabase POST exception:", err);
      }
      return NextResponse.json(
        { error: "Gagal menyimpan ucapan ke database." },
        { status: 500 }
      );
    }

    const existing = await readLocalWishes();
    const updated = [newWish, ...existing];
    await writeLocalWishes(updated);

    return NextResponse.json({ wish: newWish }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak valid." },
      { status: 400 }
    );
  }
}
