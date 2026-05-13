"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Diensten", href: "#diensten" },
  { label: "Prijzen", href: "#prijzen" },
  { label: "Over ons", href: "#over" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(19,18,16,0.92)" : "rgba(19,18,16,0.0)",
          borderBottom: scrolled ? "1px solid #383532" : "1px solid transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.5)" : "none",
        }}
      >
        <div className="max-w-[1340px] mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <a href="/" className="flex items-center gap-3 shrink-0">
            <div
              className="w-9 h-9 flex items-center justify-center"
              style={{ background: "#FF6200", borderRadius: "2px" }}
            >
              <span className="font-display font-bold text-asphalt text-sm tracking-wide">
                BG
              </span>
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display font-bold text-[15px] text-paper uppercase tracking-[0.12em]">
                Bandenservice
              </span>
              <span className="font-display text-[10px] text-steel uppercase tracking-[0.22em]">
                Gelderland
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-body font-semibold uppercase tracking-widest text-steel hover:text-paper transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+31024000000"
              className="pulse-ring relative inline-flex items-center gap-2 px-4 py-2.5 text-xs font-body font-bold uppercase tracking-widest text-asphalt hover:brightness-110 transition-all shrink-0"
              style={{ background: "#FF6200", borderRadius: "2px" }}
            >
              <Phone size={13} strokeWidth={2.5} />
              <span className="hidden sm:inline">Bel nu</span>
            </a>

            <button
              className="lg:hidden p-2 text-steel hover:text-paper transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu openen"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile full-screen menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="fixed inset-0 z-40 pt-16 flex flex-col"
          style={{ background: "rgba(15,14,12,0.97)", backdropFilter: "blur(16px)" }}
        >
          {/* Orange top stripe */}
          <div className="h-[3px] bg-orange w-full" />

          <nav className="flex flex-col p-6 gap-0">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, type: "spring", stiffness: 400, damping: 28 }}
                className="py-5 font-display text-3xl font-bold uppercase text-paper hover:text-orange transition-colors border-b"
                style={{ borderBottomColor: "#2A2724" }}
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          <div className="p-6 mt-auto">
            <a
              href="tel:+31024000000"
              className="flex items-center justify-center gap-3 py-4 font-display text-lg font-bold uppercase tracking-widest text-asphalt"
              style={{ background: "#FF6200", borderRadius: "2px" }}
            >
              <Phone size={18} strokeWidth={2.5} />
              Bel direct: 024-000 0000
            </a>
          </div>
        </motion.div>
      )}
    </>
  );
}
