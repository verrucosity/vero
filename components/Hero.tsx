"use client";

import { motion } from "framer-motion";

/* ── Inline SVG leaf motif ── */
function Leaf({
  size = 56,
  rotate = 0,
  className = "",
}: {
  size?: number;
  rotate?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      <path
        d="M28 4C40 4 50 14 50 28C50 42 40 52 28 52C16 52 6 42 6 28C6 14 16 4 28 4Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M28 8 L28 48" stroke="currentColor" strokeWidth="1" opacity="0.25" />
      <path d="M12 26 Q28 20 44 26" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <path d="M10 32 Q28 26 46 32" stroke="currentColor" strokeWidth="1" opacity="0.15" />
    </svg>
  );
}

/* ── Inline SVG cake illustration for hero card ── */
function CakeIllustration() {
  return (
    <svg
      viewBox="0 0 280 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Plate */}
      <ellipse cx="140" cy="285" rx="95" ry="16" fill="#C9A030" opacity="0.35" />
      {/* Tier 3 - bottom */}
      <rect x="60" y="220" width="160" height="60" rx="10" fill="#E8C87A" />
      <rect x="60" y="220" width="160" height="16" rx="8" fill="#F0D890" />
      {/* Tier 3 frosting drips */}
      {[75, 100, 130, 160, 190].map((x, i) => (
        <ellipse key={i} cx={x} cy={228} rx="7" ry="10" fill="white" opacity="0.7" />
      ))}
      {/* Tier 2 */}
      <rect x="82" y="152" width="116" height="68" rx="9" fill="#D4AF60" />
      <rect x="82" y="152" width="116" height="14" rx="7" fill="#EACE80" />
      {/* Tier 2 frosting */}
      {[95, 120, 148, 175].map((x, i) => (
        <ellipse key={i} cx={x} cy={159} rx="6" ry="9" fill="white" opacity="0.7" />
      ))}
      {/* Tier 1 - top */}
      <rect x="102" y="96" width="76" height="56" rx="8" fill="#C89840" />
      <rect x="102" y="96" width="76" height="12" rx="6" fill="#DCBA70" />
      {/* Tier 1 frosting */}
      {[112, 133, 155, 170].map((x, i) => (
        <ellipse key={i} cx={x} cy={101} rx="5" ry="8" fill="white" opacity="0.7" />
      ))}
      {/* Candles */}
      {[120, 140, 160].map((x, i) => (
        <g key={i}>
          <rect x={x - 3} y="70" width="6" height="26" rx="3" fill={["#4A8754","#C5973F","#3D6B35"][i]} />
          <ellipse cx={x} cy="70" rx="4" ry="6" fill="#FFD060" opacity="0.9" />
          <ellipse cx={x} cy="66" rx="2" ry="4" fill="#FFEC80" opacity="0.6" />
        </g>
      ))}
      {/* Stars */}
      {[45, 220, 30, 240, 80].map((x, i) => (
        <circle
          key={i}
          cx={x}
          cy={[55, 80, 130, 160, 200][i]}
          r="2.5"
          fill="#C5973F"
          opacity="0.45"
        />
      ))}
      {/* Decorative dots */}
      {["#4A8754","#C5973F","#7AAE6A","#D9B576"].map((c, i) => (
        <circle
          key={i}
          cx={[50, 230, 42, 238][i]}
          cy={[180, 130, 240, 255][i]}
          r="5"
          fill={c}
          opacity="0.3"
        />
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center"
      style={{ backgroundColor: "var(--paper)" }}
    >
      {/* ── Background atmosphere ── */}
      <div
        className="absolute top-0 right-0 w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(181,220,168,0.25) 0%, transparent 70%)",
          transform: "translate(25%, -30%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 left-0 w-[30vw] h-[30vw] max-w-[380px] max-h-[380px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(237,208,144,0.2) 0%, transparent 70%)",
          transform: "translateX(-45%)",
        }}
        aria-hidden="true"
      />

      {/* ── Floating leaves ── */}
      <div
        className="animate-float absolute top-16 left-[8%] text-verde-300 pointer-events-none"
        aria-hidden="true"
      >
        <Leaf size={64} rotate={-25} />
      </div>
      <div
        className="animate-float-alt absolute top-28 right-[10%] text-verde-200 pointer-events-none"
        aria-hidden="true"
      >
        <Leaf size={44} rotate={20} />
      </div>
      <div
        className="animate-float-d2 absolute bottom-28 left-[20%] text-verde-100 pointer-events-none"
        aria-hidden="true"
      >
        <Leaf size={80} rotate={-12} />
      </div>
      <div
        className="animate-float-d1 absolute bottom-40 right-[16%] text-verde-200 pointer-events-none"
        aria-hidden="true"
      >
        <Leaf size={48} rotate={30} />
      </div>

      {/* ── Main content ── */}
      <div className="container-dulce relative z-10 w-full pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-center">

          {/* ── Left: Copy ── */}
          <div className="flex flex-col gap-6 text-center lg:text-left">

            {/* Eyebrow */}
            <div className="hero-enter flex items-center gap-3 justify-center lg:justify-start">
              <span
                className="text-xs tracking-[0.25em] uppercase font-semibold"
                style={{
                  color: "var(--verde-500)",
                  fontFamily: "var(--font-lato), sans-serif",
                }}
              >
                Family-Made
              </span>
              <span
                className="inline-block w-8 h-px"
                style={{ backgroundColor: "var(--verde-300)" }}
              />
              <span
                className="text-xs tracking-[0.25em] uppercase font-semibold"
                style={{
                  color: "var(--verde-500)",
                  fontFamily: "var(--font-lato), sans-serif",
                }}
              >
                Handcrafted with Heart
              </span>
            </div>

            {/* Heading */}
            <div className="hero-enter-d1">
              <h1
                style={{
                  fontFamily: "var(--font-playfair), serif",
                  color: "var(--text-headline)",
                  lineHeight: 1.0,
                  letterSpacing: "-0.02em",
                }}
                className="text-[clamp(3.2rem,8vw,6rem)] font-bold"
              >
                Vero&apos;s
              </h1>
              <h1
                style={{
                  fontFamily: "var(--font-playfair), serif",
                  color: "var(--verde-600)",
                  lineHeight: 1.0,
                  letterSpacing: "-0.02em",
                }}
                className="text-[clamp(3.2rem,8vw,6rem)] font-bold"
              >
                Dulce
              </h1>
              <h1
                style={{
                  fontFamily: "var(--font-playfair), serif",
                  color: "var(--text-headline)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                }}
                className="text-[clamp(2.4rem,6vw,4.5rem)] font-semibold"
              >
                Delicacies
              </h1>
            </div>

            {/* Tagline */}
            <p
              className="hero-enter-d2 text-[clamp(1.2rem,2.5vw,1.6rem)] leading-snug"
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontStyle: "italic",
                color: "var(--verde-500)",
              }}
            >
              Where every sweet moment begins
            </p>

            {/* Body */}
            <p
              className="hero-enter-d3 text-[1.0625rem] leading-relaxed max-w-[52ch] mx-auto lg:mx-0"
              style={{
                fontFamily: "var(--font-lato), sans-serif",
                color: "var(--text-muted)",
              }}
            >
              Handcrafted with wholesome ingredients, beloved family recipes, and a kitchen
              full of joy. From silky tres leches to golden flan, every treat is made fresh
              and shared with love.
            </p>

            {/* CTAs */}
            <div className="hero-enter-d4 flex flex-wrap gap-4 justify-center lg:justify-start">
              <a href="#menu"  className="btn-primary">Explore Our Menu</a>
              <a href="#order" className="btn-outline">Place an Order</a>
            </div>

            {/* Trust row */}
            <div
              className="hero-enter-d5 flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 justify-center lg:justify-start border-t"
              style={{ borderColor: "var(--border-green)" }}
            >
              {["Family-Owned Business", "Fresh Per Order", "Custom Creations Welcome"].map(
                (t, i) => (
                  <span
                    key={i}
                    className="text-xs tracking-wide"
                    style={{
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-lato), sans-serif",
                    }}
                  >
                    {i > 0 && (
                      <span
                        className="mr-4"
                        style={{ color: "var(--verde-200)" }}
                        aria-hidden="true"
                      >
                        ·
                      </span>
                    )}
                    {t}
                  </span>
                )
              )}
            </div>
          </div>

          {/* ── Right: Visual ── */}
          <div
            className="hero-enter-d2 relative flex justify-center items-center mt-8 lg:mt-0"
            aria-hidden="true"
          >
            {/* Outer halo */}
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div
                className="w-[88%] h-[88%] rounded-[45%_55%_52%_48%/50%_47%_53%_50%]"
                style={{
                  background:
                    "radial-gradient(ellipse, rgba(181,220,168,0.28) 0%, transparent 70%)",
                }}
              />
            </div>

            {/* Main illustrated card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="relative w-[300px] h-[340px] sm:w-[360px] sm:h-[400px] xl:w-[420px] xl:h-[460px]"
              style={{
                borderRadius: "42% 58% 55% 45% / 50% 44% 56% 50%",
                overflow: "hidden",
                background:
                  "linear-gradient(150deg, var(--cream-200) 0%, #F4E4A8 50%, #E0C070 100%)",
                boxShadow:
                  "0 30px 80px rgba(45,106,53,0.16), 0 8px 30px rgba(0,0,0,0.10)",
              }}
            >
              <CakeIllustration />
            </motion.div>

            {/* "Made with Love" badge */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -bottom-4 left-[5%] sm:left-[2%] bg-white rounded-2xl px-5 py-3.5"
              style={{
                boxShadow: "0 8px 32px rgba(45,106,53,0.18)",
              }}
            >
              <p
                className="text-sm font-semibold"
                style={{
                  fontFamily: "var(--font-playfair), serif",
                  color: "var(--verde-700)",
                }}
              >
                Made with
              </p>
              <p
                className="text-2xl"
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontStyle: "italic",
                  color: "var(--gold-400)",
                }}
              >
                Love
              </p>
            </motion.div>

            {/* "100% Fresh" badge */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="absolute -top-3 right-[8%] sm:right-[6%] rounded-full w-16 h-16 flex flex-col items-center justify-center text-center"
              style={{
                background: "var(--verde-600)",
                boxShadow: "0 6px 24px rgba(45,106,53,0.35)",
              }}
            >
              <span
                className="text-white text-[10px] font-bold leading-tight tracking-wide"
                style={{ fontFamily: "var(--font-lato), sans-serif" }}
              >
                100%
                <br />
                Fresh
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Bottom wave divider ── */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-16 md:h-20"
        >
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="var(--verde-50)"
          />
        </svg>
      </div>
    </section>
  );
}
