import { Waypoint } from "@/components/space/waypoint";
import { AuroraText } from "@/components/magicui/aurora-text";
import { ScrambleText } from "@/components/custom/text/scramble-text";
import { FadeInText } from "@/components/custom/text/fade-in-text";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Welcome to Prakasit Jaiharn's creative developer portfolio. Explore innovative web experiences, stunning animations, and cutting-edge frontend development showcasing skills in React, Next.js, and modern web technologies.",
  openGraph: {
    title: "Prakasit Jaiharn | Creative Developer Portfolio - Home",
    description:
      "Welcome to Prakasit Jaiharn's creative developer portfolio. Explore innovative web experiences and stunning animations.",
    url: "/",
    images: [
      {
        url: "/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Prakasit Jaiharn Portfolio Home Page",
      },
    ],
  },
  twitter: {
    title: "Prakasit Jaiharn | Creative Developer Portfolio - Home",
    description:
      "Welcome to Prakasit Jaiharn's creative developer portfolio. Explore innovative web experiences and stunning animations.",
    images: ["/og-home.jpg"],
  },
};

export default function Home() {
  return (
    <main className="relative flex min-h-96 flex-1 flex-col items-center justify-center">
      <Waypoint
        towards="left"
        href="/about"
        label="About"
        className="absolute bottom-20 left-6 sm:left-10 xl:bottom-1/2 xl:-mb-4"
      />
      <FadeInText
        delay={0.3}
        fadeInOnLoad
        className="text-7xl sm:text-9xl font-space absolute top-[10%] left-1/2 -translate-x-1/2"
      >
        <AuroraText colors={["#FFD700", "#FFA500", "#FFFF00"]} speed={3}>
          Home
        </AuroraText>
      </FadeInText>
      {/* The effect replaces its children with plain text, so all styling belongs on the wrapper. */}
      <ScrambleText
        className="px-6 text-center font-space text-xl text-supernova-gold max-xl:max-w-3xl sm:text-2xl"
        scrambleOnLoad
        scrambleOnPointerEnter={false}
      >
        Above the sky lie stars and planets—yet one place stands apart.
      </ScrambleText>
      <Waypoint
        towards="right"
        href="/showcase"
        label="Showcase"
        className="absolute bottom-20 right-6 sm:right-10 xl:bottom-1/2 xl:-mb-4"
      />
      <Waypoint towards="down" href="/contact" label="Contact" className="absolute bottom-4" />
    </main>
  );
}
