import type { Metadata } from "next";
import { Bebas_Neue, Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

// Same display pair as the film site: Bebas Neue titles, one Instrument Serif
// italic word for emphasis.
const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

const title = "Keerthivasan | Link Hub";
const description =
  "Keerthivasan's link hub: web development and UI/UX, film and VFX, graphic design and social media, and K2 Digital Media.";

// Icons come from the file conventions in app/: favicon.ico, icon.png and
// apple-icon.png (a PNG, because Apple and chat apps ignore SVG icons).
export const metadata: Metadata = {
  metadataBase: new URL("https://www.kkvasan.ca"),
  title,
  description,
  applicationName: "Keerthivasan",
  authors: [{ name: "Keerthivasan", url: "https://www.kkvasan.ca" }],
  creator: "Keerthivasan",
  keywords: ["Keerthivasan", "kkvasan", "web developer", "UI/UX designer", "filmmaker", "VFX", "graphic design", "K2 Digital Media", "London Ontario"],
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Keerthivasan",
    locale: "en_CA",
    type: "website",
    images: [{ url: "/og/link-hub-og.png", width: 1200, height: 630, alt: "Keerthivasan: developer, designer, filmmaker. Links to the developer portfolio, the film and design portfolio and K2 Digital Media." }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@_Keerthivasan_K",
    images: ["/og/link-hub-og.png"],
  },
};

export const viewport = { themeColor: "#0b0a09" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} ${bebas.variable} ${instrumentSerif.variable} overflow-x-hidden antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
