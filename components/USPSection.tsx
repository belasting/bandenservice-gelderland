"use client";

import { motion, type Variants } from "framer-motion";
import {
  Zap,
  Moon,
  Sun,
  ShieldCheck,
  MessageCircle,
  Crosshair,
  type LucideIcon,
} from "lucide-react";

/* ─── USP Data ──────────────────────────────────────────────────────────────── */

interface USP {
  number: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  body: string;
  featured?: boolean;
}

const usps: USP[] = [
  {
    number: "01",
    icon: Zap,
    title: "Geen Afspraak",
    subtitle: "Gewoon binnenlopen",
    body: "Geen telefoonwachtrij, geen online formulier. Rij gewoon de straat op en wij helpen u direct.",
    featured: true,
  },
  {
    number: "02",
    icon: Moon,
    title: "'s Avonds Open",
    subtitle: "Maandag t/m vrijdag tot 20:00",
    body: "Eindelijk een garage die met uw agenda meedenkt. Kom na uw werk — wij zijn er.",
    featured: true,
  },
  {
    number: "03",
    icon: Sun,
    title: "Zondag Open",
    subtitle: "7 dagen per week",
    body: "Als enige erkende bandenservice in Nijmegen ook op zondag beschikbaar. Uw noodgeval is ons normale geval.",
    featured: true,
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "RDW Erkend",
    subtitle: "Officieel gecertificeerd",
    body: "Volledig erkend voor APK-keuringen. U ontvangt altijd een officieel digitaal keuringsrapport.",
  },
  {
    number: "05",
    icon: MessageCircle,
    title: "Eerlijk Advies",
    subtitle: "Transparant & vrouwvriendelijk",
    body: "Wij leggen alles rustig uit in gewone taal. Geen oplichterij, geen dure onnodige reparaties.",
  },
  {
    number: "06",
    icon: Crosshair,
    title: "3D Precisie",
    subtitle: "Laser-nauwkeurig uitlijnen",
    body: "Professionele 3D-uitlijning met digitale voor/na-rapporten. Precies op fabrieksspecificatie.",
  },
];

/* ─── Animation variants ────────────────────────────────────────────────────── */

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ─── USP Card ──────────────────────────────────────────────────────────────── */

function USPCard({ usp, index }: { usp: USP; index: number }) {
  const Icon = usp.icon;

  return (
    <motion.div
      variants={cardVariants}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-48px" }}
      className="relative overflow-hidden group flex flex-col gap-5 p-6"
      style={{
        background: "#181614",
        border: usp.featured ? "1px solid rgba(255,98,0,0.20)" : "1px solid #2A2724",
        borderRadius: "2px",
      }}
    >
      {/* Large ghost number — industrial depth */}
      <span
        className="pointer-events-none absolute right-4 bottom-2 font-display font-bold leading-none select-none"
        style={{
          fontSize: "96px",
          color: usp.featured ? "rgba(255,98,0,0.07)" : "rgba(242,237,224,0.04)",
          lineHeight: 1,
        }}
        aria-hidden
      >
        {usp.number}
      </span>

      {/* Top orange bar — featured only */}
      {usp.featured && (
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: "#FF6200" }}
        />
      )}

      {/* Header row: number label + icon */}
      <div className="flex items-start justify-between">
        <span
          className="font-display font-bold text-xs tracking-[0.2em] uppercase"
          style={{ color: usp.featured ? "#FF6200" : "#383532" }}
        >
          {usp.number}
        </span>
        <Icon
          size={22}
          strokeWidth={1.5}
          style={{ color: usp.featured ? "#FF6200" : "#4A4744" }}
        />
      </div>

      {/* Text */}
      <div className="flex flex-col gap-1.5 relative z-10">
        <h3
          className="font-display font-bold uppercase tracking-wide text-paper leading-tight"
          style={{ fontSize: "clamp(20px, 2.5vw, 26px)" }}
        >
          {usp.title}
        </h3>
        <p
          className="font-display text-xs uppercase tracking-widest"
          style={{ color: "#FF6200" }}
        >
          {usp.subtitle}
        </p>
        <p className="text-sm font-body leading-relaxed mt-1" style={{ color: "#9A948A" }}>
          {usp.body}
        </p>
      </div>
    </motion.div>
  );
}

/* ─── Section ───────────────────────────────────────────────────────────────── */

export default function USPSection() {
  return (
    <section id="over" className="py-24 bg-asphalt asphalt-texture">
      <div className="max-w-[1340px] mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-3 mb-14"
        >
          <span className="flex items-center gap-3 text-[10px] font-body font-bold uppercase tracking-[0.22em] text-orange">
            <span className="inline-block w-8 h-[2px] bg-orange" />
            Waarom Bandenservice Gelderland
          </span>
          <h2
            className="font-display font-bold uppercase text-paper leading-none"
            style={{ fontSize: "clamp(36px, 6vw, 80px)" }}
          >
            Zes redenen
            <br />
            <span style={{ color: "#FF6200" }}>om te kiezen</span>
          </h2>
        </motion.div>

        {/* Grid — 3 col desktop, 1 col mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {usps.map((usp, i) => (
            <USPCard key={usp.number} usp={usp} index={i} />
          ))}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 p-6"
          style={{
            background: "#1A1816",
            border: "1px solid #2A2724",
            borderLeft: "3px solid #FF6200",
            borderRadius: "2px",
          }}
        >
          <div className="flex flex-col gap-0.5">
            <p className="font-display font-bold uppercase text-paper tracking-wide" style={{ fontSize: "clamp(16px, 2vw, 20px)" }}>
              Overtuigd? Kom gerust langs.
            </p>
            <p className="text-xs font-body text-steel uppercase tracking-widest">
              Koopvaardijweg 9, 6541 BR Nijmegen &mdash; elke dag open
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 text-[11px] font-body font-bold uppercase tracking-widest text-asphalt hover:brightness-110 transition-all"
            style={{ background: "#FF6200", borderRadius: "2px" }}
          >
            Route & openingstijden
          </a>
        </motion.div>
      </div>
    </section>
  );
}
