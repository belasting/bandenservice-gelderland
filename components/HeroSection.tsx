"use client";

import { useRef, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useAnimate,
  useInView,
  type Variants,
  type MotionValue,
} from "framer-motion";
import { Phone, ArrowRight, Star, ShieldCheck } from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════════
   TIRE SVG — Industrial 3D alloy wheel
   Heavy rubber, chunky tread, warm-toned rim, orange hub accent
   ═══════════════════════════════════════════════════════════════════════════════ */

function TireSVG({ className }: { className?: string }) {
  const CX = 140;
  const CY = 140;
  const OUTER_R = 134;
  const TREAD_OUTER = 128;
  const TREAD_INNER = 106;
  const SIDEWALL_R = 98;
  const RIM_OUTER = 90;
  const RIM_INNER = 68;
  const HUB_R = 24;
  const SPOKES = 5;
  const TREAD_COUNT = 22;

  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="g-tire" cx="38%" cy="28%" r="65%">
          <stop offset="0%"   stopColor="#2E2A22" />
          <stop offset="50%"  stopColor="#18160F" />
          <stop offset="100%" stopColor="#0A0906" />
        </radialGradient>

        <radialGradient id="g-rim" cx="42%" cy="32%" r="60%">
          <stop offset="0%"   stopColor="#3E3A30" />
          <stop offset="50%"  stopColor="#26241C" />
          <stop offset="100%" stopColor="#151310" />
        </radialGradient>

        <radialGradient id="g-hub" cx="40%" cy="35%" r="55%">
          <stop offset="0%"   stopColor="#FF8040" />
          <stop offset="60%"  stopColor="#FF6200" />
          <stop offset="100%" stopColor="#CC3800" />
        </radialGradient>

        <filter id="f-shadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000000" floodOpacity="0.75" />
        </filter>

        <filter id="f-rim-glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* ── Ground shadow ── */}
      <ellipse
        cx={CX} cy={268} rx={90} ry={9}
        fill="black" opacity="0.5"
        style={{ filter: "blur(10px)" }}
      />

      {/* ── Outer rubber ── */}
      <circle cx={CX} cy={CY} r={OUTER_R} fill="url(#g-tire)" filter="url(#f-shadow)" />

      {/* Outer edge ring — subtle highlight */}
      <circle cx={CX} cy={CY} r={OUTER_R}
        stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" fill="none" />

      {/* ── Tread blocks ── */}
      {Array.from({ length: TREAD_COUNT }).map((_, i) => {
        const angle = ((i * 360) / TREAD_COUNT) * (Math.PI / 180);
        const midR  = (TREAD_OUTER + TREAD_INNER) / 2;
        const bx    = CX + midR * Math.cos(angle);
        const by    = CY + midR * Math.sin(angle);
        const bH    = TREAD_OUTER - TREAD_INNER;
        const bW    = 14;
        const rotateDeg = (i * 360) / TREAD_COUNT + 90;
        return (
          <g key={i}>
            {/* Main block */}
            <rect
              x={bx - bW / 2} y={by - bH / 2}
              width={bW} height={bH} rx="2"
              fill="#1A1710" stroke="#222018" strokeWidth="0.75"
              transform={`rotate(${rotateDeg}, ${bx}, ${by})`}
            />
            {/* Groove sipe details */}
            <rect
              x={bx - bW / 2 + 2} y={by - bH / 2 + 2}
              width={bW / 2 - 3} height={bH - 4} rx="1"
              fill="#111009"
              transform={`rotate(${rotateDeg}, ${bx}, ${by})`}
            />
            <rect
              x={bx + 2} y={by - bH / 2 + 2}
              width={bW / 2 - 3} height={bH - 4} rx="1"
              fill="#111009"
              transform={`rotate(${rotateDeg}, ${bx}, ${by})`}
            />
          </g>
        );
      })}

      {/* ── Circumferential groove rings ── */}
      <circle cx={CX} cy={CY} r={112} stroke="#171510" strokeWidth="6" fill="none" />
      <circle cx={CX} cy={CY} r={106} stroke="#1E1B15" strokeWidth="2.5" fill="none"
              strokeDasharray="9 5" />

      {/* ── Sidewall area ── */}
      <circle cx={CX} cy={CY} r={SIDEWALL_R} fill="#0F0E0C" />

      {/* ── Rim outer ring ── */}
      <circle cx={CX} cy={CY} r={RIM_OUTER}
        fill="url(#g-rim)"
        stroke="rgba(192,186,176,0.18)" strokeWidth="1.5" />

      {/* ── 5 trapezoidal spokes ── */}
      {Array.from({ length: SPOKES }).map((_, i) => {
        const a   = ((i * 72) - 90) * (Math.PI / 180);
        const perp = a + Math.PI / 2;

        const outer = { x: CX + (RIM_OUTER - 5) * Math.cos(a), y: CY + (RIM_OUTER - 5) * Math.sin(a) };
        const inner = { x: CX + HUB_R * Math.cos(a),            y: CY + HUB_R * Math.sin(a) };

        const oW = 9;  /* half-width at rim end */
        const iW = 15; /* half-width at hub end */

        const pts = [
          `${inner.x + iW * Math.cos(perp)},${inner.y + iW * Math.sin(perp)}`,
          `${inner.x - iW * Math.cos(perp)},${inner.y - iW * Math.sin(perp)}`,
          `${outer.x - oW * Math.cos(perp)},${outer.y - oW * Math.sin(perp)}`,
          `${outer.x + oW * Math.cos(perp)},${outer.y + oW * Math.sin(perp)}`,
        ].join(" ");

        /* Highlight line on spoke centre */
        const hx1 = inner.x + 2 * Math.cos(a);
        const hy1 = inner.y + 2 * Math.sin(a);
        const hx2 = outer.x - 2 * Math.cos(a);
        const hy2 = outer.y - 2 * Math.sin(a);

        return (
          <g key={i}>
            <polygon points={pts}
              fill="#2A271E"
              stroke="rgba(192,186,160,0.16)" strokeWidth="0.75" />
            <line x1={hx1} y1={hy1} x2={hx2} y2={hy2}
              stroke="rgba(220,210,190,0.12)" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      })}

      {/* ── Rim inner shadow ring ── */}
      <circle cx={CX} cy={CY} r={RIM_INNER}
        fill="#0D0C0A" stroke="rgba(192,186,160,0.10)" strokeWidth="1" />

      {/* ── Hub — safety orange accent ── */}
      <circle cx={CX} cy={CY} r={HUB_R}
        fill="url(#g-hub)"
        stroke="rgba(255,130,0,0.35)" strokeWidth="1.5" />

      {/* Hub inner bore */}
      <circle cx={CX} cy={CY} r={10} fill="#0A0908" />

      {/* Hub bolts × 5 */}
      {Array.from({ length: 5 }).map((_, i) => {
        const ba = ((i * 72) - 90) * (Math.PI / 180);
        return (
          <circle key={i}
            cx={CX + 17 * Math.cos(ba)} cy={CY + 17 * Math.sin(ba)}
            r={3} fill="#1A1714" stroke="rgba(180,165,140,0.28)" strokeWidth="0.75" />
        );
      })}

      {/* ── Rim edge glow — subtle orange bleed ── */}
      <circle cx={CX} cy={CY} r={RIM_OUTER}
        fill="none" stroke="#FF6200" strokeWidth="4" strokeOpacity="0.04"
        filter="url(#f-rim-glow)" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   TREAD MARK TRAIL — Reveals as the tire rolls, becomes the section divider
   Uses clipPath animation: inset(0 X% 0 0) — reveals from left to right
   ═══════════════════════════════════════════════════════════════════════════════ */

function TreadMarkTrail({ progress }: { progress: MotionValue<number> }) {
  /* progress: 0 → 1 (scroll-linked) */
  const clipRight = useTransform(progress, (v) => `inset(0 ${(1 - v) * 100}% 0 0)`);

  /* The repeating tread pattern: two parallel tracks of chunky blocks */
  const trackStyle = {
    backgroundImage: `repeating-linear-gradient(
      90deg,
      #1C1A16 0px, #1C1A16 20px,
      #111009 20px, #111009 22px,
      transparent 22px, transparent 32px
    )`,
    height: "10px",
  } satisfies React.CSSProperties;

  return (
    <div className="absolute bottom-0 left-0 right-0 h-8 pointer-events-none">
      {/* Ground / asphalt line */}
      <div className="absolute bottom-[30px] left-0 right-0 h-[1px] bg-border" />

      {/* Tread marks — clipped from left */}
      <motion.div
        className="absolute bottom-[22px] left-0 right-0"
        style={{ clipPath: clipRight }}
      >
        <div style={trackStyle} className="mb-1.5" />
        <div style={trackStyle} />
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   SLAM HEADLINE — Each word crashes in from the left with spring overshoot
   useAnimate fires a screen shake after the spring settles
   ═══════════════════════════════════════════════════════════════════════════════ */

const slamVariants: Variants = {
  hidden: {
    x: -160,
    opacity: 0,
    skewX: -4,
  },
  visible: (delay: number = 0) => ({
    x: 0,
    opacity: 1,
    skewX: 0,
    transition: {
      type: "spring",
      stiffness: 520,
      damping: 22,
      mass: 1.4,
      delay,
    },
  }),
};

function SlamHeadline() {
  const [scope, animate] = useAnimate();
  const inView = useInView(scope, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    /* Screen-shake fires after both springs have settled (~850ms) */
    const t = setTimeout(() => {
      animate(
        scope.current,
        { x: [0, -7, 7, -5, 5, -2, 2, 0], y: [0, 1, -1, 1, -1, 0, 0, 0] },
        { duration: 0.48, ease: "easeOut" }
      );
    }, 860);
    return () => clearTimeout(t);
  }, [inView, animate]);

  return (
    <div ref={scope} className="overflow-hidden">
      {/* BANDENSERVICE */}
      <motion.div
        variants={slamVariants}
        custom={0}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="overflow-hidden"
      >
        <h1 className="font-display font-bold uppercase leading-[0.88] tracking-tight text-paper"
          style={{ fontSize: "clamp(54px, 10.5vw, 128px)" }}>
          BANDENSERVICE
        </h1>
      </motion.div>

      {/* GELDERLAND — orange, slight extra delay */}
      <motion.div
        variants={slamVariants}
        custom={0.14}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="overflow-hidden"
      >
        <h1
          className="font-display font-bold uppercase leading-[0.88] tracking-tight orange-glow"
          style={{ fontSize: "clamp(54px, 10.5vw, 128px)", color: "#FF6200" }}
        >
          GELDERLAND
        </h1>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   WORKSHOP STAT CARD — digital dashboard aesthetic
   ═══════════════════════════════════════════════════════════════════════════════ */

function StatCard({
  value,
  label,
  sub,
  delay = 0,
  accent = false,
}: {
  value: React.ReactNode;
  label: string;
  sub?: string;
  delay?: number;
  accent?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="workshop-card p-4 w-[168px]"
    >
      {/* Top orange indicator stripe */}
      <div
        className="h-[3px] w-8 mb-3"
        style={{ background: accent ? "#FF6200" : "#383532" }}
      />
      <div
        className="font-display font-bold leading-none mb-1"
        style={{
          fontSize: "clamp(36px, 5vw, 56px)",
          color: accent ? "#FF6200" : "#F2EDE0",
        }}
      >
        {value}
      </div>
      <div className="font-display text-sm tracking-widest uppercase text-paper leading-none mb-1">
        {label}
      </div>
      {sub && (
        <div className="text-[10px] text-steel uppercase tracking-widest leading-snug mt-1">
          {sub}
        </div>
      )}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   HERO SECTION — Main export
   ═══════════════════════════════════════════════════════════════════════════════ */

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  /* ── Tire physics — heavy, physical inertia */
  const rawX      = useTransform(scrollYProgress, [0, 1], ["-12vw", "92vw"]);
  const rawRotate = useTransform(scrollYProgress, [0, 1], [0, 840]);
  const tireX      = useSpring(rawX,      { stiffness: 55, damping: 18, mass: 1.6 });
  const tireRotate = useSpring(rawRotate, { stiffness: 55, damping: 18, mass: 1.6 });

  /* ── Tread trail reveals slightly behind the tire */
  const treadProgress = useTransform(scrollYProgress, [0.04, 0.92], [0, 1]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen overflow-hidden bg-asphalt asphalt-texture flex flex-col"
    >
      {/* ── Background: Garage spotlight from top-left ── */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        {/* Warm spotlight cone */}
        <div
          className="absolute -top-40 -left-40 w-[900px] h-[900px]"
          style={{
            background:
              "radial-gradient(ellipse at top left, rgba(255,98,0,0.055) 0%, transparent 60%)",
          }}
        />
        {/* Far-right subtle vignette */}
        <div
          className="absolute top-0 right-0 bottom-0 w-1/3"
          style={{
            background:
              "linear-gradient(to left, rgba(0,0,0,0.4) 0%, transparent 100%)",
          }}
        />
        {/* Horizontal scan lines — like a workshop monitor */}
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.5) 0px, rgba(255,255,255,0.5) 1px, transparent 1px, transparent 4px)",
            backgroundSize: "100% 4px",
          }}
        />
      </div>

      {/* ── Main layout ── */}
      <div className="relative z-10 flex flex-col lg:flex-row items-start justify-between max-w-[1340px] mx-auto w-full px-6 pt-36 pb-10 gap-10 flex-1">

        {/* Left: Headline + Sub + CTAs */}
        <div className="flex flex-col gap-7 max-w-3xl">

          {/* Pre-badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2.5 text-[10px] font-body font-semibold uppercase tracking-[0.22em] text-steel">
              <span className="inline-block w-8 h-[2px] bg-orange" />
              Nijmegen &mdash; Gelderland
            </span>
          </motion.div>

          {/* MASSIVE HEADLINE — slams in */}
          <SlamHeadline />

          {/* Subtext — "PITSTOP" reveal: slam up */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 400, damping: 28, delay: 0.35 }}
            className="flex flex-col gap-1"
          >
            <p
              className="font-display font-semibold uppercase tracking-wide text-paper"
              style={{ fontSize: "clamp(20px, 3vw, 30px)" }}
            >
              Klaar terwijl u wacht.
            </p>
            <p
              className="font-display font-semibold uppercase tracking-wide"
              style={{ fontSize: "clamp(20px, 3vw, 30px)", color: "#9A948A" }}
            >
              Geen afspraak nodig.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4 pt-1"
          >
            {/* Primary: Orange, no rounded corners — industrial button */}
            <a
              href="tel:+31024000000"
              className="pulse-ring relative inline-flex items-center gap-3 px-6 py-4 text-sm font-body font-bold uppercase tracking-widest text-asphalt hover:brightness-110 transition-all duration-150"
              style={{ background: "#FF6200", borderRadius: "2px" }}
            >
              <Phone size={16} strokeWidth={2.5} />
              Bel Nu Direct
            </a>

            {/* Secondary: Steel border */}
            <a
              href="#diensten"
              className="inline-flex items-center gap-2.5 px-6 py-4 text-sm font-body font-semibold uppercase tracking-widest text-paper hover:text-orange hover:border-orange transition-all duration-150"
              style={{
                border: "1px solid #383532",
                borderRadius: "2px",
              }}
            >
              Bekijk diensten
              <ArrowRight size={15} strokeWidth={2} />
            </a>
          </motion.div>
        </div>

        {/* Right: Workshop gauge cards — desktop only */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="hidden lg:flex flex-col gap-3 shrink-0 pt-4"
        >
          <StatCard
            value="30"
            label="Minuten"
            sub="Gemiddelde service tijd"
            delay={0.75}
            accent
          />
          <StatCard
            value={
              <span className="flex items-baseline gap-1">
                4.9
                <span style={{ fontSize: "0.4em", color: "#9A948A" }}>/5</span>
              </span>
            }
            label="Reviews"
            sub="142 klantbeoordelingen"
            delay={0.85}
          />
          <div
            className="workshop-card p-4 w-[168px] flex items-center gap-3"
            style={{ border: "1px solid rgba(255,98,0,0.22)" }}
          >
            <ShieldCheck size={28} style={{ color: "#FF6200" }} strokeWidth={1.5} className="shrink-0" />
            <div>
              <div className="font-display font-bold text-sm uppercase text-paper tracking-wide leading-none">
                RDW
              </div>
              <div className="font-display font-bold text-sm uppercase text-paper tracking-wide leading-none">
                Erkend
              </div>
              <div className="text-[10px] text-steel uppercase tracking-widest mt-1">
                Officieel
              </div>
            </div>
          </div>

          {/* Stars row */}
          <div className="flex gap-0.5 pl-1 pt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={14} style={{ color: "#F0B000", fill: "#F0B000" }} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Trust bar (above tire row) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="relative z-10"
      >
        <div className="steel-divider" />
        <div
          className="flex flex-wrap items-center justify-center sm:justify-start gap-0 max-w-[1340px] mx-auto w-full"
          style={{ background: "#0F0E0C" }}
        >
          {[
            { label: "RDW Erkend", sub: "Officieel erkend garagebedrijf" },
            { label: "'s Avonds Open", sub: "Ma–Vr tot 20:00" },
            { label: "Zondag Open", sub: "7 dagen per week" },
            { label: "Geen Afspraak", sub: "Loop gewoon binnen" },
          ].map((item, i) => (
            <div key={item.label} className="flex items-center">
              <div className="px-5 sm:px-8 py-3 flex flex-col gap-0.5">
                <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-orange">
                  {item.label}
                </span>
                <span className="text-[10px] text-steel uppercase tracking-widest">
                  {item.sub}
                </span>
              </div>
              {/* Vertical steel divider (not after last item) */}
              {i < 3 && (
                <div
                  className="hidden sm:block w-px h-8 shrink-0"
                  style={{ background: "#2A2724" }}
                />
              )}
            </div>
          ))}
        </div>
        <div className="steel-divider" />
      </motion.div>

      {/* ── Rolling tire + tread marks ── */}
      <div className="relative w-full h-36 shrink-0 overflow-hidden pointer-events-none">
        {/* Tread mark trail — draws from left as tire moves */}
        <TreadMarkTrail progress={treadProgress} />

        {/* The tire itself */}
        <motion.div
          style={{ x: tireX, rotate: tireRotate }}
          className="absolute bottom-4 w-32 h-32"
        >
          <TireSVG className="w-full h-full" />
        </motion.div>
      </div>

      {/* Bottom fade-out into next section */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-12"
        style={{
          background: "linear-gradient(to top, #131210 0%, transparent 100%)",
        }}
      />
    </section>
  );
}
