import { MapPin, Phone, Clock } from "lucide-react";

/* ─── Footer links ──────────────────────────────────────────────────────────── */

const serviceLinks = [
  { label: "Band Wisselen", href: "#prijzen" },
  { label: "3D Uitlijnen", href: "#prijzen" },
  { label: "APK Keuring", href: "#prijzen" },
  { label: "Seizoenswisseling", href: "#prijzen" },
  { label: "Bandopslag", href: "#contact" },
];

const infoLinks = [
  { label: "Over ons", href: "#over" },
  { label: "Openingstijden", href: "#contact" },
  { label: "Route plannen", href: "https://www.google.com/maps/search/?api=1&query=Koopvaardijweg+9,+6541+BR+Nijmegen" },
  { label: "Reviews", href: "#reviews" },
];

/* ─── Footer ────────────────────────────────────────────────────────────────── */

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative"
      style={{ background: "#0A0908", borderTop: "1px solid #1E1C19" }}
    >
      {/* Orange top accent bar */}
      <div
        className="h-[3px]"
        style={{
          background:
            "linear-gradient(90deg, #FF6200 0%, #F0B000 50%, #FF6200 100%)",
        }}
      />

      {/* Main footer grid */}
      <div className="max-w-[1340px] mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand column */}
        <div className="flex flex-col gap-5 lg:col-span-1">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 flex items-center justify-center shrink-0"
              style={{ background: "#FF6200", borderRadius: "2px" }}
            >
              <span className="font-display font-bold text-asphalt text-base tracking-wide">
                BG
              </span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-base text-paper uppercase tracking-[0.12em]">
                Bandenservice
              </span>
              <span className="font-display text-[10px] text-steel uppercase tracking-[0.22em]">
                Gelderland
              </span>
            </div>
          </div>

          <p className="text-sm font-body text-steel leading-relaxed">
            Nijmegen&apos;s snelste en meest toegankelijke bandenservice.
            Klaar terwijl u wacht — geen afspraak, elke dag open.
          </p>

          {/* Quick contact */}
          <div className="flex flex-col gap-2">
            <a
              href="tel:+31024000000"
              className="flex items-center gap-2 text-sm font-body text-steel hover:text-orange transition-colors"
            >
              <Phone size={13} style={{ color: "#FF6200" }} />
              024-000 0000
            </a>
            <div className="flex items-start gap-2 text-sm font-body text-steel">
              <MapPin size={13} style={{ color: "#FF6200", marginTop: "2px" }} className="shrink-0" />
              <span>
                Koopvaardijweg 9<br />
                6541 BR Nijmegen
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm font-body text-steel">
              <Clock size={13} style={{ color: "#FF6200" }} />
              <span>Elke dag open, ook zondag</span>
            </div>
          </div>
        </div>

        {/* Services links */}
        <div className="flex flex-col gap-4">
          <h3
            className="font-display font-bold text-xs uppercase tracking-[0.22em] text-paper"
            style={{ borderBottom: "1px solid #2A2724", paddingBottom: "8px" }}
          >
            Diensten
          </h3>
          <ul className="flex flex-col gap-2.5">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-body text-steel hover:text-orange transition-colors flex items-center gap-1.5 group"
                >
                  <span
                    className="inline-block w-3 h-px group-hover:w-5 transition-all duration-200"
                    style={{ background: "#FF6200" }}
                  />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Info links */}
        <div className="flex flex-col gap-4">
          <h3
            className="font-display font-bold text-xs uppercase tracking-[0.22em] text-paper"
            style={{ borderBottom: "1px solid #2A2724", paddingBottom: "8px" }}
          >
            Informatie
          </h3>
          <ul className="flex flex-col gap-2.5">
            {infoLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-sm font-body text-steel hover:text-orange transition-colors flex items-center gap-1.5 group"
                >
                  <span
                    className="inline-block w-3 h-px group-hover:w-5 transition-all duration-200"
                    style={{ background: "#FF6200" }}
                  />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours summary */}
        <div className="flex flex-col gap-4">
          <h3
            className="font-display font-bold text-xs uppercase tracking-[0.22em] text-paper"
            style={{ borderBottom: "1px solid #2A2724", paddingBottom: "8px" }}
          >
            Openingstijden
          </h3>
          <div className="flex flex-col gap-1.5">
            {[
              { label: "Ma – Vr", hours: "08:00 – 20:00" },
              { label: "Zaterdag", hours: "09:00 – 17:00" },
              { label: "Zondag", hours: "10:00 – 16:00" },
            ].map((row) => (
              <div key={row.label} className="flex justify-between items-center">
                <span className="text-xs font-body text-steel uppercase tracking-wider">
                  {row.label}
                </span>
                <span className="text-xs font-body font-semibold text-paper">
                  {row.hours}
                </span>
              </div>
            ))}
          </div>

          {/* Highlight: open every day */}
          <div
            className="mt-2 p-3 flex items-center gap-2"
            style={{
              background: "rgba(255,98,0,0.08)",
              border: "1px solid rgba(255,98,0,0.18)",
              borderRadius: "2px",
            }}
          >
            <div
              className="w-2 h-2 rounded-full shrink-0 animate-pulse"
              style={{ background: "#FF6200" }}
            />
            <span className="text-[10px] font-body font-bold uppercase tracking-widest text-orange">
              7 dagen per week open
            </span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="max-w-[1340px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3"
        style={{ borderTop: "1px solid #1E1C19" }}
      >
        <p className="text-[11px] font-body text-steel uppercase tracking-widest">
          &copy; {year} Bandenservice Gelderland &mdash; KvK 00000000
        </p>
        <div className="flex gap-4">
          {["Privacybeleid", "Algemene voorwaarden"].map((label) => (
            <a
              key={label}
              href="#"
              className="text-[11px] font-body text-steel hover:text-orange transition-colors uppercase tracking-widest"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
