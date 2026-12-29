import type { Metadata } from "next";
import WeddingInvitationApp from "@/components/WeddingInvitationApp";
import { WEDDING_DATA } from "@/data/wedding";

interface HomePageProps {
  searchParams: Promise<{ to?: string | string[] }>;
}

function normalizeGuest(raw?: string | string[]): string {
  const val = Array.isArray(raw) ? raw[0] : raw;
  return val ? val.trim() : "";
}

export async function generateMetadata({
  searchParams,
}: HomePageProps): Promise<Metadata> {
  const resolved = await searchParams;
  const guest = normalizeGuest(resolved.to);
  const title = guest
    ? `Undangan untuk ${guest} — ${WEDDING_DATA.displayTitle}`
    : `The Wedding of ${WEDDING_DATA.displayTitle}`;

  return {
    title,
    description: `Dengan memohon rahmat Allah SWT, kami mengundang ${
      guest || "Bapak/Ibu/Saudara/i"
    } untuk menghadiri pernikahan ${WEDDING_DATA.bride.fullName} & ${
      WEDDING_DATA.groom.fullName
    } pada ${WEDDING_DATA.events.dayDate}.`,
  };
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolved = await searchParams;
  const guestName = normalizeGuest(resolved.to);

  return <WeddingInvitationApp guestName={guestName} />;
}
