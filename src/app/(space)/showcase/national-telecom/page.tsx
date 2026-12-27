import { Metadata } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import { Chat } from "@/components/chat/chat";

// The site's other fonts have no Thai glyphs.
const plexThai = IBM_Plex_Sans_Thai({
  subsets: ["latin", "thai"],
  weight: ["400", "600"],
});

const description =
  "Ask about the enterprise AI agent platform Prakasit Jaiharn led for National Telecom (NT), in Thai or English.";

export const metadata: Metadata = {
  title: "National Telecom Project",
  description,
  alternates: { canonical: "/showcase/national-telecom" },
  openGraph: {
    title: "National Telecom Project | Prakasit Jaiharn",
    description,
    url: "/showcase/national-telecom",
    images: ["/og-home.jpg"],
  },
};

export default function NationalTelecomPage() {
  return (
    <div className={plexThai.className}>
      <Chat />
    </div>
  );
}
