import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kkvasan.ca"),
  title: "Keerthi | Link Hub",
  description: "Keerthi's link hub: web development and UI/UX, film and VFX, graphic design, and K2 Digital Media.",
  icons: {
    icon: "/MyLogo-Main.svg",
    shortcut: "/MyLogo-Main.svg",
    apple: "/MyLogo-Main.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
    },
  },
  openGraph: {
    title: "Keerthi | Link Hub",
    description: "Keerthi's link hub: web development and UI/UX, film and VFX, graphic design, and K2 Digital Media.",
    url: "https://kkvasan.ca",
    siteName: "Keerthi",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Keerthi | Link Hub",
    description: "Keerthi's link hub: web development and UI/UX, film and VFX, graphic design, and K2 Digital Media.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} overflow-y-auto overflow-x-hidden antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
