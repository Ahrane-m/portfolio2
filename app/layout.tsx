import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahrane.univ.jfn.ac.lk"),
  title: {
    default: "Ahrane Mahaganapathy — NLP & Speech Researcher",
    template: "%s · Ahrane Mahaganapathy",
  },
  description:
    "PhD researcher at the University of Jaffna specialising in Tamil Text-to-Speech synthesis, prosody modelling, and low-resource NLP.",
  keywords: ["Ahrane Mahaganapathy", "NLP researcher", "Tamil TTS", "text-to-speech", "prosody modelling", "low-resource languages", "University of Jaffna", "Sri Lanka"],
  authors: [{ name: "Ahrane Mahaganapathy" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "https://ahrane.univ.jfn.ac.lk",
    siteName: "Ahrane Mahaganapathy",
    title: "Ahrane Mahaganapathy — NLP & Speech Researcher",
    description: "PhD researcher specialising in Tamil NLP and expressive TTS.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahrane Mahaganapathy — NLP & Speech Researcher",
    description: "PhD researcher specialising in Tamil NLP and expressive TTS.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ahrane Mahaganapathy",
  url: "https://ahrane.univ.jfn.ac.lk",
  email: "ahrane@univ.jfn.ac.lk",
  jobTitle: "PhD Researcher",
  affiliation: { "@type": "Organization", name: "University of Jaffna" },
  knowsAbout: ["NLP", "Text-to-Speech", "Tamil", "Prosody Modelling"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }} className="antialiased">
        {children}
      </body>
    </html>
  );
}
