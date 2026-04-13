"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const occasions = [
  "Birthday Celebrations",
  "Quinceañeras",
  "Baby Showers",
  "Church Events",
  "Wedding Desserts",
  "Corporate Gatherings",
  "Holiday Gifts",
  "Just Because",
];

/* ── Decorative ring ── */
function PulseRing({ size, delay }: { size: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full border pointer-events-none"
      style={{
        width: size,
        height: size,
        top: "50%",
        left: "50%",
        x: "-50%",
        y: "-50%",
        borderColor: "rgba(255,255,255,0.15)",
      }}
      animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
      transition={{ duration: 3, delay, repeat: Infinity, ease: "easeOut" }}
      aria-hidden="true"
    />
  );
}

export default function OrderCTA() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="order"
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{
        background:
          "linear-gradient(140deg, var(--verde-800) 0%, var(--verde-600) 55%, var(--verde-700) 100%)",
      }}
    >
      {/* Atmosphere rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <PulseRing size={320} delay={0} />
        <PulseRing size={520} delay={1} />
        <PulseRing size={720} delay={2} />
      </div>

      {/* Decorative gold leaf blobs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(197,151,63,0.18) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(181,220,168,0.12) 0%, transparent 70%)",
          transform: "translate(-30%, 30%)",
        }}
        aria-hidden="true"
      />

      <div className="container-dulce relative z-10 text-center">
        {/* ── Eyebrow ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <span
            className="inline-block w-8 h-px"
            style={{ backgroundColor: "var(--gold-300)" }}
          />
          <span
            className="text-base italic tracking-widest"
            style={{
              fontFamily: "var(--font-cormorant), serif",
              color: "var(--gold-300)",
            }}
          >
            Ready to Sweeten Your Day?
          </span>
          <span
            className="inline-block w-8 h-px"
            style={{ backgroundColor: "var(--gold-300)" }}
          />
        </motion.div>

        {/* ── Heading ── */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-tight text-white mb-5"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          Let&apos;s Create Something
          <br />
          <span style={{ color: "var(--gold-300)" }}>Truly Unforgettable</span>
        </motion.h2>

        {/* ── Body ── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base md:text-lg leading-relaxed mb-10 max-w-[54ch] mx-auto"
          style={{
            fontFamily: "var(--font-lato), sans-serif",
            color: "rgba(255,255,255,0.78)",
          }}
        >
          Whether you need a showstopping cake, a dozen cupcakes for a school event, or a
          beautiful dessert box for a loved one, we would love to make it happen. Reach out
          and let&apos;s talk about your vision.
        </motion.p>

        {/* ── Occasion chips ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {occasions.map((o) => (
            <span
              key={o}
              className="text-xs px-3.5 py-1.5 rounded-full"
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                backdropFilter: "blur(4px)",
                color: "rgba(255,255,255,0.82)",
                fontFamily: "var(--font-lato), sans-serif",
                letterSpacing: "0.03em",
              }}
            >
              {o}
            </span>
          ))}
        </motion.div>

        {/* ── CTAs ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a href="#contact" className="btn-gold">
            Start My Order
          </a>
          <a href="#menu" className="btn-white">
            Browse the Menu
          </a>
        </motion.div>

        {/* ── Trust note ── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 text-sm"
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontStyle: "italic",
            color: "rgba(255,255,255,0.5)",
          }}
        >
          We respond to all inquiries within 24 hours. We can&apos;t wait to hear from you.
        </motion.p>
      </div>
    </section>
  );
}
