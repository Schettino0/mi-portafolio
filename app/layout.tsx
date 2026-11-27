import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://eduardo-schettino.netlify.app";
const TITLE = "Eduardo Schettino — Ingeniero de Automatización y Software";
const DESCRIPTION =
  "Portafolio de Eduardo Schettino, Ingeniero de Proyectos en automatización industrial (PLC, SCADA, HMI, AVEVA) y desarrollo de software en Santiago, Chile.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Eduardo Schettino",
  },
  description: DESCRIPTION,
  keywords: [
    "Eduardo Schettino",
    "Ingeniero de Automatización",
    "Automatización Industrial",
    "PLC",
    "SCADA",
    "HMI",
    "AVEVA System Platform",
    "Allen-Bradley",
    "Rockwell",
    "Ingeniero de Proyectos",
    "Software Developer",
    "Santiago, Chile",
  ],
  authors: [{ name: "Eduardo Schettino" }],
  creator: "Eduardo Schettino",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Eduardo Schettino — Portafolio",
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#111110",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Eduardo Schettino",
  jobTitle: "Ingeniero de Proyectos — Automatización Industrial y Software",
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Santiago",
    addressCountry: "CL",
  },
  knowsAbout: [
    "Automatización Industrial",
    "PLC",
    "SCADA",
    "HMI",
    "AVEVA System Platform",
    "Software Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${archivo.variable} ${jetBrainsMono.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
