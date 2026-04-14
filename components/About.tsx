"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const values = [
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
        <path d="M16 6C10 6 5 11 5 16C5 21 10 28 16 28C22 28 27 21 27 16C27 11 22 6 16 6Z" fill="currentColor" opacity="0.2"/>
        <path d="M16 6 L16 28 M8 14 Q16 10 24 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: "Family",
    desc: "Rooted in family love",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
        <path
          d="M16 5L18.8 11.5L26 12.4L21 17.2L22.4 24L16 20.7L9.6 24L11 17.2L6 12.4L13.2 11.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
          fill="currentColor"
          fillOpacity="0.15"
        />
      </svg>
    ),
    label: "Faith",
    desc: "Guided by grace",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
        <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.12"/>
        <path d="M10 16 L15 21 L22 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Freshness",
    desc: "Made fresh every time",
  },
];

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView      = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--verde-50)" }}
    >
      {/* Soft background ornament */}
      <div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(197,151,63,0.10) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(122,174,106,0.12) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-dulce relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-20 items-center">

          {/* ── Left: Decorative Quote Card ── */}
          <Reveal delay={0.1}>
            <div className="relative flex justify-center lg:justify-end">
              {/* Rotated backing card */}
              <div
                className="hidden lg:block absolute inset-0 rounded-3xl"
                style={{
                  background: "var(--verde-100)",
                  transform: "rotate(-3deg) translate(-8px, 8px)",
                }}
                aria-hidden="true"
              />
              <div
                className="relative w-full max-w-sm lg:max-w-none rounded-3xl p-8 md:p-10"
                style={{
                  background: "var(--verde-600)",
                  boxShadow: "0 24px 64px rgba(45,106,53,0.3)",
                }}
              >
                {/* Botanical pattern overlay */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden" aria-hidden="true">
                  <svg
                    viewBox="0 0 320 400"
                    className="absolute bottom-0 right-0 w-48 h-48 opacity-10"
                    fill="none"
                  >
                    <path
                      d="M160 40C220 40 280 90 280 160C280 230 220 300 160 300C100 300 40 230 40 160C40 90 100 40 160 40Z"
                      fill="white"
                    />
                    <path d="M160 40 L160 300 M80 140 Q160 110 240 140 M60 180 Q160 148 260 180" stroke="white" strokeWidth="1.5"/>
                  </svg>
                </div>

                {/* Big quotation mark */}
                <div
                  className="absolute -top-4 left-6 text-7xl leading-none select-none"
                  style={{
                    fontFamily: "var(--font-playfair), serif",
                    color: "rgba(255,255,255,0.18)",
                  }}
                  aria-hidden="true"
                >
                  &ldquo;
                </div>

                <div className="relative z-10">
                  <p
                    className="text-xl md:text-2xl leading-snug mb-6"
                    style={{
                      fontFamily: "var(--font-cormorant), serif",
                      fontStyle: "italic",
                      color: "rgba(255,255,255,0.95)",
                    }}
                  >
                    Every dessert is a little act of love, shared from our family table
                    to yours. We bake with the same care we would give a cherished guest
                    in our home.
                  </p>
                  <div
                    className="flex items-center gap-3 pt-4"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.2)" }}
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                      style={{
                        background: "rgba(255,255,255,0.2)",
                        fontFamily: "var(--font-playfair), serif",
                        color: "white",
                      }}
                    >
                      V
                    </div>
                    <p
                      className="text-sm tracking-wide"
                      style={{
                        fontFamily: "var(--font-lato), sans-serif",
                        color: "rgba(255,255,255,0.75)",
                      }}
                    >
                      Vero &amp; Aisha, Founders &amp; Head Bakers
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ── Right: Story ── */}
          <div className="flex flex-col gap-6">
            <Reveal delay={0.15}>
              <div className="flex flex-col items-start gap-1">
                <span className="section-eyebrow">Our Story</span>
                <h2 className="section-title">
                  Sweetness Born from
                  <br />
                  <span style={{ color: "var(--verde-600)" }}>Family Love</span>
                </h2>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <p
                className="text-[1.0625rem] leading-[1.85]"
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  color: "var(--text-body)",
                }}
              >
                Vero&apos;s Dulce Delicacies started the way all the best things do:
                around a kitchen table, with flour-dusted hands and a heart full of love
                for family. What began as homemade treats for Sunday gatherings and
                neighborhood celebrations grew into something more, a calling to share the
                gift of sweetness with the world around us.
              </p>
            </Reveal>

            <Reveal delay={0.35}>
              <p
                className="text-[1.0625rem] leading-[1.85]"
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  color: "var(--text-body)",
                }}
              >
                Every dessert we create carries the same care we would offer a beloved
                guest in our home. We use wholesome, quality ingredients, tried-and-true
                family recipes, and a commitment to making every order feel personal and
                special. No shortcuts, no premade mixes. Just real ingredients and real
                love.
              </p>
            </Reveal>

            <Reveal delay={0.45}>
              <p
                className="text-[1.0625rem] leading-[1.85]"
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  color: "var(--text-body)",
                }}
              >
                We believe good food brings people together, and we are honored to be part
                of your celebrations, your milestones, and your everyday moments of joy.
                From birthday cakes to church potlucks to quiet Tuesday evenings, there is
                always a reason for something sweet.
              </p>
            </Reveal>

            <Reveal delay={0.5}>
              <p
                className="text-base font-semibold tracking-wide mt-1"
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontStyle: "italic",
                  fontSize: "1.125rem",
                  color: "var(--verde-600)",
                }}
              >
                Rooted in Faith. Made with Love. Shared with Gratitude.
              </p>
            </Reveal>

            {/* CTA */}
            <Reveal delay={0.58}>
              <a href="#order" className="btn-primary self-start mt-2">
                Start Your Order
              </a>
            </Reveal>
          </div>
        </div>

        {/* ── Value Badges ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="grid grid-cols-3 gap-4 md:gap-8 mt-16 md:mt-20"
        >
          {values.map((v) => (
            <div
              key={v.label}
              className="flex flex-col items-center gap-3 py-6 px-4 rounded-2xl text-center"
              style={{
                background: "white",
                boxShadow: "0 2px 18px rgba(45,106,53,0.08)",
              }}
            >
              <span style={{ color: "var(--verde-500)" }}>{v.icon}</span>
              <p
                className="font-semibold text-sm md:text-base"
                style={{
                  fontFamily: "var(--font-playfair), serif",
                  color: "var(--text-headline)",
                }}
              >
                {v.label}
              </p>
              <p
                className="text-xs md:text-sm"
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  color: "var(--text-muted)",
                }}
              >
                {v.desc}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
