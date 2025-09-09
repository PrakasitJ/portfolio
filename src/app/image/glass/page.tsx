import { GlassImage } from "@/components/GlassImage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Glass Morphism Effect",
  description: "Interactive glass morphism effect demonstration using React and modern CSS techniques. Experience frosted glass aesthetics with smooth animations and visual depth.",
  keywords: ["glass morphism", "glassmorphism", "CSS effects", "React animation", "visual effects", "frosted glass", "UI design"],
  openGraph: {
    title: "Glass Morphism Effect | Prakasit Jaiharn",
    description: "Interactive glass morphism effect demonstration with frosted glass aesthetics and smooth animations.",
    url: "/image/glass",
    images: [
      {
        url: "/og-glass-effect.jpg",
        width: 1200,
        height: 630,
        alt: "Glass Morphism Effect by Prakasit Jaiharn",
      },
    ],
  },
  twitter: {
    title: "Glass Morphism Effect | Prakasit Jaiharn",
    description: "Interactive glass morphism effect demonstration with frosted glass aesthetics and smooth animations.",
    images: ["/og-glass-effect.jpg"],
  },
};

export default function ImagePage() {
  return (
    <div className="rounded-md overflow-hidden w-fit h-fit">
      <GlassImage />
    </div>
  );
}
