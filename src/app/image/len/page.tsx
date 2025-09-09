import { LenImage } from "@/components/LenImage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lens Effect",
  description: "Interactive lens effect demonstration using React and advanced CSS transforms. Experience dynamic magnification and distortion effects with smooth real-time interactions.",
  keywords: ["lens effect", "magnification", "CSS transforms", "React interaction", "visual effects", "distortion", "zoom effect"],
  openGraph: {
    title: "Lens Effect | Prakasit Jaiharn",
    description: "Interactive lens effect demonstration with dynamic magnification and distortion effects.",
    url: "/image/len",
    images: [
      {
        url: "/og-lens-effect.jpg",
        width: 1200,
        height: 630,
        alt: "Lens Effect by Prakasit Jaiharn",
      },
    ],
  },
  twitter: {
    title: "Lens Effect | Prakasit Jaiharn",
    description: "Interactive lens effect demonstration with dynamic magnification and distortion effects.",
    images: ["/og-lens-effect.jpg"],
  },
};

export default function ImagePage() {
    return (
        <div className="rounded-md overflow-hidden w-fit h-fit">
            <LenImage />
        </div>
    )
}