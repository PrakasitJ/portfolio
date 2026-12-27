import { Metadata } from "next";
import { Waypoint } from "@/components/space/waypoint";
import { AuroraText } from "@/components/magicui/aurora-text";

const description = "Reach Prakasit Jaiharn by email, on LinkedIn or on GitHub.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Prakasit Jaiharn",
    description,
    url: "/contact",
    images: ["/og-home.jpg"],
  },
};

const CHANNELS = [
  { name: "Email", value: "big0231@gmail.com", href: "mailto:big0231@gmail.com" },
  {
    name: "LinkedIn",
    value: "Prakasit Jaiharn",
    href: "https://www.linkedin.com/in/prakasit-jaiharn-233948328/",
  },
  { name: "GitHub", value: "PrakasitJ", href: "https://github.com/PrakasitJ" },
];

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col items-center gap-10 px-6 pb-16 font-space sm:px-10">
      <Waypoint towards="up" href="/" label="Home" />
      <div className="my-auto flex w-full max-w-3xl flex-col gap-10">
        <h2 className="text-5xl sm:text-7xl">
          <AuroraText colors={["#FFD700", "#FFA500", "#FFFF00"]} speed={3}>
            Contact
          </AuroraText>
        </h2>
        <ul className="border-t border-supernova-gold/40">
          {CHANNELS.map(({ name, value, href }) => (
            <li key={name} className="border-b border-supernova-gold/40">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-1 py-5 text-supernova-gold transition-[padding] duration-200 hover:pl-3 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="text-star-dust-white/75">{name}</span>
                <span className="text-xl wrap-anywhere sm:text-2xl">{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
