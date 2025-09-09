import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visual Effects Showcase",
  description: "Explore interactive visual effects and animations including glass morphism, lens effects, and other creative web experiences built with React and modern web technologies.",
  openGraph: {
    title: "Visual Effects Showcase | Prakasit Jaiharn",
    description: "Explore interactive visual effects and animations including glass morphism, lens effects, and other creative web experiences.",
    url: "/image",
    images: [
      {
        url: "/og-image-effects.jpg",
        width: 1200,
        height: 630,
        alt: "Visual Effects Showcase by Prakasit Jaiharn",
      },
    ],
  },
  twitter: {
    title: "Visual Effects Showcase | Prakasit Jaiharn",
    description: "Explore interactive visual effects and animations including glass morphism, lens effects, and other creative web experiences.",
    images: ["/og-image-effects.jpg"],
  },
};

export default function ImageLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="rounded-md overflow-hidden w-fit h-fit">
            {children}
        </div>
    )
}