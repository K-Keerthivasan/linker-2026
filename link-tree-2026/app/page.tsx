"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { type Variants, AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Code,
  Cpu,
  Crown,
  ExternalLink,
  Film,
  Github,
  Link2,
  Palette,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
  Twitter,
  Zap,
} from "lucide-react";

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  phase: number;
  amp: number;
};

const links = [
  {
    id: 1,
    title: "Developer Portfolio",
    description: "Websites, UI/UX, automation and DevOps",
    key: "dev",
    icon: <Code size={24} />,
    color: "from-sky-500 to-blue-600",
    bgColor: "bg-gradient-to-br from-sky-500/10 to-blue-600/10",
    glowClass: "hover:shadow-[0_0_28px_rgba(56,189,248,0.18)]",
  },
  {
    id: 2,
    title: "Film & Design Portfolio",
    description: "Film, VFX, graphic design and social media work",
    key: "film",
    icon: <Film size={24} />,
    color: "from-red-500 to-rose-600",
    bgColor: "bg-gradient-to-br from-red-500/10 to-rose-600/10",
    glowClass: "hover:shadow-[0_0_28px_rgba(244,63,94,0.18)]",
  },
  {
    id: 3,
    title: "K2 Digital Media",
    description: "Websites, branding and video for local businesses",
    url: "https://k2digitalmedia.ca/",
    icon: <Briefcase size={24} />,
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-gradient-to-br from-blue-500/10 to-indigo-600/10",
    glowClass: "hover:shadow-[0_0_28px_rgba(59,130,246,0.18)]",
  },
  {
    id: 4,
    title: "K2 Link Hub",
    description: "Quotes, services and every K2 link in one place",
    // LEARNING NOTE: a root-relative path stays on whichever domain the visitor
    // used (kkvasan.ca or kkvasan.com), and opens in the same tab below.
    url: "/k2",
    icon: <Link2 size={24} />,
    color: "from-amber-400 to-orange-500",
    bgColor: "bg-gradient-to-br from-amber-400/10 to-orange-500/10",
    glowClass: "hover:shadow-[0_0_28px_rgba(251,146,60,0.18)]",
  },
];

const socials = [
  { id: "ig", title: "Instagram", url: "https://www.instagram.com/kkvasan_/", icon: <Instagram size={18} /> },
  { id: "x", title: "X / Twitter", url: "https://x.com/_Keerthivasan_K", icon: <Twitter size={18} /> },
  { id: "li", title: "LinkedIn", url: "https://www.linkedin.com/in/kkvasan/", icon: <Linkedin size={18} /> },
  { id: "gh", title: "GitHub", url: "https://github.com/K-Keerthivasan", icon: <Github size={18} /> },
  { id: "mail", title: "Email", url: "kkvasan99@outlook.com", icon: <Mail size={18} /> },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
};

export default function LinkTreePage() {
  const [activeHover, setActiveHover] = useState<number | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [binarySeed, setBinarySeed] = useState<number[]>([]);
  const [mounted, setMounted] = useState(false);
  const [year, setYear] = useState<number | null>(null);
  const themeMode = activeHover === 2 ? "fire" : activeHover ? "water" : "calm";
  const [loading, setLoading] = useState(true);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [showEmail, setShowEmail] = useState(false);
  const [baseDomain, setBaseDomain] = useState<"kkvasan.ca" | "kkvasan.com">("kkvasan.ca");
  const emailRef = useRef<HTMLDivElement | null>(null);
  const getLinkUrl = (link: (typeof links)[number]) =>
    "url" in link && link.url ? link.url : `https://${link.key}.${baseDomain}/`;
  const theme = (() => {
    switch (activeHover) {
      case 1:
        return {
          accent: "#38BDF8",
          glow: "rgba(56,189,248,0.28)",
          gradient: "from-sky-500/15 via-blue-500/10 to-indigo-500/15",
          particle: "bg-sky-400/35",
          line: "#7DD3FC",
        };
      case 2:
        return {
          accent: "#F43F5E",
          glow: "rgba(244,63,94,0.25)",
          gradient: "from-red-500/15 via-rose-500/10 to-red-600/15",
          particle: "bg-red-400/40",
          line: "#FDA4AF",
        };
      case 3:
        return {
          accent: "#3B82F6",
          glow: "rgba(59,130,246,0.25)",
          gradient: "from-blue-500/15 via-sky-500/10 to-indigo-500/15",
          particle: "bg-blue-400/35",
          line: "#93C5FD",
        };
      case 4:
        return {
          accent: "#FB923C",
          glow: "rgba(251,146,60,0.24)",
          gradient: "from-amber-500/15 via-orange-500/10 to-amber-600/15",
          particle: "bg-amber-400/35",
          line: "#FDBA74",
        };
      default:
        return {
          accent: "#22D3EE",
          glow: "rgba(34,211,238,0.16)",
          gradient: "from-slate-900/60 via-slate-950/70 to-black/80",
          particle: "bg-cyan-500/15",
          line: "#67E8F9",
        };
    }
  })();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setYear(new Date().getFullYear());
    setBinarySeed(Array.from({ length: 8 }).map(() => Math.round(Math.random())));
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const hostname = window.location.hostname;
    if (hostname.endsWith("kkvasan.com")) {
      setBaseDomain("kkvasan.com");
      return;
    }
    if (hostname.endsWith("kkvasan.ca")) {
      setBaseDomain("kkvasan.ca");
    }
  }, []);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      setCursorPos({ x: event.clientX, y: event.clientY });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!emailRef.current) return;
      if (!emailRef.current.contains(event.target as Node)) {
        setShowEmail(false);
      }
    };
    if (showEmail) {
      window.addEventListener("mousedown", onClick);
    }
    return () => window.removeEventListener("mousedown", onClick);
  }, [showEmail]);

  useEffect(() => {
    if (!mounted) return;

    const newParticles: Particle[] = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size:
        themeMode === "fire"
          ? Math.random() * 3 + 2
          : Math.random() * 2 + 1,
      speedX:
        themeMode === "fire"
          ? (Math.random() - 0.5) * 0.2
          : (Math.random() - 0.5) * 0.18,
      speedY:
        themeMode === "fire"
          ? -(Math.random() * 0.35 + 0.15)
          : (Math.random() - 0.5) * 0.12,
      phase: Math.random() * Math.PI * 2,
      amp: Math.random() * 0.6 + 0.2,
    }));

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setParticles(newParticles);
    let t = 0;
    const interval = setInterval(() => {
      t += 1;
      setParticles((prev) =>
        prev.map((p) => {
          if (themeMode === "fire") {
            const nextY = p.y + p.speedY;
            return {
              ...p,
              x: (p.x + p.speedX + 100) % 100,
              y: nextY < -5 ? 105 : nextY,
            };
          }

          if (themeMode === "water") {
            const wave = Math.sin((t + p.phase * 10) / 18) * p.amp;
            return {
              ...p,
              x: (p.x + p.speedX + 100) % 100,
              y: (p.y + p.speedY + wave + 100) % 100,
            };
          }

          return {
            ...p,
            x: (p.x + p.speedX * 0.6 + 100) % 100,
            y: (p.y + p.speedY * 0.6 + 100) % 100,
          };
        })
      );
    }, 70);

    return () => clearInterval(interval);
  }, [mounted, themeMode]);

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
      <div
        className="cursor-ring"
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
          borderColor: theme.accent,
          boxShadow: `0 0 18px ${theme.glow}`,
        }}
      />
      <div
        className="cursor-dot"
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
          background: theme.accent,
          boxShadow: `0 0 12px ${theme.glow}`,
        }}
      />

      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
          <div className="flex flex-col items-center gap-4">
            <div className="yin-loader" />
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-200">
              Syncing Realms
            </p>
          </div>
        </div>
      )}
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

        <AnimatePresence>
          <motion.div
            key={`theme-${activeHover ?? 0}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className={`absolute inset-0 bg-gradient-to-br ${theme.gradient}`}
            style={{
              boxShadow: `inset 0 0 120px ${theme.glow}`,
            }}
          />
        </AnimatePresence>

        <AnimatePresence>
          {mounted &&
            particles.map((particle) => (
              <motion.div
                key={particle.id}
                className={`absolute rounded-full blur-[1px] ${theme.particle} ${
                  themeMode === "fire" ? "shadow-[0_0_12px_rgba(255,150,60,0.45)]" : ""
                }`}
                style={{
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                  width: `${particle.size}px`,
                  height: `${particle.size}px`,
                }}
                animate={
                  themeMode === "fire"
                    ? {
                        x: [0, -4, 6, -3, 0],
                        opacity: [0.2, 1, 0.6, 0],
                        scale: [1, 1.5, 0.7],
                      }
                    : {
                        x: [0, particle.speedX * 100],
                        y: [0, particle.speedY * 100],
                      }
                }
                transition={
                  themeMode === "fire"
                    ? {
                        duration: 1.8 + (particle.phase % 1),
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeIn",
                      }
                    : {
                        duration: 10,
                        repeat: Infinity,
                        repeatType: "reverse",
                      }
                }
              />
            ))}
        </AnimatePresence>

        {themeMode === "water" && (
          <svg className="absolute inset-0 w-full h-full opacity-30">
            <defs>
              <filter id="waterNoise">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.012 0.02"
                  numOctaves="2"
                  seed="2"
                  result="noise"
                >
                  <animate
                    attributeName="baseFrequency"
                    dur="6s"
                    values="0.01 0.02;0.02 0.04;0.01 0.02"
                    repeatCount="indefinite"
                  />
                </feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
            <motion.path
              d="M -10 40 C 120 10 220 70 340 40 S 560 70 680 40 S 900 10 1040 40"
              stroke={theme.line}
              strokeWidth="2"
              fill="none"
              opacity="0.25"
              strokeDasharray="6 10"
              animate={{ strokeDashoffset: [0, -80] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M -20 90 C 100 60 220 120 360 90 S 580 120 720 90 S 940 60 1080 90"
              stroke={theme.line}
              strokeWidth="1.6"
              fill="none"
              opacity="0.2"
              strokeDasharray="4 12"
              animate={{ strokeDashoffset: [0, -60] }}
              transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            />
            <rect width="100%" height="100%" filter="url(#waterNoise)" opacity="0.12" />
          </svg>
        )}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(10,12,18,0.7),transparent_55%)]" />

        <svg className="absolute inset-0 w-full h-full opacity-20">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.line} stopOpacity="0" />
              <stop offset="50%" stopColor={theme.line} stopOpacity="0.5" />
              <stop offset="100%" stopColor={theme.line} stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 0,50 Q 100,0 200,100 T 400,50 T 600,150 T 800,50 T 1000,100"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
        </svg>
      </div>

      <main className="relative z-10 container mx-auto px-4 py-3 max-w-3xl min-h-screen flex flex-col justify-center py-8">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl px-4 py-4 shadow-[0_0_40px_rgba(15,23,42,0.6)]">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_55%)]" />
        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="text-center mb-3"
        >
          <div className="flex justify-center items-center gap-3 mb-3">
            <Terminal className="text-cyan-400" size={32} />
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              K2 Digital Hub
            </h1>
            <Sparkles className="text-yellow-400" size={24} />
          </div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 mb-3"
          >
            <Cpu size={16} className="text-cyan-400" />
            <span className="text-xs font-mono">Creative + Tech Network</span>
            <Zap size={16} className="text-yellow-400" />
          </motion.div>

          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Websites and UI/UX, film and VFX, graphic design and social media:
            everything I make, and K2 Digital Media, the studio behind it.
            <span className="block mt-2 text-cyan-300 font-mono text-xs">
              {"// Tap any portal to enter"}
            </span>
          </p>
        </motion.header>

        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-3 flex flex-col"
        >
          <motion.div
            variants={itemVariants}
            className="relative overflow-visible rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-orange-500/10 p-4 sm:p-5 mb-3"
          >
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,rgba(0,255,255,0.25),transparent_50%)]" />
            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-5">
              <div className="relative">
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 p-[3px]">
                  <div className="h-full w-full rounded-full bg-gray-950 flex items-center justify-center text-xl font-bold">
                    K2
                  </div>
                </div>
                <div className="absolute -right-2 -bottom-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 p-2 shadow-lg">
                  <Crown size={14} className="text-black" />
                </div>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                  Keerthi
                </p>
                <h2 className="text-xl sm:text-2xl font-bold mt-1.5 mb-1.5 bg-gradient-to-r from-cyan-300 via-purple-300 to-orange-300 bg-clip-text text-transparent">
                  Developer • Designer • Filmmaker
                </h2>
                <p className="text-gray-300 max-w-xl text-xs sm:text-sm">
                  Web developer, UI/UX and graphic designer, and filmmaker. For new
                  projects, hire me through K2 Digital Media.
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-3 flex flex-wrap justify-center sm:justify-start gap-2 overflow-visible">
              <Link
                href="https://www.k2digitalmedia.ca/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-1 text-[11px] sm:text-xs font-semibold text-black transition hover:shadow-[0_0_25px_rgba(251,146,60,0.45)]"
              >
                <Palette size={16} />
                Hire via K2
              </Link>
              {socials.map((social) =>
                social.id === "mail" ? (
                  <div key={social.id} className="relative" ref={emailRef}>
                    <button
                      type="button"
                      onClick={() => setShowEmail((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[11px] sm:text-xs text-cyan-100 transition hover:bg-cyan-500/20 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)]"
                      aria-expanded={showEmail}
                      aria-controls="email-dropdown"
                    >
                      {social.icon}
                      {social.title}
                    </button>
                    {showEmail && (
                      <div
                        id="email-dropdown"
                        className="fixed inset-x-4 bottom-6 rounded-lg border border-cyan-500/30 bg-black/95 px-4 py-3 text-[11px] text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,0.25)] z-50 max-h-[40vh] overflow-auto sm:absolute sm:left-0 sm:bottom-auto sm:inset-x-auto sm:mt-2 sm:translate-x-0 sm:px-3 sm:py-2 sm:text-xs sm:max-h-none sm:overflow-visible"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate">{social.url}</span>
                          <button
                            type="button"
                            onClick={() => navigator.clipboard?.writeText(social.url)}
                            className="text-[10px] uppercase tracking-[0.2em] text-cyan-300 hover:text-cyan-200"
                          >
                            Copy
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[11px] sm:text-xs text-cyan-100 transition hover:bg-cyan-500/20 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)]"
                  >
                    {social.icon}
                    {social.title}
                  </Link>
                )
              )}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-2">
            <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs">
              <Sparkles size={16} />
              Link Tree
            </div>
          </motion.div>

          <motion.div variants={containerVariants} className="flex flex-col gap-3">
            {links.map((link) => (
              <motion.div
                key={link.id}
                variants={itemVariants}
                whileHover={{
                  y: -2,
                  scale: 1.01,
                  transition: { type: "spring", stiffness: 300 },
                }}
                onMouseEnter={() => setActiveHover(link.id)}
                onMouseLeave={() => setActiveHover(null)}
                className={`relative overflow-hidden rounded-2xl border border-gray-800 ${link.bgColor} backdrop-blur-sm p-3 sm:p-4 transition-all duration-300 hover:ring-1 hover:ring-white/10 ${link.glowClass}`}
              >
                <div
                  className={`absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 ${link.color
                    .replace("from-", "border-")
                    .replace(" to-", "")} rounded-tl-2xl`}
                />
                <div
                  className={`absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 ${link.color
                    .replace("from-", "border-")
                    .replace(" to-", "")} rounded-br-2xl`}
                />

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="flex items-start gap-4">
                    <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br ${link.color}`}>
                      {link.icon}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold mb-1">{link.title}</h3>
                      <p className="text-gray-300 text-xs sm:text-sm">{link.description}</p>
                    </div>
                  </div>

                  <motion.div whileHover={{ x: 5 }} className="inline-flex items-center gap-2 font-medium">
                    <Link
                      href={getLinkUrl(link)}
                      {...(getLinkUrl(link).startsWith("/")
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                      className={`text-transparent bg-gradient-to-r ${link.color} bg-clip-text flex items-center gap-2 text-sm`}
                    >
                      Enter Portal
                      <ExternalLink size={18} />
                    </Link>
                  </motion.div>
                </div>

                <div className="absolute bottom-2 right-2 opacity-20 font-mono text-xs">
                  {mounted &&
                    binarySeed.map((bit, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0.3 }}
                      animate={{ opacity: Math.random() > 0.5 ? 1 : 0.3 }}
                      transition={{ duration: 0.5, delay: i * 0.1, repeat: Infinity }}
                      className="mr-1"
                    >
                      {bit}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        </section>
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center border-t border-gray-800 pt-3 mt-3"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <Globe className="text-cyan-400" size={18} />
              <span className="text-gray-400 font-mono text-xs">kkvasan.com • kkvasan.ca</span>
            </div>

            <div className="flex items-center gap-4">
              <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="cursor-pointer">
                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center">
                  <span className="text-[10px] font-bold">K2</span>
                </div>
              </motion.div>

              <p className="text-gray-500 text-xs">
                © {year ?? "----"} K2 Digital Media. All digital realms connected.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 1.5, duration: 1.5, ease: "easeInOut" }}
            className="h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-orange-500 rounded-full mt-4"
          />
        </motion.footer>
      </main>
    </div>
  );
}
