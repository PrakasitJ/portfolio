import { LeftArrowAnimation } from "@/components/custom/left-arrow/left-arrow-animation";
import { LeftArrow } from "@/components/custom/left-arrow/left-arrow";
import { RightArrow } from "@/components/custom/right-arrow/right-arrow";
import { RightArrowAnimation } from "@/components/custom/right-arrow/right-arrow-animation";
import Link from "next/link";
import { StarsBackground } from "@/components/animate-ui/components/backgrounds/stars";
import { AuroraText } from "@/components/magicui/aurora-text";
import { ScrambleText } from "@/components/custom/text/scramble-text";
import { FadeInText } from "@/components/custom/text/fade-in-text";
import { NavOptions } from "@/app/components/nav-options";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description: "Welcome to Prakasit Jaiharn's creative developer portfolio. Explore innovative web experiences, stunning animations, and cutting-edge frontend development showcasing skills in React, Next.js, and modern web technologies.",
  openGraph: {
    title: "Prakasit Jaiharn | Creative Developer Portfolio - Home",
    description: "Welcome to Prakasit Jaiharn's creative developer portfolio. Explore innovative web experiences and stunning animations.",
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
    description: "Welcome to Prakasit Jaiharn's creative developer portfolio. Explore innovative web experiences and stunning animations.",
    images: ["/og-home.jpg"],
  },
};

export default function Home() {
  return (
    <div className="flex flex-col w-full h-screen">
      <nav className="flex flex-row justify-between w-full h-fit bg-void-black gap-4 p-10">
        <Logo />
        <NavOptions />
      </nav>
      <main className="min-w-full flex-1">
        <HomeContent />
      </main>
      <footer className="w-full h-fit bg-void-black">
        <FooterContent />
      </footer>
    </div>
  );
}

function HomeContent() {
  return (
    <StarsBackground className="min-w-full flex-1 flex flex-col items-center justify-center">
      <div className="min-w-full flex-1 flex flex-col items-center justify-center relative">
        <LeftArrowAnimation>
          <LeftArrow href="/" label="About" />
        </LeftArrowAnimation>
        <FadeInText
          delay={3}
          fadeInOnLoad
          className="text-9xl font-space absolute top-[15%] left-1/2 -translate-x-1/2"
        >
          <AuroraText colors={["#FFD700", "#FFA500", "#FFFF00"]} speed={3}>
            Home
          </AuroraText>
        </FadeInText>
        <ScrambleText
          className="text-2xl font-space text-supernova-gold"
          scrambleOnLoad
          scrambleOnPointerEnter={false}
        >
          <p className="text-2xl font-space text-supernova-gold">
            Above the sky lie stars and planets—yet one place stands apart.
          </p>
        </ScrambleText>
        <RightArrowAnimation>
          <RightArrow href="/" label="Showcase" />
        </RightArrowAnimation>
      </div>
    </StarsBackground>
  );
}

function Logo() {
  return (
    <Link href="/" className="w-fit h-fit self-end">
      <h1 className="text-2xl font-space text-supernova-gold">PrakasitJ</h1>
    </Link>
  );
}

function FooterContent() {
  return (
    <div className="w-full h-fit bg-void-black flex gap-4 p-10 flex-row justify-between font-space">
      <Link href="https://github.com/PrakasitJ" className="text-supernova-gold" target="_blank">
        Github : PrakasitJ
      </Link>
      <Link href="https://www.linkedin.com/in/prakasit-jaiharn-233948328/" className="text-supernova-gold" target="_blank">
        LinkedIn : Prakasit Jaiharn
      </Link>
      <Link href="mailto:big0231@gmail.com" className="text-supernova-gold" target="_blank">
        Email : big0231@gmail.com
      </Link>
    </div>
  );
}
