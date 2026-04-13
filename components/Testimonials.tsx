"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Debbie G.",
    location: "Chicago, IL",
    initials: "DG",
    color: "#4A8754",
    text: "I ordered the tres leches for a family celebration and everyone asked for the recipe. I just smiled and said it was a family secret. Yours, not mine. Every bite felt like something my own mother would have made. Absolutely wonderful.",
    item: "Tres Leches Cake",
  },
  {
    name: "William C.",
    location: "Upstate New York",
    initials: "WC",
    color: "#C5973F",
    text: "I told myself I would have one cupcake. My roommate can confirm what actually happened. No regrets whatsoever. The churro cupcakes are dangerously good, and I will be placing another order very soon.",
    item: "Churro Cupcakes",
  },
  {
    name: "Samantha E.",
    location: "Vermont",
    initials: "SE",
    color: "#3D7A45",
    text: "I have had desserts from a lot of different places, and Vero's still holds a special place. The flan is silky and perfectly caramelized, the packaging is genuinely beautiful, and you can taste that it was made with real care. That matters.",
    item: "Silky Mexican Flan",
  },
  {
    name: "Cecil S.",
    location: "Washington, D.C.",
    initials: "CS",
    color: "#235126",
    text: "My standards for catering are high and my patience for disorder is limited. Vero's met every requirement. The dessert boxes for our event were elegant, fresh, and completely gone within twenty minutes of being set out. I have already sent the contact information to three colleagues.",
    item: "Dulce Dessert Box",
  },
  {
    name: "Rex S.",
    location: "Chicago, IL",
    initials: "RS",
    color: "#B8892E",
    text: "Not who you would expect to be writing a dessert review. And yet, here we are. The churro cupcakes are genuinely unreasonable and I stand by that assessment fully.",
    item: "Churro Cupcakes",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <svg key={i} viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
          <path
            d="M7 1.5L8.5 5.5H13L9.5 8L10.8 12L7 9.5L3.2 12L4.5 8L1 5.5H5.5Z"
            fill="var(--gold-400)"
          />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  t,
  delay,
}: {
  t: (typeof testimonials)[0];
  delay: number;
}) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className="testimonial-card flex flex-col gap-4 h-full"
    >
      {/* Stars + item */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <StarRating />
        <span
          className="text-xs px-2.5 py-0.5 rounded-full"
          style={{
            backgroundColor: "var(--verde-50)",
            color: "var(--verde-600)",
            fontFamily: "var(--font-lato), sans-serif",
            fontWeight: 600,
            letterSpacing: "0.03em",
          }}
        >
          {t.item}
        </span>
      </div>

      {/* Quote text */}
      <p
        className="text-[0.9375rem] leading-[1.82] flex-1 relative z-10"
        style={{
          fontFamily: "var(--font-lato), sans-serif",
          color: "var(--text-body)",
        }}
      >
        &ldquo;{t.text}&rdquo;
      </p>

      {/* Attribution */}
      <div className="flex items-center gap-3 pt-3" style={{ borderTop: "1px solid var(--border-soft)" }}>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
          style={{
            backgroundColor: t.color,
            fontFamily: "var(--font-playfair), serif",
          }}
          aria-hidden="true"
        >
          {t.initials}
        </div>
        <div>
          <p
            className="text-sm font-semibold leading-none mb-0.5"
            style={{
              fontFamily: "var(--font-playfair), serif",
              color: "var(--text-headline)",
            }}
          >
            {t.name}
          </p>
          <p
            className="text-xs"
            style={{
              fontFamily: "var(--font-lato), sans-serif",
              color: "var(--text-muted)",
            }}
          >
            {t.location}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const headRef  = useRef<HTMLDivElement>(null);
  const headIn   = useInView(headRef, { once: true, margin: "-60px" });

  return (
    <section
      id="testimonials"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--paper)" }}
    >
      {/* Decorative gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(181,220,168,0.14) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="container-dulce relative z-10">
        {/* ── Heading ── */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="section-eyebrow">Sweet Words</span>
          <h2 className="section-title">
            Loved by Our
            <br />
            <span style={{ color: "var(--verde-600)" }}>Community</span>
          </h2>
          <p className="section-subtitle">
            Nothing makes us happier than hearing that our desserts brought a smile, a
            memory, or a second helping. Here is what people are saying.
          </p>
        </motion.div>

        {/* ── Cards: 2 col on tablet, 3 on large, with 5th card centered ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <TestimonialCard key={t.name} t={t} delay={i * 0.1} />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 max-w-2xl mx-auto">
          {testimonials.slice(3).map((t, i) => (
            <TestimonialCard key={t.name} t={t} delay={0.3 + i * 0.1} />
          ))}
        </div>

        {/* ── Summary stat row ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="grid grid-cols-3 gap-4 md:gap-8 mt-16 max-w-2xl mx-auto text-center"
        >
          {[
            { label: "Happy Customers", value: "500+" },
            { label: "Custom Orders", value: "300+" },
            { label: "5-Star Reviews", value: "200+" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <p
                className="text-3xl md:text-4xl font-bold"
                style={{
                  fontFamily: "var(--font-playfair), serif",
                  color: "var(--verde-600)",
                }}
              >
                {s.value}
              </p>
              <p
                className="text-xs md:text-sm"
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  color: "var(--text-muted)",
                }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
