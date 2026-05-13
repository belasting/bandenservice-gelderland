"use client";

import { motion, type Variants } from "framer-motion";
import { CheckCircle, Zap, AlignCenter, Car, Wrench } from "lucide-react";

/* ─── Pricing Data ──────────────────────────────────────────────────────────── */

interface PriceItem {
  service: string;
  price: string;
  unit?: string;
  includes: string[];
  icon: React.ElementType;
  featured?: boolean;
}

const services: PriceItem[] = [
  {
    service: "Band Wisselen",
    price: "€ 25",
    unit: "per band",
    includes: [
      "Inclusief balanceren",
      "Ventielcheck",
      "Bandspanning instellen",
      "Velgconditie check",
    ],
    icon: Car,
    featured: false,
  },
  {
    service: "3D Uitlijnen",
    price: "€ 39.99",
    unit: "per voertuig",
    includes: [
      "Volledig 3D laser meting",
      "Voor- en achteras",
      "Digitaal rapport",
      "Fabriekswaarden instellen",
    ],
    icon: AlignCenter,
    featured: true,
  },
  {
    service: "APK Keuring",
    price: "Bel voor prijs",
    unit: "",
    includes: [
      "RDW erkende keuring",
      "Digitale uitslag",
      "Geen afspraak nodig",
      "Direct rijden indien geslaagd",
    ],
    icon: CheckCircle,
    featured: false,
  },
  {
    service: "Seizoenswisseling",
    price: "€ 35",
    unit: "per voertuig",
    includes: [
      "Zomer ↔ winter",
      "Inclusief balanceren",
      "Opslag mogelijk",
      "Profieldiepte check",
    ],
    icon: Wrench,
    featured: false,
  },
];

/* ─── Scan Line — 3D Alignment visual ──────────────────────────────────────── */

function ScanLine() {
  return <div className="scan-line" aria-hidden />;
}

/* ─── Price Card ────────────────────────────────────────────────────────────── */

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.1,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

function PriceCard({ item, index }: { item: PriceItem; index: number }) {
  const Icon = item.icon;

  return (
    <motion.div
      variants={cardVariants}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="relative flex flex-col overflow-hidden"
      style={{
        background: item.featured ? "#1C1A17" : "#181614",
        border: item.featured ? "1px solid rgba(255,98,0,0.35)" : "1px solid #383532",
        borderRadius: "2px",
      }}
    >
      {/* Scan line — only on featured card (3D Uitlijnen) */}
      {item.featured && <ScanLine />}

      {/* Featured orange top bar */}
      {item.featured && <div className="h-[3px] bg-orange absolute top-0 left-0 right-0" />}

      {/* Card header */}
      <div
        className="px-6 pt-7 pb-5 flex items-start justify-between gap-4"
        style={{
          borderBottom: "1px solid #2A2724",
        }}
      >
        <div className="flex flex-col gap-2">
          {item.featured && (
            <span
              className="self-start text-[9px] font-body font-bold uppercase tracking-[0.2em] px-2 py-0.5"
              style={{
                background: "rgba(255,98,0,0.12)",
                border: "1px solid rgba(255,98,0,0.25)",
                color: "#FF6200",
              }}
            >
              Meest gekozen
            </span>
          )}
          <h3
            className="font-display font-bold uppercase tracking-wide text-paper"
            style={{ fontSize: "clamp(18px, 2.5vw, 24px)" }}
          >
            {item.service}
          </h3>
        </div>
        <Icon
          size={28}
          strokeWidth={1.5}
          style={{ color: item.featured ? "#FF6200" : "#383532" }}
          className="shrink-0 mt-1"
        />
      </div>

      {/* Price display — dashboard readout style */}
      <div className="px-6 py-5 flex flex-col gap-0.5">
        <div
          className="font-display font-bold leading-none"
          style={{
            fontSize: "clamp(36px, 5vw, 56px)",
            color: item.featured ? "#FF6200" : "#F2EDE0",
          }}
        >
          {item.price}
        </div>
        {item.unit && (
          <div className="text-[11px] text-steel uppercase tracking-widest font-body">
            {item.unit}
          </div>
        )}
      </div>

      {/* Includes list */}
      <ul className="px-6 pb-6 flex flex-col gap-2.5 flex-1">
        {item.includes.map((inc) => (
          <li key={inc} className="flex items-start gap-2.5">
            <Zap
              size={11}
              className="shrink-0 mt-0.5"
              style={{ color: "#FF6200", fill: "#FF6200" }}
            />
            <span className="text-[13px] text-steel font-body leading-snug">
              {inc}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="px-6 pb-6">
        <a
          href="tel:+31024000000"
          className="flex items-center justify-center py-3 text-[11px] font-body font-bold uppercase tracking-[0.18em] transition-all duration-150"
          style={
            item.featured
              ? {
                  background: "#FF6200",
                  color: "#131210",
                  borderRadius: "2px",
                }
              : {
                  border: "1px solid #383532",
                  color: "#9A948A",
                  borderRadius: "2px",
                }
          }
        >
          {item.featured ? "Plan dit direct" : "Meer info"}
        </a>
      </div>
    </motion.div>
  );
}

/* ─── Section ───────────────────────────────────────────────────────────────── */

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function PriceGrid() {
  return (
    <section id="prijzen" className="py-24 bg-charcoal asphalt-texture">
      <div className="max-w-[1340px] mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-3 mb-12"
        >
          <span className="flex items-center gap-3 text-[10px] font-body font-bold uppercase tracking-[0.22em] text-orange">
            <span className="w-8 h-[2px] bg-orange" />
            Diensten & Tarieven
          </span>
          <h2
            className="font-display font-bold uppercase text-paper leading-none"
            style={{ fontSize: "clamp(36px, 6vw, 80px)" }}
          >
            Eerlijke
            <br />
            <span style={{ color: "#FF6200" }}>Vaste Prijzen</span>
          </h2>
          <p className="text-steel font-body max-w-md leading-relaxed text-sm">
            Geen verrassingen. Geen verborgen kosten. Wat u ziet is wat u
            betaalt — klaar terwijl u wacht.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((item, i) => (
            <PriceCard key={item.service} item={item} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-[11px] text-steel font-body uppercase tracking-widest mt-8"
        >
          Alle prijzen zijn incl. BTW &mdash; bel voor maatwerk offertes op{" "}
          <a
            href="tel:+31024000000"
            className="text-orange hover:text-orange-hot transition-colors"
          >
            024-000 0000
          </a>
        </motion.p>
      </div>
    </section>
  );
}
