"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { label: "Our Story",  href: "#about"       },
  { label: "Menu",        href: "#menu"        },
  { label: "Gallery",     href: "#gallery"     },
  { label: "Testimonials",href: "#testimonials"},
  { label: "Contact",     href: "#contact"     },
];

export default function Nav() {
  const [scrolled, setScrolled]   = useState(false);
  const [open,     setOpen]       = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "nav-solid" : ""
      }`}
    >
      <div className="container-dulce">
        <div className="flex items-center justify-between py-4">
          {/* ── Brand Mark ── */}
          <a href="#home" className="flex flex-col leading-tight group" onClick={close}>
            <span
              className="font-heading text-xl text-verde-800 group-hover:text-verde-600 transition-colors"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Vero&apos;s
            </span>
            <span
              className="text-xs tracking-[0.18em] uppercase"
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontStyle: "italic",
                color: "var(--gold-400)",
              }}
            >
              Dulce Delicacies
            </span>
          </a>

          {/* ── Desktop Links ── */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-body text-sm font-medium transition-colors duration-200"
                style={{ color: "var(--text-body)", fontFamily: "var(--font-lato), sans-serif" }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--verde-600)")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-body)")}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* ── Desktop CTA + Theme ── */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <a href="#order" className="btn-primary py-2.5 px-6 text-sm">
              Order Now
            </a>
          </div>

          {/* ── Mobile Hamburger ── */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="flex flex-col justify-center gap-[5px] p-2 rounded-md"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation"
              aria-expanded={open}
            >
              <span
                className="block w-6 h-[2px] rounded transition-all duration-300 origin-center"
                style={{
                  backgroundColor: "var(--verde-800)",
                  transform: open ? "rotate(45deg) translate(2px, 7px)" : undefined,
                }}
              />
              <span
                className="block w-6 h-[2px] rounded transition-all duration-300"
                style={{
                  backgroundColor: "var(--verde-800)",
                  opacity: open ? 0 : 1,
                  transform: open ? "scaleX(0)" : undefined,
                }}
              />
              <span
                className="block w-6 h-[2px] rounded transition-all duration-300 origin-center"
                style={{
                  backgroundColor: "var(--verde-800)",
                  transform: open ? "rotate(-45deg) translate(2px, -7px)" : undefined,
                }}
              />
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="md:hidden overflow-hidden"
            style={{
              backgroundColor: "rgba(254,252,247,0.97)",
              borderTop: "1px solid var(--border-soft)",
            }}
          >
            <div className="container-dulce py-6 flex flex-col gap-1">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-base py-2.5 border-b last:border-0 transition-colors duration-200"
                  style={{
                    fontFamily: "var(--font-lato), sans-serif",
                    color: "var(--text-primary)",
                    borderColor: "var(--border-soft)",
                  }}
                  onClick={close}
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href="#order"
                className="btn-primary mt-4 text-center justify-center"
                onClick={close}
              >
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
