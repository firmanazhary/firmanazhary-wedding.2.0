import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { WEDDING_DATA } from "@/data/wedding";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: `The Wedding of ${WEDDING_DATA.displayTitle}`,
  description: `Undangan Pernikahan ${WEDDING_DATA.bride.fullName} & ${WEDDING_DATA.groom.fullName} — ${WEDDING_DATA.events.dayDate}`,
  openGraph: {
    title: `The Wedding of ${WEDDING_DATA.displayTitle}`,
    description: `Kami mengundang Anda menghadiri hari bahagia kami pada ${WEDDING_DATA.events.dayDate}.`,
    images: ["/images/couple-garden.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${greatVibes.variable} ${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="antialiased selection:bg-mauve-300/40 selection:text-taupe-800">
        {children}
      </body>
    </html>
  );
}
