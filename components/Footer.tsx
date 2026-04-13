"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/* ── Social icon proxies ── */
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5.5" stroke="currentColor" strokeWidth="1.7"/>
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.7"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
    </svg>
  );
}
function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="1.7"/>
      <path d="M2 7l10 8 10-8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
      <path d="M5 4h4l2 4-2.5 1.5c1.1 2.2 2.8 3.9 5 5L15 12l4 2v4a2 2 0 01-2 2C8 20 4 12 4 6a2 2 0 012-2h-.01z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
    </svg>
  );
}

const contact = [
  { icon: <EmailIcon />,   label: "Email Us",       value: "hello@verosdulce.com",   href: "mailto:hello@verosdulce.com" },
  { icon: <PhoneIcon />,   label: "Call or Text",   value: "(555) 012-3456",          href: "tel:+15550123456" },
  { icon: <InstagramIcon />, label: "Instagram",    value: "@verosdulce",             href: "#" },
];

export default function Footer() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail]         = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  const navLinks = [
    { label: "Home",          href: "#home"         },
    { label: "Our Story",     href: "#about"        },
    { label: "Menu",          href: "#menu"         },
    { label: "Gallery",       href: "#gallery"      },
    { label: "Testimonials",  href: "#testimonials" },
    { label: "Order",         href: "#order"        },
  ];

  return (
    <>
      {/* ── Contact Section ── */}
      <section
        id="contact"
        ref={ref}
        className="section-pad relative overflow-hidden"
        style={{ backgroundColor: "var(--verde-50)" }}
      >
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(197,151,63,0.10) 0%, transparent 70%)",
            transform: "translate(30%,-30%)",
          }}
          aria-hidden="true"
        />

        <div className="container-dulce relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-20 items-start">

            {/* ── Left: Info ── */}
            <div className="flex flex-col gap-8">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7 }}
              >
                <span className="section-eyebrow">Get in Touch</span>
                <h2 className="section-title mt-1 mb-4">
                  We&apos;d Love to Hear
                  <br />
                  <span style={{ color: "var(--verde-600)" }}>from You</span>
                </h2>
                <p
                  className="text-base leading-relaxed max-w-[46ch]"
                  style={{
                    fontFamily: "var(--font-lato), sans-serif",
                    color: "var(--text-muted)",
                  }}
                >
                  Whether you have a question, need a quote, or are ready to place your
                  order, we are here and happy to help. Reach out through any of the
                  channels below and we will respond promptly.
                </p>
              </motion.div>

              <div className="flex flex-col gap-4">
                {contact.map((c, i) => (
                  <motion.a
                    key={c.label}
                    href={c.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-300"
                    style={{
                      backgroundColor: "white",
                      boxShadow: "0 2px 16px rgba(45,106,53,0.07)",
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow =
                        "0 8px 32px rgba(45,106,53,0.16)";
                      (e.currentTarget as HTMLElement).style.transform = "translateX(4px)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow =
                        "0 2px 16px rgba(45,106,53,0.07)";
                      (e.currentTarget as HTMLElement).style.transform = "none";
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        backgroundColor: "var(--verde-50)",
                        color: "var(--verde-600)",
                      }}
                    >
                      {c.icon}
                    </div>
                    <div>
                      <p
                        className="text-xs mb-0.5"
                        style={{
                          fontFamily: "var(--font-lato), sans-serif",
                          color: "var(--text-muted)",
                        }}
                      >
                        {c.label}
                      </p>
                      <p
                        className="text-sm font-semibold"
                        style={{
                          fontFamily: "var(--font-lato), sans-serif",
                          color: "var(--text-headline)",
                        }}
                      >
                        {c.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Social links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="flex items-center gap-3"
              >
                {[
                  { icon: <InstagramIcon />, href: "#", label: "Instagram" },
                  { icon: <FacebookIcon />, href: "#", label: "Facebook" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                    style={{
                      backgroundColor: "var(--verde-600)",
                      color: "white",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.backgroundColor = "var(--verde-700)";
                      (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.backgroundColor = "var(--verde-600)";
                      (e.currentTarget as HTMLElement).style.transform = "none";
                    }}
                  >
                    {s.icon}
                  </a>
                ))}
              </motion.div>
            </div>

            {/* ── Right: Order Form ── */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.25 }}
              className="rounded-3xl p-7 md:p-9"
              style={{
                backgroundColor: "white",
                boxShadow: "0 6px 40px rgba(45,106,53,0.12)",
              }}
            >
              {!submitted ? (
                <>
                  <h3
                    className="text-xl font-semibold mb-1"
                    style={{
                      fontFamily: "var(--font-playfair), serif",
                      color: "var(--text-headline)",
                    }}
                  >
                    Send Us a Message
                  </h3>
                  <p
                    className="text-sm mb-6"
                    style={{
                      fontFamily: "var(--font-lato), sans-serif",
                      color: "var(--text-muted)",
                    }}
                  >
                    Tell us about your order or event and we will be in touch.
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="flex flex-col gap-4"
                  >
                    {[
                      { id: "name",    label: "Your Name",   type: "text",  placeholder: "e.g. Maria Gonzalez" },
                      { id: "email",   label: "Email Address", type: "email", placeholder: "you@example.com" },
                      { id: "phone",   label: "Phone (Optional)", type: "tel",   placeholder: "(555) 000-0000" },
                    ].map((f) => (
                      <div key={f.id} className="flex flex-col gap-1.5">
                        <label
                          htmlFor={f.id}
                          className="text-xs font-semibold tracking-wide"
                          style={{
                            fontFamily: "var(--font-lato), sans-serif",
                            color: "var(--text-body)",
                          }}
                        >
                          {f.label}
                        </label>
                        <input
                          id={f.id}
                          type={f.type}
                          placeholder={f.placeholder}
                          required={f.id !== "phone"}
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                          style={{
                            border: "1.5px solid var(--border-soft)",
                            fontFamily: "var(--font-lato), sans-serif",
                            color: "var(--text-body)",
                            backgroundColor: "var(--verde-25)",
                          }}
                          onFocus={(e) => {
                            (e.target as HTMLInputElement).style.borderColor = "var(--verde-400)";
                            (e.target as HTMLInputElement).style.boxShadow =
                              "0 0 0 3px rgba(45,106,53,0.08)";
                          }}
                          onBlur={(e) => {
                            (e.target as HTMLInputElement).style.borderColor = "var(--border-soft)";
                            (e.target as HTMLInputElement).style.boxShadow = "none";
                          }}
                        />
                      </div>
                    ))}

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="message"
                        className="text-xs font-semibold tracking-wide"
                        style={{
                          fontFamily: "var(--font-lato), sans-serif",
                          color: "var(--text-body)",
                        }}
                      >
                        Tell Us About Your Order
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder="What are you celebrating? What desserts interest you? Any details about quantities, themes, or dates..."
                        required
                        className="w-full px-4 py-3 rounded-xl text-sm resize-none outline-none transition-all duration-200"
                        style={{
                          border: "1.5px solid var(--border-soft)",
                          fontFamily: "var(--font-lato), sans-serif",
                          color: "var(--text-body)",
                          backgroundColor: "var(--verde-25)",
                        }}
                        onFocus={(e) => {
                          (e.target as HTMLTextAreaElement).style.borderColor = "var(--verde-400)";
                          (e.target as HTMLTextAreaElement).style.boxShadow =
                            "0 0 0 3px rgba(45,106,53,0.08)";
                        }}
                        onBlur={(e) => {
                          (e.target as HTMLTextAreaElement).style.borderColor =
                            "var(--border-soft)";
                          (e.target as HTMLTextAreaElement).style.boxShadow = "none";
                        }}
                      />
                    </div>

                    <button type="submit" className="btn-primary justify-center mt-2">
                      Send My Inquiry
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-8 flex flex-col items-center gap-4">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "var(--verde-50)" }}
                  >
                    <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8" aria-hidden="true">
                      <circle cx="16" cy="16" r="14" stroke="var(--verde-500)" strokeWidth="1.5" fill="none"/>
                      <path d="M9 16l5 5 8-9" stroke="var(--verde-500)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3
                    className="text-xl font-semibold"
                    style={{
                      fontFamily: "var(--font-playfair), serif",
                      color: "var(--text-headline)",
                    }}
                  >
                    Message Received!
                  </h3>
                  <p
                    className="text-sm max-w-[36ch] leading-relaxed"
                    style={{
                      fontFamily: "var(--font-lato), sans-serif",
                      color: "var(--text-muted)",
                    }}
                  >
                    Thank you for reaching out. We will get back to you within 24 hours.
                    We are so excited to create something wonderful for you.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Footer Bar ── */}
      <footer
        className="py-14 relative overflow-hidden"
        style={{ backgroundColor: "var(--verde-900)" }}
        aria-label="Site footer"
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(197,151,63,0.3) 0%, transparent 40%), " +
              "radial-gradient(circle at 80% 50%, rgba(122,174,106,0.2) 0%, transparent 40%)",
          }}
          aria-hidden="true"
        />

        <div className="container-dulce relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">

            {/* Brand block */}
            <div className="flex flex-col gap-4">
              <div>
                <p
                  className="text-2xl font-semibold"
                  style={{
                    fontFamily: "var(--font-playfair), serif",
                    color: "white",
                  }}
                >
                  Vero&apos;s
                </p>
                <p
                  className="text-sm italic tracking-widest"
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    color: "var(--gold-300)",
                  }}
                >
                  Dulce Delicacies
                </p>
              </div>
              <p
                className="text-sm leading-relaxed max-w-[36ch]"
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                Handcrafted desserts made with wholesome ingredients, family recipes,
                and a heart full of love. Family-owned and faith-inspired.
              </p>
              <div className="flex gap-3">
                {[
                  { icon: <InstagramIcon />, href: "#", label: "Instagram" },
                  { icon: <FacebookIcon />,  href: "#", label: "Facebook"  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.08)",
                      color: "rgba(255,255,255,0.7)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.backgroundColor =
                        "rgba(255,255,255,0.16)";
                      (e.currentTarget as HTMLElement).style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.backgroundColor =
                        "rgba(255,255,255,0.08)";
                      (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.7)";
                    }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <p
                className="text-xs font-semibold tracking-[0.15em] uppercase mb-5"
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  color: "rgba(255,255,255,0.35)",
                }}
              >
                Navigate
              </p>
              <ul className="flex flex-col gap-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm transition-colors duration-200"
                      style={{
                        fontFamily: "var(--font-lato), sans-serif",
                        color: "rgba(255,255,255,0.6)",
                        textDecoration: "none",
                      }}
                      onMouseEnter={(e) =>
                        ((e.target as HTMLElement).style.color = "white")
                      }
                      onMouseLeave={(e) =>
                        ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.6)")
                      }
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <p
                className="text-xs font-semibold tracking-[0.15em] uppercase mb-5"
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  color: "rgba(255,255,255,0.35)",
                }}
              >
                Stay Sweet
              </p>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                Join our little community for seasonal specials, new creations, and sweet
                surprises delivered to your inbox.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setEmail("");
                }}
                className="flex gap-2"
              >
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2.5 text-sm rounded-full outline-none"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    color: "white",
                    fontFamily: "var(--font-lato), sans-serif",
                  }}
                  onFocus={(e) => {
                    (e.target as HTMLInputElement).style.borderColor =
                      "rgba(197,151,63,0.6)";
                  }}
                  onBlur={(e) => {
                    (e.target as HTMLInputElement).style.borderColor =
                      "rgba(255,255,255,0.14)";
                  }}
                  required
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
                  style={{
                    backgroundColor: "var(--gold-500)",
                    color: "white",
                    fontFamily: "var(--font-lato), sans-serif",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      "var(--gold-600)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      "var(--gold-500)";
                  }}
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* ── Bottom bar ── */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-12 pt-8"
            style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
          >
            <p
              className="text-xs text-center sm:text-left"
              style={{
                fontFamily: "var(--font-lato), sans-serif",
                color: "rgba(255,255,255,0.35)",
              }}
            >
              &copy; {new Date().getFullYear()} Vero&apos;s Dulce Delicacies. All rights reserved.
            </p>
            <p
              className="text-xs italic"
              style={{
                fontFamily: "var(--font-cormorant), serif",
                color: "rgba(197,151,63,0.5)",
              }}
            >
              Made with love, served with joy.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
