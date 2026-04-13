"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const items = [
  {
    id: "tres-leches",
    imgClass: "menu-img-tres-leches",
    name: "Classic Tres Leches",
    tag: "Signature",
    desc: "Impossibly tender sponge soaked in three rich milks, crowned with billowy cream and a dusting of cinnamon. Perfect for birthdays, quinces, and every celebration worth savoring.",
  },
  {
    id: "flan",
    imgClass: "menu-img-flan",
    name: "Silky Mexican Flan",
    tag: "Family Recipe",
    desc: "Smooth, velvety, and draped in golden caramel. Our traditional flan is made from a recipe passed through generations. The kind of dessert that disappears before you can serve seconds.",
  },
  {
    id: "churro",
    imgClass: "menu-img-churro",
    name: "Churro Cupcakes",
    tag: "Fan Favorite",
    desc: "All the warmth of a fresh churro, reimagined as a beautiful cupcake. Cinnamon-spiced sponge, caramel buttercream, and a dusting of cinnamon sugar make these simply unforgettable.",
  },
  {
    id: "cake",
    imgClass: "menu-img-cake",
    name: "Custom Celebration Cakes",
    tag: "Made to Order",
    desc: "From intimate gatherings to grand quinces, our custom cakes are designed to look as breathtaking as they taste. We work closely with you to bring every tier and detail to life.",
  },
  {
    id: "pan-dulce",
    imgClass: "menu-img-pan-dulce",
    name: "Pan Dulce Box",
    tag: "Beloved Classic",
    desc: "A lovingly curated selection of homemade pan dulce baked fresh with buttery, aromatic dough and colorful toppings. Perfect for gifting, brunch spreads, or simply treating yourself.",
  },
  {
    id: "box",
    imgClass: "menu-img-box",
    name: "Dulce Dessert Box",
    tag: "Perfect Gift",
    desc: "A thoughtfully arranged collection of our signature treats, elegantly packaged for gifting, events, or indulging. Each box is a little treasure chest of homemade goodness.",
  },
];

/* ── Decorative Plate / SVG ── */
function DessertArtLayer({ id }: { id: string }) {
  const art: Record<string, React.ReactNode> = {
    "tres-leches": (
      <svg viewBox="0 0 200 160" fill="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <rect x="30" y="60" width="140" height="60" rx="8" fill="white" fillOpacity="0.18" />
        <rect x="30" y="60" width="140" height="18" rx="8" fill="white" fillOpacity="0.28" />
        {[45,70,100,130,155].map((x,i) => <ellipse key={i} cx={x} cy={70} rx="6.5" ry="9" fill="white" fillOpacity="0.35" />)}
        <ellipse cx="100" cy="130" rx="80" ry="10" fill="rgba(200,150,40,0.25)" />
      </svg>
    ),
    "flan": (
      <svg viewBox="0 0 200 160" fill="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <ellipse cx="100" cy="100" rx="65" ry="40" fill="rgba(255,255,255,0.2)" />
        <ellipse cx="100" cy="96" rx="55" ry="30" fill="rgba(255,255,255,0.15)" />
        <ellipse cx="100" cy="130" rx="70" ry="10" fill="rgba(180,120,20,0.25)" />
        {[55,78,100,122,145].map((x,i) => (
          <path key={i} d={`M${x} 80 Q${x+4} 95 ${x} 110`} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
        ))}
      </svg>
    ),
    "churro": (
      <svg viewBox="0 0 200 160" fill="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* cupcake base */}
        <path d="M70 120 Q100 108 130 120 L125 140 Q100 148 75 140 Z" fill="rgba(255,255,255,0.2)" />
        {/* swirl top */}
        <ellipse cx="100" cy="95" rx="28" ry="32" fill="rgba(255,255,255,0.22)" />
        <path d="M85 90 Q100 75 115 90 Q118 100 100 105 Q82 100 85 90 Z" fill="rgba(255,255,255,0.3)" />
        {/* sprinkles */}
        {[[60,115],[140,118],[90,130],[115,128],[75,108]].map(([x,y],i)=> (
          <rect key={i} x={x} y={y} width="8" height="3" rx="1.5" fill="rgba(255,255,255,0.4)" transform={`rotate(${i*25} ${x} ${y})`} />
        ))}
      </svg>
    ),
    "cake": (
      <svg viewBox="0 0 200 160" fill="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <rect x="55" y="95" width="90" height="40" rx="5" fill="rgba(255,255,255,0.2)" />
        <rect x="67" y="68" width="66" height="27" rx="4" fill="rgba(255,255,255,0.18)" />
        <rect x="80" y="46" width="40" height="22" rx="4" fill="rgba(255,255,255,0.15)" />
        {[85,100,115].map((x,i)=><rect key={i} x={x-2} y={34} width="4" height="12" rx="2" fill="rgba(255,255,255,0.5)" />)}
        {[85,100,115].map((x,i)=><ellipse key={i} cx={x} cy={34} rx="3" ry="4" fill="rgba(255,220,80,0.7)" />)}
      </svg>
    ),
    "pan-dulce": (
      <svg viewBox="0 0 200 160" fill="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {[[60,90,40,28],[105,85,36,32],[150,92,38,26],[78,120,44,30],[130,118,40,28]].map(([cx,cy,rx,ry],i)=>(
          <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="rgba(255,255,255,0.18)" />
        ))}
        {[[60,80],[105,74],[150,82]].map(([x,y],i)=>(
          <path key={i} d={`M${x-10} ${y} Q${x} ${y-12} ${x+10} ${y}`} stroke="rgba(255,255,255,0.3)" strokeWidth="5" strokeLinecap="round" />
        ))}
      </svg>
    ),
    "box": (
      <svg viewBox="0 0 200 160" fill="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <rect x="40" y="55" width="120" height="80" rx="8" fill="rgba(255,255,255,0.12)" />
        <rect x="40" y="55" width="120" height="20" rx="8" fill="rgba(255,255,255,0.2)" />
        <rect x="88" y="40" width="24" height="36" rx="5" fill="rgba(197,151,63,0.5)" />
        <path d="M88 40 Q100 30 112 40" stroke="rgba(197,151,63,0.7)" strokeWidth="2" fill="none" />
        {[[60,100],[100,95],[140,100],[60,125],[100,120],[140,125]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r="7" fill="rgba(255,255,255,0.15)" />
        ))}
      </svg>
    ),
  };
  return <>{art[id]}</>;
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Menu() {
  return (
    <section
      id="menu"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--paper)" }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(122,174,106,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-dulce relative z-10">
        {/* ── Heading ── */}
        <Reveal>
          <div className="text-center mb-14">
            <span className="section-eyebrow">Signature Treats</span>
            <h2 className="section-title">
              Our Most Beloved&nbsp;
              <span style={{ color: "var(--verde-600)" }}>Creations</span>
            </h2>
            <p className="section-subtitle">
              Every treat is made fresh to order, with real ingredients and recipes
              that have been loved for generations. Taste the difference that genuine
              care makes.
            </p>
          </div>
        </Reveal>

        {/* ── Card Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08}>
              <article className="dulce-card flex flex-col h-full group">
                {/* Image panel */}
                <div
                  className={`relative ${item.imgClass} flex-shrink-0`}
                  style={{ height: "200px" }}
                >
                  <DessertArtLayer id={item.id} />
                  {/* Tag badge */}
                  <span
                    className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.88)",
                      backdropFilter: "blur(6px)",
                      fontFamily: "var(--font-lato), sans-serif",
                      color: "var(--verde-600)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {item.tag}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-col gap-3 p-5 md:p-6 flex-1">
                  <h3
                    className="text-[1.15rem] font-semibold leading-snug"
                    style={{
                      fontFamily: "var(--font-playfair), serif",
                      color: "var(--text-headline)",
                    }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="text-[0.9375rem] leading-relaxed flex-1"
                    style={{
                      fontFamily: "var(--font-lato), sans-serif",
                      color: "var(--text-muted)",
                    }}
                  >
                    {item.desc}
                  </p>

                  {/* CTA row */}
                  <div
                    className="flex items-center gap-2 pt-3 mt-auto"
                    style={{ borderTop: "1px solid var(--border-soft)" }}
                  >
                    <a
                      href="#order"
                      className="text-sm font-semibold transition-colors duration-200 group-hover:underline"
                      style={{
                        fontFamily: "var(--font-lato), sans-serif",
                        color: "var(--verde-600)",
                        textUnderlineOffset: "3px",
                      }}
                    >
                      Order This Treat
                    </a>
                    <svg
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      style={{ color: "var(--verde-400)" }}
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <Reveal delay={0.3}>
          <div className="text-center mt-14">
            <p
              className="text-base mb-5"
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontStyle: "italic",
                fontSize: "1.2rem",
                color: "var(--text-muted)",
              }}
            >
              Don&apos;t see exactly what you&apos;re looking for? We love custom requests.
            </p>
            <a href="#order" className="btn-primary">Request a Custom Order</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
