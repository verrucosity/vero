"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const pieces = [
  { cls: "gal-1", label: "Golden Birthday Cake",       span: "row-span-2" },
  { cls: "gal-2", label: "Tres Leches Classic",        span: "" },
  { cls: "gal-3", label: "Churro Cupcake Dozen",       span: "" },
  { cls: "gal-4", label: "Flan de Caramelo",           span: "" },
  { cls: "gal-5", label: "Rosas de Pan Dulce",         span: "" },
  { cls: "gal-6", label: "Custom Quince Cake",         span: "row-span-2" },
  { cls: "gal-1", label: "Dulce Gift Box",             span: "" },
  { cls: "gal-3", label: "Celebration Cake Slice",     span: "" },
];

/* Subtle SVG overlay art per card */
function GalArt({ index }: { index: number }) {
  const patterns = [
    // 0 - golden cake tiers
    <svg key={0} viewBox="0 0 200 200" fill="none" className="absolute inset-0 w-full h-full opacity-25" aria-hidden="true">
      <rect x="50" y="120" width="100" height="40" rx="6" fill="white"/>
      <rect x="62" y="90" width="76" height="30" rx="5" fill="white" fillOpacity="0.85"/>
      <rect x="76" y="65" width="48" height="25" rx="4" fill="white" fillOpacity="0.7"/>
      {[85,100,115].map((x,i)=><rect key={i} x={x-2} y={54} width="4" height="11" rx="2" fill="white" fillOpacity="0.9"/>)}
      {[85,100,115].map((x,i)=><ellipse key={i} cx={x} cy={53} rx="3" ry="4" fill="#FFD060" fillOpacity="0.9"/>)}
    </svg>,
    // 1 - tres leches
    <svg key={1} viewBox="0 0 200 200" fill="none" className="absolute inset-0 w-full h-full opacity-25" aria-hidden="true">
      <rect x="40" y="100" width="120" height="55" rx="8" fill="white"/>
      <rect x="40" y="100" width="120" height="16" rx="8" fill="white" fillOpacity="0.8"/>
      {[58,82,100,118,142].map((x,i)=><ellipse key={i} cx={x} cy={108} rx="7" ry="9" fill="white"/>)}
    </svg>,
    // 2 - cupcakes
    <svg key={2} viewBox="0 0 200 200" fill="none" className="absolute inset-0 w-full h-full opacity-25" aria-hidden="true">
      {[[60,110],[100,100],[140,110]].map(([cx,cy],i)=>(
        <g key={i}>
          <path d={`M${cx-18} ${cy+20} Q${cx} ${cy+10} ${cx+18} ${cy+20} L${cx+14} ${cy+38} Q${cx} ${cy+44} ${cx-14} ${cy+38} Z`} fill="white"/>
          <ellipse cx={cx} cy={cy} rx="16" ry="18" fill="white" fillOpacity="0.85"/>
          <path d={`M${cx-9} ${cy-5} Q${cx} ${cy-16} ${cx+9} ${cy-5} Q${cx+9} ${cy+4} ${cx} ${cy+6} Q${cx-9} ${cy+4} ${cx-9} ${cy-5} Z`} fill="white"/>
        </g>
      ))}
    </svg>,
    // 3 - flan
    <svg key={3} viewBox="0 0 200 200" fill="none" className="absolute inset-0 w-full h-full opacity-25" aria-hidden="true">
      <ellipse cx="100" cy="110" rx="65" ry="42" fill="white"/>
      <ellipse cx="100" cy="106" rx="50" ry="30" fill="white" fillOpacity="0.7"/>
      {[55,75,100,125,145].map((x,i)=><path key={i} d={`M${x} 88 Q${x+3} 106 ${x} 124`} stroke="rgba(255,255,255,.6)" strokeWidth="2"/>)}
    </svg>,
    // 4 - pan dulce
    <svg key={4} viewBox="0 0 200 200" fill="none" className="absolute inset-0 w-full h-full opacity-25" aria-hidden="true">
      {[[65,100,38,26],[108,96,34,28],[148,102,36,24],[80,132,40,26],[125,128,38,26]].map(([cx,cy,rx,ry],i)=>(
        <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="white"/>
      ))}
    </svg>,
    // 5 - quince cake
    <svg key={5} viewBox="0 0 200 280" fill="none" className="absolute inset-0 w-full h-full opacity-25" aria-hidden="true">
      <rect x="45" y="185" width="110" height="52" rx="7" fill="white"/>
      <rect x="58" y="138" width="84" height="47" rx="6" fill="white" fillOpacity="0.85"/>
      <rect x="72" y="97" width="56" height="41" rx="5" fill="white" fillOpacity="0.7"/>
      <rect x="85" y="65" width="30" height="32" rx="4" fill="white" fillOpacity="0.55"/>
      <path d="M88 60 Q100 45 112 60" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none"/>
    </svg>,
    // 6 - gift box
    <svg key={6} viewBox="0 0 200 200" fill="none" className="absolute inset-0 w-full h-full opacity-25" aria-hidden="true">
      <rect x="45" y="90" width="110" height="72" rx="7" fill="white"/>
      <rect x="45" y="90" width="110" height="20" rx="7" fill="white" fillOpacity="0.8"/>
      <rect x="92" y="75" width="16" height="36" rx="5" fill="rgba(197,151,63,0.7)"/>
      <path d="M92 76 Q100 64 108 76" stroke="rgba(197,151,63,0.8)" strokeWidth="2.5" fill="none"/>
    </svg>,
    // 7 - cake slice
    <svg key={7} viewBox="0 0 200 200" fill="none" className="absolute inset-0 w-full h-full opacity-25" aria-hidden="true">
      <path d="M100 60 L160 160 L40 160 Z" fill="white"/>
      <path d="M100 60 L160 160 L40 160 Z" stroke="white" strokeWidth="4" strokeLinejoin="round" fill="none" fillOpacity="0.5"/>
      <path d="M70 140 Q100 130 130 140" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"/>
    </svg>,
  ];
  return <>{patterns[index % patterns.length]}</>;
}

function GalleryItem({ piece, index }: { piece: (typeof pieces)[0]; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`gal-item ${piece.cls} ${piece.span}`}
      role="img"
      aria-label={piece.label}
    >
      <GalArt index={index} />
      <div className="gal-overlay">
        <p
          className="text-sm font-semibold"
          style={{ color: "white", fontFamily: "var(--font-playfair), serif" }}
        >
          {piece.label}
        </p>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const headRef = useRef<HTMLDivElement>(null);
  const headIn  = useInView(headRef, { once: true, margin: "-60px" });

  return (
    <section
      id="gallery"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--verde-800)" }}
    >
      {/* Subtle overlay texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 80%, rgba(197,151,63,0.25) 0%, transparent 40%), " +
            "radial-gradient(circle at 80% 20%, rgba(122,174,106,0.2) 0%, transparent 40%)",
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
          className="text-center mb-12"
        >
          {/* Eyebrow (white version) */}
          <div
            className="inline-flex items-center gap-3 text-base italic mb-3"
            style={{
              fontFamily: "var(--font-cormorant), serif",
              color: "var(--gold-300)",
            }}
          >
            <span className="inline-block w-8 h-px" style={{ backgroundColor: "var(--gold-300)" }} />
            A Taste of Our Work
            <span className="inline-block w-8 h-px" style={{ backgroundColor: "var(--gold-300)" }} />
          </div>
          <h2
            className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight mb-4"
            style={{
              fontFamily: "var(--font-playfair), serif",
              color: "white",
            }}
          >
            Made with Love,{" "}
            <span style={{ color: "var(--gold-300)" }}>Seen in Every Detail</span>
          </h2>
          <p
            className="text-base max-w-[44ch] mx-auto leading-relaxed"
            style={{
              fontFamily: "var(--font-lato), sans-serif",
              color: "rgba(255,255,255,0.65)",
            }}
          >
            A glimpse into our kitchen and the creations we pour our hearts into for every
            celebration, big and small.
          </p>
        </motion.div>

        {/* ── Masonry-style grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[160px] md:auto-rows-[180px] gap-3 md:gap-4">
          {pieces.map((p, i) => (
            <GalleryItem key={i} piece={p} index={i} />
          ))}
        </div>

        {/* ── Footer note ── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={headIn ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12 text-sm"
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontStyle: "italic",
            color: "rgba(255,255,255,0.5)",
          }}
        >
          Follow us on Instagram{" "}
          <a
            href="#contact"
            className="underline"
            style={{ color: "var(--gold-300)", textUnderlineOffset: "3px" }}
          >
            @verosdulce
          </a>{" "}
          for more sweet moments
        </motion.p>
      </div>
    </section>
  );
}
