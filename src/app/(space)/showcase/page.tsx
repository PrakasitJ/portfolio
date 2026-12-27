import { ArrowRightIcon } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { AuroraText } from "@/components/magicui/aurora-text";
import { Planet } from "@/components/space/planet";
import { Waypoint } from "@/components/space/waypoint";
import { project } from "@/lib/nt-project";

const description =
  "Projects by Prakasit Jaiharn, starting with the enterprise AI agent platform he led for National Telecom (NT).";

export const metadata: Metadata = {
  title: "Showcase",
  description,
  alternates: { canonical: "/showcase" },
  openGraph: {
    title: "Showcase | Prakasit Jaiharn",
    description,
    url: "/showcase",
    images: ["/og-home.jpg"],
  },
};

export default function ShowcasePage() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center gap-8 px-6 py-8 sm:px-10">
      <Waypoint
        towards="left"
        href="/"
        label="Home"
        className="absolute left-10 top-[calc(50dvh-8rem)] hidden xl:flex"
      />
      <h2 className="font-space text-5xl sm:text-7xl">
        <AuroraText colors={["#FFD700", "#FFA500", "#FFFF00"]} speed={3}>
          Showcase
        </AuroraText>
      </h2>

      <article className="relative w-full max-w-5xl border border-supernova-gold/40 bg-void-black font-space text-supernova-gold transition-colors duration-200 has-[a:hover]:border-supernova-gold">
        <Link
          href="/showcase/national-telecom"
          className="group grid items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-supernova-gold md:grid-cols-[3fr_2fr]"
        >
          <Planet className="w-full p-6 md:order-last md:pl-0" />
          <div className="flex flex-col gap-4 p-6 pt-0 md:p-10">
            <h3 className="text-2xl leading-tight sm:text-3xl">{project.title}</h3>
            <p className="text-sm">{project.role}</p>
            <p className="text-sm leading-relaxed text-star-dust-white/75">{project.summary}</p>
            <span className="mt-2 flex items-center gap-1 text-xl">
              Open chat
              <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-2" />
            </span>
          </div>
        </Link>
        <ul className="grid gap-x-10 gap-y-4 border-t border-supernova-gold/40 p-6 text-sm leading-relaxed text-star-dust-white/75 md:grid-cols-2 md:p-10">
          {project.features.map(({ lead, rest }) => (
            <li key={lead}>
              <strong className="font-normal text-supernova-gold">{lead}</strong>
              {rest}
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
