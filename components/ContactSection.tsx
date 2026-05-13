"use client";

import { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import { MapPin, Phone, Clock, ExternalLink, MessageCircle } from "lucide-react";

/* ─── Business data ─────────────────────────────────────────────────────────── */

const ADDRESS = {
  street: "Koopvaardijweg 9",
  postal: "6541 BR Nijmegen",
  mapsQuery: "Koopvaardijweg+9,+6541+BR+Nijmegen",
};

const PHONE = "024-000 0000";
const PHONE_HREF = "tel:+31024000000";
const WHATSAPP_HREF = "https://wa.me/31024000000";

const hours = [
  { day: "Maandag",  range: "08:00 – 20:00", open: true },
  { day: "Dinsdag",  range: "08:00 – 20:00", open: true },
  { day: "Woensdag", range: "08:00 – 20:00", open: true },
  { day: "Donderdag",range: "08:00 – 20:00", open: true },
  { day: "Vrijdag",  range: "08:00 – 20:00", open: true },
  { day: "Zaterdag", range: "09:00 – 17:00", open: true },
  { day: "Zondag",   range: "10:00 – 16:00", open: true },
];

/* ─── Animation variants ────────────────────────────────────────────────────── */

const panelVariants: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const mapVariants: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.1 },
  },
};

/* ─── Map Embed ─────────────────────────────────────────────────────────────── */

function MapEmbed() {
  const src = `https://maps.google.com/maps?q=${ADDRESS.mapsQuery}&output=embed&z=16&hl=nl`;

  return (
    <div className="relative w-full h-full min-h-[360px]">
      {/* Dark overlay filter wrapper */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ borderRadius: "2px" }}
      >
        <iframe
          src={src}
          title="Bandenservice Gelderland locatie"
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
          style={{
            filter:
              "grayscale(90%) contrast(1.15) brightness(0.55) sepia(12%)",
            minHeight: "360px",
          }}
          allowFullScreen
        />
        {/* Orange pin overlay — sits above the map */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative flex flex-col items-center">
            <div
              className="w-10 h-10 flex items-center justify-center shadow-[0_4px_20px_rgba(255,98,0,0.6)]"
              style={{ background: "#FF6200", borderRadius: "50% 50% 50% 0", transform: "rotate(-45deg)" }}
            >
              <MapPin size={18} style={{ color: "#131210", transform: "rotate(45deg)" }} />
            </div>
            <div
              className="mt-1 px-3 py-1.5 text-[11px] font-body font-bold uppercase tracking-widest text-paper whitespace-nowrap"
              style={{ background: "rgba(19,18,16,0.92)", border: "1px solid #383532", borderRadius: "2px" }}
            >
              Koopvaardijweg 9
            </div>
          </div>
        </div>

        {/* Border overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ border: "1px solid #383532", borderRadius: "2px" }}
        />
      </div>

      {/* "Open in Maps" button */}
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${ADDRESS.mapsQuery}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 right-4 z-10 flex items-center gap-2 px-3 py-2 text-[10px] font-body font-bold uppercase tracking-widest hover:brightness-110 transition-all"
        style={{ background: "#FF6200", color: "#131210", borderRadius: "2px" }}
      >
        <ExternalLink size={11} />
        Open in Maps
      </a>
    </div>
  );
}

/* ─── Hours Table ───────────────────────────────────────────────────────────── */

function HoursTable() {
  /* -1 on both server and first client render → no mismatch.
     After mount, useEffect sets the real day index.           */
  const [today, setToday] = useState(-1);

  useEffect(() => {
    const d = new Date().getDay();
    setToday(d === 0 ? 6 : d - 1); /* remap Sun=0 → 6, Mon=1 → 0, … */
  }, []);

  return (
    <div className="flex flex-col" style={{ border: "1px solid #2A2724", borderRadius: "2px" }}>
      {hours.map((h, i) => {
        const isToday = i === today;
        return (
          <div
            key={h.day}
            className="flex items-center justify-between px-4 py-2.5"
            style={{
              background: isToday ? "rgba(255,98,0,0.08)" : "transparent",
              borderBottom: i < hours.length - 1 ? "1px solid #1E1C19" : "none",
              borderLeft: isToday ? "2px solid #FF6200" : "2px solid transparent",
            }}
          >
            <span
              className="text-xs font-body font-semibold uppercase tracking-wider"
              style={{ color: isToday ? "#F2EDE0" : "#9A948A" }}
            >
              {h.day}
            </span>
            <div className="flex items-center gap-2">
              <span
                className="text-xs font-body font-semibold"
                style={{ color: isToday ? "#FF6200" : "#C0BAB0" }}
              >
                {h.range}
              </span>
              {isToday && (
                <span
                  className="text-[9px] font-body font-bold uppercase tracking-widest px-1.5 py-0.5"
                  style={{ background: "#FF6200", color: "#131210", borderRadius: "2px" }}
                >
                  Nu open
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Info Panel (left side) ────────────────────────────────────────────────── */

function InfoPanel() {
  return (
    <div className="flex flex-col gap-6 h-full">

      {/* Address block */}
      <div
        className="flex gap-4 p-5"
        style={{ background: "#1A1816", border: "1px solid #2A2724", borderRadius: "2px" }}
      >
        <MapPin
          size={22}
          strokeWidth={1.5}
          style={{ color: "#FF6200" }}
          className="shrink-0 mt-0.5"
        />
        <div className="flex flex-col gap-0.5">
          <span className="font-display font-bold text-sm uppercase tracking-widest text-paper">
            Adres
          </span>
          <span className="font-body text-sm text-steel">{ADDRESS.street}</span>
          <span className="font-body text-sm text-steel">{ADDRESS.postal}</span>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${ADDRESS.mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-body font-bold uppercase tracking-widest text-orange hover:text-orange-hot transition-colors"
          >
            <ExternalLink size={10} />
            Route plannen
          </a>
        </div>
      </div>

      {/* Phone block */}
      <div
        className="flex gap-4 p-5"
        style={{ background: "#1A1816", border: "1px solid #2A2724", borderRadius: "2px" }}
      >
        <Phone
          size={22}
          strokeWidth={1.5}
          style={{ color: "#FF6200" }}
          className="shrink-0 mt-0.5"
        />
        <div className="flex flex-col gap-0.5">
          <span className="font-display font-bold text-sm uppercase tracking-widest text-paper">
            Bel direct
          </span>
          <a
            href={PHONE_HREF}
            className="font-display font-bold text-2xl text-orange hover:text-orange-hot transition-colors leading-none"
          >
            {PHONE}
          </a>
          <span className="text-[11px] text-steel font-body uppercase tracking-widest mt-1">
            Bereikbaar tijdens openingstijden
          </span>
        </div>
      </div>

      {/* WhatsApp CTA */}
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-3 py-3.5 text-[11px] font-body font-bold uppercase tracking-widest transition-all hover:brightness-110"
        style={{
          background: "#1A2B1E",
          border: "1px solid rgba(34,197,94,0.25)",
          color: "#4ADE80",
          borderRadius: "2px",
        }}
      >
        <MessageCircle size={15} strokeWidth={2} />
        App ons via WhatsApp
      </a>

      {/* Opening hours */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2.5">
          <Clock size={14} style={{ color: "#FF6200" }} />
          <span className="font-display font-bold text-xs uppercase tracking-[0.2em] text-paper">
            Openingstijden
          </span>
        </div>
        <HoursTable />
      </div>
    </div>
  );
}

/* ─── Section header ────────────────────────────────────────────────────────── */

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ─── Main export ───────────────────────────────────────────────────────────── */

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-charcoal asphalt-texture">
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
            <span className="inline-block w-8 h-[2px] bg-orange" />
            Vind ons
          </span>
          <h2
            className="font-display font-bold uppercase text-paper leading-none"
            style={{ fontSize: "clamp(36px, 6vw, 80px)" }}
          >
            Contact &
            <br />
            <span style={{ color: "#FF6200" }}>Openingstijden</span>
          </h2>
          <p className="text-steel font-body max-w-md leading-relaxed text-sm">
            Geen afspraak nodig. Rij gewoon binnen op{" "}
            <span className="text-paper font-semibold">Koopvaardijweg 9</span> in
            Nijmegen — wij helpen u direct.
          </p>
        </motion.div>

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

          {/* Left: info */}
          <motion.div
            variants={panelVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <InfoPanel />
          </motion.div>

          {/* Right: map */}
          <motion.div
            variants={mapVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="h-full min-h-[520px]"
          >
            <MapEmbed />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
