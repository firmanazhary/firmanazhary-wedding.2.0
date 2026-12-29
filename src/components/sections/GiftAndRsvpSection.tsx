"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Copy,
  Gift,
  Heart,
  MessageCircleHeart,
  Send,
  Users,
} from "lucide-react";
import { GuestWish, WEDDING_DATA } from "@/data/wedding";
import { SectionOrnaments, WeddingDivider } from "../SectionOrnaments";

interface GiftAndRsvpSectionProps {
  guestName: string;
}

const ATTENDANCE_LABELS: Record<GuestWish["attendance"], string> = {
  hadir: "InsyaAllah Hadir",
  ragu: "Masih Ragu",
  tidak_hadir: "Berhalangan Hadir",
};

const ATTENDANCE_BADGE: Record<GuestWish["attendance"], string> = {
  hadir: "bg-sage-100 text-sage-700 border-sage-200",
  ragu: "bg-amber-50 text-amber-700 border-amber-200",
  tidak_hadir: "bg-rose-50 text-rose-700 border-rose-200",
};

export default function GiftAndRsvpSection({
  guestName,
}: GiftAndRsvpSectionProps) {
  const [showGift, setShowGift] = useState(false);
  const [copiedAcc, setCopiedAcc] = useState<string | null>(null);

  const [wishes, setWishes] = useState<GuestWish[]>([]);
  const [name, setName] = useState(guestName || "");
  const [attendance, setAttendance] =
    useState<GuestWish["attendance"]>("hadir");
  const [guestsCount, setGuestsCount] = useState(2);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (guestName && !name) {
      setName(guestName);
    }
  }, [guestName, name]);

  useEffect(() => {
    let active = true;
    fetch("/api/rsvp")
      .then((res) => (res.ok ? res.json() : { wishes: [] }))
      .then((data) => {
        if (active && Array.isArray(data.wishes)) {
          setWishes(data.wishes);
        }
      })
      .catch(() => {
        // Fallback silently if offline
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCopy = async (acc: string) => {
    try {
      await navigator.clipboard.writeText(acc);
      setCopiedAcc(acc);
      setTimeout(() => setCopiedAcc(null), 2200);
    } catch {
      // Ignore clipboard failures on non-HTTPS previews
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          attendance,
          guestsCount: attendance === "tidak_hadir" ? 0 : guestsCount,
          message: message.trim(),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.wish) {
          setWishes((prev) => [data.wish, ...prev]);
        }
        setMessage("");
        setFeedback("Terima kasih atas doa restu & konfirmasi kehadiran Anda.");
      } else {
        setFeedback("Gagal mengirim ucapan, silakan coba lagi.");
      }
    } catch {
      setFeedback("Koneksi terputus, silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  const hadirCount = wishes.filter((w) => w.attendance === "hadir").length;

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-gradient-to-b from-[#f8f3eb] via-[#f9f5ef] to-[#f4efe7] px-5 py-16"
    >
      {/* Moving botanical accents, gliding birds & floating petals */}
      <SectionOrnaments
        showTrees={true}
        showBottomFlowers={true}
        showBirds={true}
        showPetals={true}
        butterflyPos="top-right"
      />

      {/* Wedding Gift Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-sm overflow-hidden rounded-3xl border border-cream-300/80 bg-white/90 p-6 text-center shadow-md backdrop-blur-sm"
      >
        <img
          src="/images/flower-cluster.png"
          alt=""
          aria-hidden="true"
          className="animate-flower-sway pointer-events-none absolute -bottom-8 -right-6 w-24 -rotate-12 opacity-15"
        />
        <div className="relative z-10">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-mauve-100 text-mauve-700">
            <Gift className="h-5 w-5" />
          </div>
          <h3 className="mt-3 font-script text-4xl text-taupe-800">
            Tanda Kasih
          </h3>
          <WeddingDivider />
          <p className="text-xs leading-relaxed text-taupe-600">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun
            jika memberi adalah ungkapan tanda kasih, Anda dapat mengirimkannya
            melalui rekening berikut:
          </p>

          <button
            type="button"
            onClick={() => setShowGift((v) => !v)}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-mauve-500/40 bg-mauve-100/70 px-5 py-2 text-xs font-medium text-mauve-700 transition hover:bg-mauve-100"
          >
            <Gift className="h-3.5 w-3.5" />
            <span>{showGift ? "Tutup Rekening" : "Kirim Amplop Digital"}</span>
          </button>

          <AnimatePresence>
            {showGift && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 space-y-3 text-left">
                  {WEDDING_DATA.gifts.map((gift) => (
                    <div
                      key={gift.accountNumber}
                      className="rounded-2xl border border-cream-300 bg-cream-50/90 p-4"
                    >
                      <p className="text-xs font-semibold text-sage-700">
                        {gift.bank}
                      </p>
                      <p className="mt-1 font-mono text-base font-bold tracking-wider text-taupe-800">
                        {gift.accountNumber}
                      </p>
                      <p className="text-xs text-taupe-600">
                        a.n. {gift.accountHolder}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleCopy(gift.accountNumber)}
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-taupe-700 shadow-sm ring-1 ring-cream-300 transition hover:bg-cream-100"
                      >
                        {copiedAcc === gift.accountNumber ? (
                          <>
                            <Check className="h-3 w-3 text-sage-600" />
                            <span>Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Salin Nomor</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* RSVP & Guestbook */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, delay: 0.1 }}
        className="relative z-10 mx-auto mt-10 max-w-sm rounded-3xl border border-cream-300/80 bg-white/90 p-6 shadow-md backdrop-blur-sm"
      >
        <div className="text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-sage-100 text-sage-700">
            <MessageCircleHeart className="h-5 w-5" />
          </div>
          <h3 className="mt-2.5 font-script text-4xl text-taupe-800">
            RSVP &amp; Ucapan
          </h3>
          <p className="mt-1 text-xs text-taupe-600">
            Konfirmasi kehadiran &amp; kirimkan doa terbaik untuk kedua mempelai.
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-sage-100/80 px-3 py-1 text-[11px] font-medium text-sage-700">
            <Users className="h-3.5 w-3.5" />
            <span>
              {wishes.length} Ucapan • {hadirCount} Konfirmasi Hadir
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-medium text-taupe-700">
              Nama Tamu
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Bpk. Ahmad & Keluarga"
              className="w-full rounded-xl border border-cream-300 bg-cream-50/70 px-3.5 py-2.5 text-sm text-taupe-800 placeholder:text-taupe-600/45 focus:border-sage-400 focus:outline-none focus:ring-2 focus:ring-sage-200"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-taupe-700">
                Kehadiran
              </label>
              <select
                value={attendance}
                onChange={(e) =>
                  setAttendance(e.target.value as GuestWish["attendance"])
                }
                className="w-full rounded-xl border border-cream-300 bg-cream-50/70 px-3 py-2.5 text-xs text-taupe-800 focus:border-sage-400 focus:outline-none focus:ring-2 focus:ring-sage-200"
              >
                <option value="hadir">InsyaAllah Hadir</option>
                <option value="ragu">Masih Ragu</option>
                <option value="tidak_hadir">Berhalangan</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-taupe-700">
                Jumlah Tamu
              </label>
              <select
                disabled={attendance === "tidak_hadir"}
                value={guestsCount}
                onChange={(e) => setGuestsCount(Number(e.target.value))}
                className="w-full rounded-xl border border-cream-300 bg-cream-50/70 px-3 py-2.5 text-xs text-taupe-800 disabled:opacity-50 focus:border-sage-400 focus:outline-none focus:ring-2 focus:ring-sage-200"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} Orang
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-taupe-700">
              Ucapan &amp; Doa
            </label>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Tuliskan doa dan ucapan hangat untuk ${WEDDING_DATA.displayTitle}...`}
              className="w-full rounded-xl border border-cream-300 bg-cream-50/70 px-3.5 py-2.5 text-sm text-taupe-800 placeholder:text-taupe-600/45 focus:border-sage-400 focus:outline-none focus:ring-2 focus:ring-sage-200"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sage-600 to-mauve-700 py-2.5 text-sm font-medium text-white shadow transition hover:opacity-95 disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{submitting ? "Mengirim..." : "Kirim Ucapan"}</span>
          </button>

          {feedback && (
            <p className="text-center text-xs font-medium text-sage-700">
              {feedback}
            </p>
          )}
        </form>

        {/* Wishes Feed */}
        <div className="mt-6 max-h-72 space-y-2.5 overflow-y-auto pr-1 invitation-scroll">
          {wishes.map((w) => (
            <div
              key={w.id}
              className="rounded-2xl border border-cream-200 bg-cream-50/80 p-3.5 text-left"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-serif text-sm font-semibold text-taupe-800">
                  {w.name}
                </p>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                    ATTENDANCE_BADGE[w.attendance]
                  }`}
                >
                  {ATTENDANCE_LABELS[w.attendance]}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-taupe-700">
                {w.message}
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1 text-[10px] text-taupe-600/70">
                <Heart className="h-2.5 w-2.5 fill-mauve-300 text-mauve-500" />
                <span>
                  {new Date(w.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
