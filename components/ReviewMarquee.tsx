"use client";

import { Star, Quote } from "lucide-react";
import { motion, type Variants } from "framer-motion";

/* ─── Review Data ───────────────────────────────────────────────────────────── */

interface Review {
  name: string;
  rating: number;
  text: string;
  tag?: string;
  featured?: boolean;
}

const reviews: Review[] = [
  {
    name: "Hamza & Joey",
    rating: 5,
    text: "Kwamen binnen zonder afspraak. Binnen 25 minuten stonden we buiten met 4 nieuwe banden. Eerlijk advies, geen gezeur. Zo hoort het.",
    tag: "Banden wissel",
    featured: true,
  },
  {
    name: "Jesper van T.",
    rating: 5,
    text: "3D uitlijning gedaan. De monteur legde alles helder uit met de voor/na cijfers. Voelt meteen stabiel. Zeker aanbevelen.",
    tag: "3D Uitlijning",
  },
  {
    name: "Victor D.",
    rating: 5,
    text: "Ik kom uit Amsterdam — bijna 100km rijden voor dit. Was het waard. Nergens zo snel en zo eerlijk geholpen. Dit wordt mijn vaste adres.",
    tag: "Trouwe klant",
    featured: true,
  },
  {
    name: "Fatima K.",
    rating: 5,
    text: "Als vrouw voel ik me hier altijd serieus genomen. Ze leggen alles rustig uit, proberen niets extra's te verkopen. Vertrouw ik blindelings.",
    tag: "Vrouwvriendelijk",
  },
  {
    name: "Ruben M.",
    rating: 5,
    text: "APK gedaan op vrijdagavond om 18:30. Iedereen was dicht, deze mensen waren er nog. Direct gekeurd en geslaagd. Topservice.",
    tag: "APK Keuring",
  },
  {
    name: "Sanne de G.",
    rating: 5,
    text: "Winterbanden gewisseld op zaterdag. Geen wachttijd, vriendelijk personeel en een scherpe prijs. Echte aanrader voor Nijmegen.",
    tag: "Seizoenswisseling",
  },
  {
    name: "Mehmet Y.",
    rating: 5,
    text: "Lekke band op zondag. Belde op, zeiden 'kom maar'. Kwamen, reden weg. Dat noem ik service. Andere garages kunnen hier wat van leren.",
    tag: "Noodgeval",
    featured: true,
  },
  {
    name: "Lisa & Mark",
    rating: 5,
    text: "Op doorreis een bandenprobleem gehad. Super vriendelijk ontvangen, snel opgelost, eerlijke prijs. Zeker terugkomen.",
    tag: "Spoedservice",
  },
];

const rowOne = [...reviews.slice(0, 5), ...reviews.slice(0, 5)];
const rowTwo = [...reviews.slice(3), ...reviews.slice(3)];

/* ─── Star Rating ───────────────────────────────────────────────────────────── */

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={11}
          style={i < rating ? { color: "#F0B000", fill: "#F0B000" } : { color: "#383532" }}
        />
      ))}
    </div>
  );
}

/* ─── Review Card ───────────────────────────────────────────────────────────── */

function ReviewCard({ review }: { review: Review }) {
  return (
    <div
      className={`
        relative shrink-0 w-[300px] sm:w-[330px] flex flex-col gap-3 p-5 select-none cursor-default
        transition-colors duration-300
      `}
      style={{
        background: "#201E1B",
        border: review.featured
          ? "1px solid rgba(255,98,0,0.25)"
          : "1px solid #383532",
        borderRadius: "2px",
        boxShadow: review.featured ? "0 0 20px rgba(255,98,0,0.05)" : "none",
      }}
    >
      {/* Featured orange stripe */}
      {review.featured && (
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-orange" />
      )}

      <Quote
        size={16}
        className="absolute top-4 right-4"
        style={{ color: "#2A2724" }}
        aria-hidden
      />

      {/* Avatar + name + stars */}
      <div className="flex items-start gap-3">
        <div
          className="w-9 h-9 shrink-0 flex items-center justify-center font-display font-bold text-sm"
          style={{
            background: review.featured ? "#FF6200" : "#2A2724",
            color: review.featured ? "#131210" : "#9A948A",
            borderRadius: "2px",
          }}
        >
          {review.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-body font-semibold text-paper leading-tight">
            {review.name}
          </p>
          <StarRating rating={review.rating} />
        </div>
      </div>

      {/* Review body */}
      <p className="text-sm text-steel leading-relaxed line-clamp-3 font-body">
        {review.text}
      </p>

      {/* Tag */}
      {review.tag && (
        <span
          className="self-start text-[9px] font-body font-bold uppercase tracking-[0.18em] px-2.5 py-1"
          style={{
            background: "#2A2724",
            border: "1px solid #383532",
            color: "#9A948A",
          }}
        >
          {review.tag}
        </span>
      )}
    </div>
  );
}

/* ─── Marquee Row ───────────────────────────────────────────────────────────── */

function MarqueeRow({
  items,
  direction,
}: {
  items: Review[];
  direction: "left" | "right";
}) {
  return (
    <div className="overflow-hidden relative">
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 z-10"
        style={{ background: "linear-gradient(to right, #131210, transparent)" }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 z-10"
        style={{ background: "linear-gradient(to left, #131210, transparent)" }}
      />
      <div
        className={`flex gap-3 w-max ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {items.map((review, i) => (
          <ReviewCard key={i} review={review} />
        ))}
      </div>
    </div>
  );
}

/* ─── Section Header ────────────────────────────────────────────────────────── */

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ─── Main Export ───────────────────────────────────────────────────────────── */

export default function ReviewMarquee() {
  return (
    <section className="py-24 overflow-hidden bg-asphalt relative">
      {/* Thin orange top accent */}
      <div className="orange-divider mb-0" />
      <div className="steel-divider mb-12" />

      <div className="max-w-[1340px] mx-auto px-6 mb-12">
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-3"
        >
          <span className="flex items-center gap-3 text-[10px] font-body font-bold uppercase tracking-[0.22em] text-orange">
            <span className="w-8 h-[2px] bg-orange" />
            Klantbeoordelingen
          </span>
          <h2 className="font-display font-bold uppercase text-paper leading-none"
            style={{ fontSize: "clamp(36px, 6vw, 80px)" }}>
            Wat klanten
            <br />
            <span style={{ color: "#FF6200" }}>zeggen</span>
          </h2>
          <p className="text-steel font-body max-w-md leading-relaxed text-sm">
            142 beoordelingen. Gemiddeld{" "}
            <span className="text-paper font-semibold">4.9 sterren.</span>{" "}
            Geen PR — gewoon echte ervaringen van Nijmegenaren.
          </p>
        </motion.div>
      </div>

      <div className="flex flex-col gap-3">
        <MarqueeRow items={rowOne} direction="left" />
        <MarqueeRow items={rowTwo} direction="right" />
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex justify-center mt-10 px-6"
      >
        <a
          href="https://www.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-5 py-3 text-[10px] font-body font-bold uppercase tracking-[0.18em] text-steel hover:text-orange hover:border-orange transition-colors duration-200"
          style={{ border: "1px solid #383532", borderRadius: "2px" }}
        >
          <Star size={12} style={{ color: "#F0B000", fill: "#F0B000" }} />
          Lees alle 142 Google reviews
        </a>
      </motion.div>

      <div className="steel-divider mt-12" />
    </section>
  );
}
