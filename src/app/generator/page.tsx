"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, ExternalLink, Send } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";

export default function GeneratorPage() {
  const [baseUrl, setBaseUrl] = useState(
    "https://firmanazhary-wedding20.vercel.app"
  );
  const [guestListRaw, setGuestListRaw] = useState(
    [
      "Trika & Suami",
      "Indah Nur Azura & Partner",
      "Siska & Suami",
      "Fajar & Partner",
      "Asnan & Partner",
      "Muflichan & Partner",
      "Ilham & Partner",
      "Tasya & Suami",
      "Fitri & Partner",
      "Fitria & Partner",
      "Nada & Partner",
      "Satya & Partner",
      "Sasa & Partner",
      "Putri & Suami",
      "Aini & Suami",
      "Tomimah & Suami",
      "Ihsan & Partner",
      "Aura & Partner",
      "Aida & Partner",
      "Sahyun & Partner",
      "Danur & Partner",
      "MPI (Teman Kuliah)",
      "Nurul Dinda & Partner",
      "Rehan & Partner",
      "Farish & Partner",
      "Fery & Partner",
      "Dimas & Partner",
      "Ridho & Partner",
      "Rian & Partner",
      "Bg. Hafiz & Partner",
      "Iqbal & Partner",
      "Saddam & Partner",
      "Jalu & Partner",
      "M. Adzka & Partner",
      "Nonsen",
      "Sindi & Suami",
      "Ade Devi & Partner",
      "Alnovita & Partner",
      "Waja & Partner",
      "Eron & Partner",
      "Indra & Partner",
    ].join("\n")
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setBaseUrl(window.location.origin);
    }
  }, []);

  const guests = useMemo(
    () =>
      guestListRaw
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    [guestListRaw]
  );

  const buildGuestUrl = (name: string) =>
    `${baseUrl.replace(/\/$/, "")}/?to=${encodeURIComponent(name)}`;

  const buildWaMessage = (name: string) => {
    const link = buildGuestUrl(name);
    return `Assalamu'alaikum Warahmatullahi Wabarakatuh

Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i *${name}* untuk menghadiri acara pernikahan kami:

*${WEDDING_DATA.groom.fullName}*
&
*${WEDDING_DATA.bride.fullName}*

Hari/Tanggal : ${WEDDING_DATA.events.dayDate}
Akad Nikah   : ${WEDDING_DATA.events.akad.time}
Resepsi      : ${WEDDING_DATA.events.resepsi.time}
Lokasi       : ${WEDDING_DATA.events.venueName}, ${WEDDING_DATA.events.address}

Info lengkap & konfirmasi kehadiran dapat diakses melalui tautan berikut:
${link}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.

Wassalamu'alaikum Warahmatullahi Wabarakatuh`;
  };

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f3eb] px-4 py-10 text-taupe-800">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-sage-700 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Undangan</span>
        </Link>

        <h1 className="mt-4 font-script text-5xl text-taupe-800">
          Generator Link Undangan
        </h1>
        <p className="mt-1 text-sm text-taupe-600">
          Masukkan daftar nama tamu (satu per baris) untuk membuat link personal
          dan pesan WhatsApp otomatis.
        </p>

        <div className="mt-6 grid gap-4 rounded-3xl border border-cream-300 bg-white/85 p-6 shadow-sm">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-taupe-700">
              Domain / URL Website
            </label>
            <input
              type="url"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              className="w-full rounded-xl border border-cream-300 bg-cream-50/70 px-3.5 py-2.5 text-sm focus:border-sage-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-taupe-700">
              Daftar Nama Tamu (1 nama per baris)
            </label>
            <textarea
              rows={5}
              value={guestListRaw}
              onChange={(e) => setGuestListRaw(e.target.value)}
              placeholder={"Bapak Ahmad & Ibu\nRahmayani / Suami"}
              className="w-full rounded-xl border border-cream-300 bg-cream-50/70 px-3.5 py-2.5 text-sm focus:border-sage-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {guests.map((guest, idx) => {
            const url = buildGuestUrl(guest);
            const waMsg = buildWaMessage(guest);
            const waHref = `https://wa.me/?text=${encodeURIComponent(waMsg)}`;
            return (
              <div
                key={`${guest}-${idx}`}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-cream-300 bg-white/90 p-4 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <p className="font-serif text-lg font-semibold text-taupe-800">
                    {guest}
                  </p>
                  <p className="truncate text-xs text-taupe-600">{url}</p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(`link-${idx}`, url)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-cream-300 bg-cream-50 px-3 py-1.5 text-xs font-medium text-taupe-700 hover:bg-cream-100"
                  >
                    {copiedId === `link-${idx}` ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-sage-600" />
                        <span>Link Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Link</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => copyText(`msg-${idx}`, waMsg)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-sage-200 bg-sage-100 px-3 py-1.5 text-xs font-medium text-sage-700 hover:bg-sage-200"
                  >
                    {copiedId === `msg-${idx}` ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Pesan Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Pesan WA</span>
                      </>
                    )}
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sage-600 to-mauve-700 px-3.5 py-1.5 text-xs font-medium text-white hover:opacity-95"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Kirim WA</span>
                  </a>

                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-cream-300 px-2.5 py-1.5 text-xs text-taupe-600 hover:bg-cream-100"
                    title="Buka preview undangan"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
