import Image from "next/image";
import { ArrowUpRight, Github, Instagram, Linkedin, Mail, Play, Twitter } from "lucide-react";
import PortalLink from "@/components/PortalLink";
import "./hub.css";

/*
 * kkvasan.ca: the personal link hub.
 * Each portal card is drawn in its own site's UI system, so the hub previews
 * where it leads: the developer card is a code editor (blueprint blue), the
 * film card an edit timeline (cinema red), and the K2 card uses K2's brand.
 * The page itself borrows the film site's base: warm ink, grain, mono labels,
 * Bebas Neue titles.
 */

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/kkvasan_/", Icon: Instagram },
  { label: "X", href: "https://x.com/_Keerthivasan_K", Icon: Twitter },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kkvasan/", Icon: Linkedin },
  { label: "GitHub", href: "https://github.com/K-Keerthivasan", Icon: Github },
  { label: "Email", href: "mailto:kkvasan99@outlook.com", Icon: Mail },
];

const scenes = ["Home", "Work", "Design", "About"];

const DEV = "https://dev.kkvasan.ca";
const K2_LINKS = "https://www.k2digitalmedia.ca/links";

/** My apps and builders; slugs match their pages on the dev portfolio. */
const APPS = [
  { slug: "reels-studio-ui", name: "Reels Studio", cmd: "reels-studio", line: "Reels and Shorts editor, 21 templates" },
  { slug: "resume-forge", name: "Resume Forge", cmd: "resume-forge", line: "Local-first career workspace" },
  { slug: "k2-press", name: "K2 Press", cmd: "k2-press", line: "Posts and carousels for K2 and JKR" },
  { slug: "k2-cut", name: "K2 Cut", cmd: "k2cut", line: "Auto-tightens talking-head video" },
  { slug: "hermes-interview-assistant", name: "Hermes", cmd: "hermes", line: "Local AI interview practice" },
  { slug: "wp-builder", name: "WP Builder", cmd: "wpb setup", line: "WordPress sites from one command" },
  { slug: "shopify-builder", name: "Shopify Builder", cmd: "spb dev", line: "One theme, an overlay per store" },
  { slug: "jkr-discord-manager", name: "JKR Discord Manager", cmd: "jkr plan", line: "Discord server as configuration" },
  { slug: "mediadock", name: "MediaDock", cmd: "mediadock", line: "Self-hosted media downloader" },
];

/** A slice of the theme gallery; the full 19 are on the dev portfolio. */
const THEMES = [
  { key: "k2", name: "K2 Digital Media", url: "https://www.k2digitalmedia.ca/" },
  { key: "ecommerce", name: "K2 Supply", url: "https://ecommerce-website-template-lime.vercel.app/" },
  { key: "saas", name: "K2 Orbit", url: "https://saa-s-landing-page-template-two.vercel.app/" },
  { key: "booking", name: "Veloura Atelier", url: "https://booking-website-template-omega.vercel.app/" },
  { key: "restaurant", name: "Casa Lucia", url: "https://restaurant-website-template-ivory.vercel.app/" },
  { key: "realestate", name: "K2 Estate", url: "https://real-estate-website-template.vercel.app/" },
  { key: "event", name: "Voltage Summit", url: "https://event-website-template.vercel.app/" },
  { key: "lms", name: "K2 Learn", url: "https://lms-website-template.vercel.app/" },
  { key: "healthcare", name: "Harbor Health", url: "https://healthcare-website-template.vercel.app/" },
  { key: "skandhaus", name: "Skandhaus", url: "https://skandhauspowersolutions.vercel.app/" },
  { key: "tower", name: "Tower Revisited", url: "https://tower-revisited.vercel.app/" },
  { key: "jkr", name: "JKR Studio", url: "https://jkr-studio-webpage.vercel.app/" },
];

/** Structured data: who this page is about and where else they are. */
const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Keerthivasan",
  alternateName: "kkvasan",
  url: "https://www.kkvasan.ca",
  image: "https://www.kkvasan.ca/icon.png",
  jobTitle: "Developer, designer and filmmaker",
  worksFor: { "@type": "Organization", name: "K2 Digital Media", url: "https://www.k2digitalmedia.ca" },
  address: { "@type": "PostalAddress", addressLocality: "London", addressRegion: "ON", addressCountry: "CA" },
  sameAs: [
    "https://dev.kkvasan.ca",
    "https://film.kkvasan.ca",
    "https://www.instagram.com/kkvasan_/",
    "https://x.com/_Keerthivasan_K",
    "https://www.linkedin.com/in/kkvasan/",
    "https://github.com/K-Keerthivasan",
  ],
};

export default function HubPage() {
  return (
    <div className="hub">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
      />
      <header className="hub-top">
        <span className="hub-mark">
          <i aria-hidden="true" /> kkvasan.ca
        </span>
        <a className="hub-status" href={K2_LINKS} target="_blank" rel="noopener noreferrer">
          <i aria-hidden="true" /> Open for work via K2
        </a>
      </header>

      <main className="hub-main">
        <section className="hub-hero">
          <p className="hub-eyebrow">Link hub / 2026</p>
          <h1 className="hub-title">Keerthivasan</h1>
          <p className="hub-role">
            Developer, <em>designer</em>, filmmaker.
          </p>
          <p className="hub-lede">
            Websites and UI/UX on one side; film, VFX, graphic design and social media on the
            other. Client work runs through K2 Digital Media.
          </p>
          <nav className="hub-socials" aria-label="Social links">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer">
                <Icon size={15} aria-hidden="true" />
                {label}
              </a>
            ))}
          </nav>
        </section>

        <section className="hub-portals" aria-label="Portfolios">
          {/* Developer portfolio, drawn as a code editor */}
          <PortalLink sub="dev" className="portal portal-dev" aria-label="Developer portfolio, dev.kkvasan.ca">
            <div className="pd-tabbar" aria-hidden="true">
              <span className="pd-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="pd-tab">dev.kkvasan.ca / index.tsx</span>
            </div>
            <pre className="pd-code" aria-hidden="true">
              <span className="ln">01</span>
              <span className="c">{"// developer portfolio"}</span>
              {"\n"}
              <span className="ln">02</span>
              <span className="k">import</span> {"{ "}
              <span className="v">websites</span>, <span className="v">uiUx</span>,{" "}
              <span className="v">automation</span>
              {" }"}
              {"\n"}
              <span className="ln">03</span>
              {"   "}
              <span className="k">from</span> <span className="s">&quot;./dev&quot;</span>;{"\n"}
              <span className="ln">04</span>
              <span className="k">export default</span> <span className="f">ship</span>(
              <span className="v">websites</span>);<span className="caret" />
            </pre>
            <div className="portal-body">
              <p className="portal-kicker">Portal 01 · Code</p>
              <h2>Developer Portfolio</h2>
              <p>Websites, UI/UX case studies, automation and DevOps.</p>
              <span className="portal-cta">
                $ open dev.kkvasan.ca <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>
          </PortalLink>

          {/* Film and design portfolio, drawn as an edit timeline */}
          <PortalLink sub="film" className="portal portal-film" aria-label="Film and design portfolio, film.kkvasan.ca">
            <div className="pf-head" aria-hidden="true">
              <span>
                <i /> REC
              </span>
              <span>film.kkvasan.ca</span>
            </div>
            <div className="pf-track" aria-hidden="true">
              <span className="pf-ruler" />
              {scenes.map((scene, index) => (
                <span key={scene} className="pf-clip">
                  <small>SC 0{index + 1}</small>
                  {scene}
                </span>
              ))}
              <span className="pf-playhead" />
            </div>
            <div className="portal-body">
              <p className="portal-kicker">Portal 02 · Reel</p>
              <h2>Film &amp; Design Portfolio</h2>
              <p>Film, VFX, graphic design, brand systems and social media.</p>
              <span className="portal-cta">
                <Play size={14} aria-hidden="true" /> Play the reel <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>
          </PortalLink>

          {/* K2 Digital Media, in K2's own brand. It opens the K2 link hub,
              on K2's own domain, which carries the studio site, contact and quote links. */}
          <a className="portal portal-k2" href={K2_LINKS} target="_blank" rel="noopener noreferrer">
            <div className="pk-brand">
              <Image src="/k2-logo.png" alt="K2 Digital Media logo" width={56} height={56} />
              <div>
                <p className="portal-kicker">Portal 03 · Studio</p>
                <h2>K2 Digital Media</h2>
                <p>Websites, branding and video for local businesses. Hiring and quotes go through K2.</p>
              </div>
            </div>
            <div className="pk-actions">
              <span className="pk-primary">
                Open the K2 link hub <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>
          </a>
        </section>

        {/* Apps and builders: each opens its write-up on the dev portfolio. */}
        <section className="hub-shelf" aria-labelledby="apps-title">
          <div className="hub-shelf-head">
            <p className="hub-shelf-kicker">~/apps</p>
            <h2 id="apps-title">Apps &amp; builders</h2>
            <a href={`${DEV}/projects`} target="_blank" rel="noopener noreferrer">
              All projects <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <ul className="hub-apps">
            {APPS.map((app) => (
              <li key={app.slug}>
                <a href={`${DEV}/projects/${app.slug}`} target="_blank" rel="noopener noreferrer">
                  <span className="hub-app-cmd">$ {app.cmd}</span>
                  <strong>{app.name}</strong>
                  <span>{app.line}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Theme gallery: a strip of live sites, each opens the real site. */}
        <section className="hub-shelf" aria-labelledby="themes-title">
          <div className="hub-shelf-head">
            <p className="hub-shelf-kicker">19 live sites</p>
            <h2 id="themes-title">Theme gallery</h2>
            <a href={`${DEV}/projects/theme-gallery`} target="_blank" rel="noopener noreferrer">
              See all 19 <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <ul className="hub-themes">
            {THEMES.map((theme) => (
              <li key={theme.key}>
                <a href={theme.url} target="_blank" rel="noopener noreferrer">
                  <Image src={`/themes/${theme.key}.webp`} alt={`${theme.name} website`} width={480} height={300} />
                  <span>{theme.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="hub-foot">
        <span>© 2026 Keerthivasan</span>
        <span>kkvasan.ca · kkvasan.com</span>
      </footer>
    </div>
  );
}
