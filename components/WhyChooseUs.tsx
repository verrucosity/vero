"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill="currentColor" fillOpacity="0.12" />
        <path
          d="M20 10C15 10 11 14 11 19C11 24 15 29 20 32C25 29 29 24 29 19C29 14 25 10 20 10Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          fill="currentColor"
          fillOpacity="0.08"
        />
        <path d="M20 10 L20 32 M14 17 Q20 14 26 17" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Freshly Made Every Order",
    body: "We never batch-freeze or pre-make. Every dessert is crafted fresh for your specific order using wholesome, quality ingredients and a whole lot of care.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill="currentColor" fillOpacity="0.12" />
        <path
          d="M20 14C17 14 14 16 14 20C14 24 17 27 20 28.5C23 27 26 24 26 20C26 16 23 14 20 14Z"
          fill="currentColor"
          fillOpacity="0.2"
        />
        <path d="M20 10 Q24 14 20 20 Q16 14 20 10Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
        <path d="M20 28 L20 32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Family Recipes, Faithfully Kept",
    body: "Our desserts carry the soul of family tradition. Recipes passed down through generations, made with the same love and ingredients they always have been.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill="currentColor" fillOpacity="0.12" />
        <path d="M13 20h14M20 13v14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M15 15l10 10M25 15L15 25" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.4"/>
      </svg>
    ),
    title: "Custom Creations Welcome",
    body: "Have a vision or a theme? We love bringing your ideas to life. From creative flavor combinations to custom cake designs, we work with you every step of the way.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill="currentColor" fillOpacity="0.12" />
        <rect x="12" y="14" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" fill="none"/>
        <path d="M12 18h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M20 11 L20 15 M17 11 L20 8 L23 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Beautiful Presentation",
    body: "We believe desserts should look as wonderful as they taste. Every order is prepared and packaged with thoughtful, elegant presentation that delights before the first bite.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill="currentColor" fillOpacity="0.12" />
        <path d="M13 25C13 22 15 20 18 20C15 20 13 18 13 15C13 12 15.5 10 18.5 10C20.8 10 22.7 11.4 23.4 13.3C24.1 11.4 26 10 28.3 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.4"/>
        <path d="M14 24Q20 28 26 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none"/>
        <circle cx="20" cy="19" r="5" stroke="currentColor" strokeWidth="1.4" fill="none"/>
      </svg>
    ),
    title: "Personal, Caring Service",
    body: "You are not a ticket number to us. You are family. We take every order seriously, communicate clearly, and make sure you are completely delighted.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill="currentColor" fillOpacity="0.12" />
        <path d="M20 12L22.5 17H28L23.5 20.5L25.5 26L20 22.5L14.5 26L16.5 20.5L12 17H17.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" fill="currentColor" fillOpacity="0.15"/>
      </svg>
    ),
    title: "Made for Every Occasion",
    body: "Birthdays, quinces, anniversaries, church gatherings, baby showers, and simply-because moments. Whatever you are celebrating, we are honored to be part of it.",
  },
];

function FeatureCard({
  icon,
  title,
  body,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  delay: number;
}) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-4 p-6 md:p-7 rounded-2xl group transition-colors duration-300"
      style={{
        backgroundColor: "white",
        boxShadow: "0 2px 18px rgba(45,106,53,0.07)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundColor = "var(--verde-600)";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 14px 48px rgba(45,106,53,0.22)";
        (e.currentTarget as HTMLElement).querySelectorAll("[data-text]").forEach((el) => {
          (el as HTMLElement).style.color = "rgba(255,255,255,0.92)";
        });
        (e.currentTarget as HTMLElement).querySelectorAll("[data-icon]").forEach((el) => {
          (el as HTMLElement).style.color = "rgba(255,255,255,0.85)";
          (el as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.15)";
        });
        (e.currentTarget as HTMLElement).querySelectorAll("[data-title]").forEach((el) => {
          (el as HTMLElement).style.color = "white";
        });
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundColor = "white";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 2px 18px rgba(45,106,53,0.07)";
        (e.currentTarget as HTMLElement).querySelectorAll("[data-text]").forEach((el) => {
          (el as HTMLElement).style.color = "var(--text-muted)";
        });
        (e.currentTarget as HTMLElement).querySelectorAll("[data-icon]").forEach((el) => {
          (el as HTMLElement).style.color = "var(--verde-500)";
          (el as HTMLElement).style.backgroundColor = "var(--verde-50)";
        });
        (e.currentTarget as HTMLElement).querySelectorAll("[data-title]").forEach((el) => {
          (el as HTMLElement).style.color = "var(--text-headline)";
        });
      }}
    >
      <div
        data-icon
        className="w-14 h-14 rounded-2xl flex items-center justify-center transition-colors duration-300 flex-shrink-0"
        style={{
          backgroundColor: "var(--verde-50)",
          color: "var(--verde-500)",
        }}
      >
        {icon}
      </div>
      <h3
        data-title
        className="text-base md:text-lg font-semibold leading-snug transition-colors duration-300"
        style={{
          fontFamily: "var(--font-playfair), serif",
          color: "var(--text-headline)",
        }}
      >
        {title}
      </h3>
      <p
        data-text
        className="text-[0.9375rem] leading-relaxed transition-colors duration-300"
        style={{
          fontFamily: "var(--font-lato), sans-serif",
          color: "var(--text-muted)",
        }}
      >
        {body}
      </p>
    </motion.div>
  );
}

export default function WhyChooseUs() {
  const headRef = useRef<HTMLDivElement>(null);
  const headIn  = useInView(headRef, { once: true, margin: "-60px" });

  return (
    <section
      id="why"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--verde-50)" }}
    >
      {/* Background orbs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(197,151,63,0.09) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(45,106,53,0.10) 0%, transparent 70%)",
          transform: "translate(-30%, 30%)",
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
          <span className="section-eyebrow">Why Choose Us</span>
          <h2 className="section-title">
            Baked with Integrity,
            <br />
            <span style={{ color: "var(--verde-600)" }}>Served with Joy</span>
          </h2>
          <p className="section-subtitle">
            We don&apos;t just bake desserts. We create keepsake memories, thoughtfully
            crafted from the first ingredient to the final ribbon.
          </p>
        </motion.div>

        {/* ── Feature Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {features.map((f, i) => (
            <FeatureCard
              key={f.title}
              icon={f.icon}
              title={f.title}
              body={f.body}
              delay={i * 0.07}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
