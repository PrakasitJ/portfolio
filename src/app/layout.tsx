import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Prakasit Jaiharn | Creative Developer Portfolio",
    template: "%s | Prakasit Jaiharn",
  },
  description:
    "Creative developer portfolio showcasing innovative web experiences with stunning visual effects, animations, and modern UI/UX design. Specializing in React, Next.js, and interactive web technologies.",
  keywords: [
    "Prakasit Jaiharn",
    "PrakasitJ",
    "developer",
    "portfolio",
    "web developer",
    "React",
    "Next.js",
    "frontend developer",
    "creative developer",
    "UI/UX",
    "animations",
    "visual effects",
    "GSAP",
    "Three.js",
    "interactive web design",
  ],
  authors: [{ name: "Prakasit Jaiharn", url: "https://github.com/PrakasitJ" }],
  creator: "Prakasit Jaiharn",
  publisher: "Prakasit Jaiharn",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "https://prakasitj.com"
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Prakasit Jaiharn | Creative Developer Portfolio",
    description:
      "Creative developer portfolio showcasing innovative web experiences with stunning visual effects, animations, and modern UI/UX design.",
    siteName: "Prakasit Jaiharn Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Prakasit Jaiharn - Creative Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prakasit Jaiharn | Creative Developer Portfolio",
    description:
      "Creative developer portfolio showcasing innovative web experiences with stunning visual effects and animations.",
    images: ["/og-image.jpg"],
    creator: "@PrakasitJ",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#FFD700",
      },
    ],
  },
  manifest: "/site.webmanifest",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFD700" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://prakasitj.com/#person",
        name: "Prakasit Jaiharn",
        alternateName: "PrakasitJ",
        description:
          "Creative developer specializing in innovative web experiences with stunning visual effects, animations, and modern UI/UX design.",
        url: "https://prakasitj.com",
        image: "https://prakasitj.com/profile-image.jpg",
        sameAs: [
          "https://github.com/PrakasitJ",
          "https://www.linkedin.com/in/prakasit-jaiharn-233948328/",
        ],
        jobTitle: "Frontend Developer",
        worksFor: {
          "@type": "Organization",
          name: "Freelance",
        },
        knowsAbout: [
          "React",
          "Next.js",
          "JavaScript",
          "TypeScript",
          "CSS",
          "GSAP",
          "Three.js",
          "Web Development",
          "UI/UX Design",
          "Frontend Development",
        ],
        email: "big0231@gmail.com",
      },
      {
        "@type": "WebSite",
        "@id": "https://prakasitj.com/#website",
        url: "https://prakasitj.com",
        name: "Prakasit Jaiharn | Creative Developer Portfolio",
        description:
          "Creative developer portfolio showcasing innovative web experiences with stunning visual effects, animations, and modern UI/UX design.",
        author: {
          "@id": "https://prakasitj.com/#person",
        },
        inLanguage: "en-US",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate:
              "https://prakasitj.com/search?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "CreativeWork",
        "@id": "https://prakasitj.com/#portfolio",
        name: "Visual Effects Portfolio",
        description:
          "Collection of interactive visual effects including glass morphism, lens effects, and other creative web experiences.",
        creator: {
          "@id": "https://prakasitj.com/#person",
        },
        url: "https://prakasitj.com",
        genre: "Web Development",
        keywords:
          "React, Next.js, Visual Effects, Animations, Glass Morphism, Lens Effects",
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
