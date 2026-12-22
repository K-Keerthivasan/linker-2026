import Image from "next/image";
import Link from "next/link";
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

const K2_SITE = "https://www.k2digitalmedia.ca";

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/kkvasan_/", Icon: Instagram },
  { label: "X", href: "https://x.com/_Keerthivasan_K", Icon: Twitter },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kkvasan/", Icon: Linkedin },
  { label: "GitHub", href: "https://github.com/K-Keerthivasan", Icon: Github },
  { label: "Email", href: "mailto:kkvasan99@outlook.com", Icon: Mail },
];

const scenes = ["Home", "Work", "Design", "About"];

export default function HubPage() {
  return (
    <div className="hub">
      <header className="hub-top">
        <span className="hub-mark">
          <i aria-hidden="true" /> kkvasan.ca
        </span>
        <a className="hub-status" href={`${K2_SITE}/contact`} target="_blank" rel="noopener noreferrer">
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

          {/* K2 Digital Media, in K2's own brand */}
          <div className="portal portal-k2">
            <div className="pk-brand">
              <Image src="/k2-logo.png" alt="K2 Digital Media logo" width={56} height={56} />
              <div>
                <p className="portal-kicker">Portal 03 · Studio</p>
                <h2>K2 Digital Media</h2>
                <p>Websites, branding and video for local businesses. Hiring and quotes go through K2.</p>
              </div>
            </div>
            <div className="pk-actions">
              <a className="pk-primary" href={`${K2_SITE}/contact`} target="_blank" rel="noopener noreferrer">
                Hire via K2 <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href={K2_SITE} target="_blank" rel="noopener noreferrer">
                k2digitalmedia.ca
              </a>
              <Link href="/k2">K2 link hub</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="hub-foot">
        <span>© 2026 Keerthivasan</span>
        <span>kkvasan.ca · kkvasan.com</span>
      </footer>
    </div>
  );
}
