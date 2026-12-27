import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Waypoint } from "@/components/space/waypoint";
import { AuroraText } from "@/components/magicui/aurora-text";

const description =
  "Prakasit Jaiharn is a lead engineer who builds AI platforms and the web apps people use them through.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Prakasit Jaiharn",
    description,
    url: "/about",
    images: ["/og-home.jpg"],
  },
};

export default function AboutPage() {
  return (
    <main className="relative flex flex-1 items-center justify-center px-6 py-8 font-space sm:px-10">
      <div className="grid w-full max-w-4xl items-center gap-8 md:grid-cols-[2fr_3fr] md:gap-14">
        <Image
          src="/portrait.svg"
          alt="Portrait of Prakasit Jaiharn"
          width={504}
          height={637}
          unoptimized
          priority
          className="w-48 mask-b-from-75% md:w-full"
        />
        <div className="flex flex-col gap-6">
          <h2 className="text-5xl sm:text-7xl">
            <AuroraText colors={["#FFD700", "#FFA500", "#FFFF00"]} speed={3}>
              About
            </AuroraText>
          </h2>
          <div className="flex flex-col gap-4 leading-relaxed text-star-dust-white/75">
            <p className="text-xl leading-relaxed text-supernova-gold">
              I’m Prakasit Jaiharn. I build AI platforms and the web apps people use them through.
            </p>
            <p>I work with Go, Python, PostgreSQL, TypeScript, React and Next.js.</p>
            <p>
              I led the team behind an enterprise AI platform for National Telecom.{" "}
              <Link href="/showcase" className="text-supernova-gold underline underline-offset-4">
                See it in the showcase
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
      <Waypoint towards="right" href="/" label="Home" className="absolute right-10 top-1/2 -mt-4 hidden xl:flex" />
    </main>
  );
}
