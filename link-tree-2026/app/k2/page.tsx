import type { Metadata } from "next";
import Image from "next/image";
import { Roboto, Roboto_Mono } from "next/font/google";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Calculator,
  Clapperboard,
  Code,
  Globe,
  Info,
  Instagram,
  Linkedin,
  Mail,
  MessageSquare,
  Wrench,
} from "lucide-react";
import "./k2.css";

// The K2 brand typeface, loaded only on this route.
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE = "https://www.k2digitalmedia.ca";
const description =
  "K2 Digital Media helps small and medium-sized businesses with websites, Microsoft 365, IT support, cloud, software and automation. Based in London, Ontario.";

export const metadata: Metadata = {
  title: "K2 Digital Media | Links",
  description,
  alternates: { canonical: "/k2" },
  icons: { icon: "/k2-logo.png", apple: "/k2-logo.png" },
  openGraph: {
    title: "K2 Digital Media | Links",
    description,
    url: "https://kkvasan.ca/k2",
    siteName: "K2 Digital Media",
    type: "website",
    images: [{ url: "/k2-logo.png", width: 512, height: 512, alt: "K2 Digital Media logo" }],
  },
  twitter: { card: "summary", title: "K2 Digital Media | Links", description },
};

const services = [
  "Web solutions",
  "Office IT",
  "IT support",
  "Microsoft 365 and cloud",
  "Automation and AI",
  "Software solutions",
];

const links = [
  { label: "Website", note: "k2digitalmedia.ca", href: SITE, icon: Globe },
  { label: "Services", note: "Everything we set up and support", href: `${SITE}/services`, icon: Wrench },
  { label: "Our work", note: "Sites and systems we have shipped", href: `${SITE}/work`, icon: BriefcaseBusiness },
  { label: "About K2", note: "Who we are and how we work", href: `${SITE}/about`, icon: Info },
  { label: "Instagram", note: "@k2digitalmedia_", href: "https://www.instagram.com/k2digitalmedia_/", icon: Instagram },
  { label: "LinkedIn", note: "K2 Digital Media", href: "https://www.linkedin.com/company/k2digitalmedia/", icon: Linkedin },
  { label: "Email", note: "info@k2digitalmedia.ca", href: "mailto:info@k2digitalmedia.ca", icon: Mail },
];

const founder = [
  { label: "Developer portfolio", note: "dev.kkvasan.ca", href: "https://dev.kkvasan.ca/", icon: Code },
  { label: "Film and design portfolio", note: "film.kkvasan.ca", href: "https://film.kkvasan.ca/", icon: Clapperboard },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "K2 Digital Media",
  url: SITE,
  logo: "https://kkvasan.ca/k2-logo.png",
  email: "info@k2digitalmedia.ca",
  areaServed: "London, Ontario",
  address: { "@type": "PostalAddress", addressLocality: "London", addressRegion: "ON", addressCountry: "CA" },
  sameAs: [
    "https://www.instagram.com/k2digitalmedia_/",
    "https://www.linkedin.com/company/k2digitalmedia/",
  ],
};

export default function K2LinksPage() {
  return (
    <main className={`k2-hub ${roboto.variable} ${robotoMono.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="k2-wrap">
        <header className="flex flex-col items-center text-center">
          <Image
            src="/k2-logo.png"
            alt="K2 Digital Media logo"
            width={96}
            height={96}
            priority
            className="drop-shadow-[0_10px_30px_rgba(0,180,200,0.35)]"
          />
          <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">K2 Digital Media</h1>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--k2-muted)]">
            The website. The office. The work in between. IT, web and automation
            for small and medium-sized businesses in London, Ontario.
          </p>
          <span className="k2-status k2-mono mt-5">
            <i aria-hidden="true" /> Taking new projects
          </span>
        </header>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <a className="k2-cta is-primary" href={`${SITE}/contact`}>
            <MessageSquare size={18} aria-hidden="true" /> Contact us
          </a>
          <a className="k2-cta is-ghost" href={`${SITE}/quote`}>
            <Calculator size={18} aria-hidden="true" /> Get a quote
          </a>
        </div>

        <p className="k2-section-label k2-mono">What we do</p>
        <div className="k2-services">
          {services.map((service) => (
            <span key={service}>{service}</span>
          ))}
        </div>

        <p className="k2-section-label k2-mono">Links</p>
        <nav className="grid gap-2.5" aria-label="K2 Digital Media links">
          {links.map(({ label, note, href, icon: Icon }) => (
            <a key={label} className="k2-link" href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
              <span className="k2-link-icon">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span>
                <span className="font-medium">{label}</span>
                <small>{note}</small>
              </span>
              <ArrowUpRight size={17} className="text-[var(--k2-muted)]" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <p className="k2-section-label k2-mono">Founder: Keerthivasan</p>
        <div className="grid gap-2.5">
          {founder.map(({ label, note, href, icon: Icon }) => (
            <a key={label} className="k2-link" href={href} target="_blank" rel="noreferrer">
              <span className="k2-link-icon">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span>
                <span className="font-medium">{label}</span>
                <small>{note}</small>
              </span>
              <ArrowUpRight size={17} className="text-[var(--k2-muted)]" aria-hidden="true" />
            </a>
          ))}
        </div>

        <footer className="k2-mono mt-12 text-center text-[11px] uppercase tracking-[0.16em] text-[var(--k2-muted)]">
          &copy; {new Date().getFullYear()} K2 Digital Media. London, Ontario.
        </footer>
      </div>
    </main>
  );
}
