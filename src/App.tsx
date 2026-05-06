import { useEffect, useState } from "react";

// ─── Scroll Reveal Hook ─────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    const targets = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─── Navbar ─────────────────────────────────────────────────────────────────
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["Features", "How It Works", "Pricing", "About"];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(10,10,15,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        maxWidth: "390px",
        margin: "0 auto",
      }}
    >
      <div className="px-5 py-4 flex items-center justify-between">
        {/* Logo */}
        <span className="text-white font-bold text-xl tracking-tight">Drape</span>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Get Access glassmorphism button */}
          <button
            className="text-white text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 active:scale-95"
            style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.18)",
            }}
          >
            Get Access
          </button>

          {/* Hamburger glassmorphism button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-10 h-10 rounded-full flex flex-col items-center justify-center gap-1.5 transition-all duration-200 active:scale-95"
            style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.18)",
            }}
            aria-label="Toggle menu"
          >
            <span
              className="block w-4 bg-white rounded-full transition-all duration-300"
              style={{
                height: "1.5px",
                transform: menuOpen ? "rotate(45deg) translateY(5px)" : "none",
              }}
            />
            <span
              className="block w-4 bg-white rounded-full transition-all duration-300"
              style={{
                height: "1.5px",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-4 bg-white rounded-full transition-all duration-300"
              style={{
                height: "1.5px",
                transform: menuOpen ? "rotate(-45deg) translateY(-5px)" : "none",
              }}
            />
          </button>
        </div>
      </div>

      {/* Dropdown menu */}
      <div
        className="overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? "300px" : "0",
          opacity: menuOpen ? 1 : 0,
        }}
      >
        <div
          className="px-5 py-4 flex flex-col gap-1"
          style={{
            background: "rgba(10,10,20,0.95)",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => setMenuOpen(false)}
              className="text-left text-white/70 hover:text-white py-3 text-base font-medium transition-colors border-b"
              style={{ borderColor: "rgba(255,255,255,0.05)" }}
            >
              {link}
            </button>
          ))}
          <button
            className="white-btn w-full py-3 text-base mt-2"
            onClick={() => setMenuOpen(false)}
          >
            Get Access
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── Hero Section ────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative bg-[#0a0a0f] overflow-hidden" style={{ minHeight: "100svh" }}>
      {/* Background image */}
      <div className="absolute inset-0" style={{ top: 0, bottom: "35%" }}>
        <img
          src="/images/hero-model.jpg"
          alt="Fashion model"
          className="w-full h-full object-cover object-center"
          style={{ objectPosition: "center top" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(10,10,15,0) 50%, rgba(10,10,15,1) 100%)",
          }}
        />
      </div>

      {/* Floating badge 1 — Outfit match */}
      <div
        className="float-badge-1 absolute z-20"
        style={{ top: "20%", right: "16px" }}
      >
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-2xl"
          style={{
            background: "rgba(20,20,40,0.75)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1px solid rgba(255,255,255,0.14)",
          }}
        >
          <span style={{ fontSize: "16px" }}>✦</span>
          <span className="text-white text-xs font-medium">Outfit match: 98%</span>
        </div>
      </div>

      {/* Floating badge 2 — Wardrobe OS */}
      <div
        className="float-badge-2 absolute z-20"
        style={{ bottom: "38%", left: "16px" }}
      >
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{
            background: "rgba(20,20,40,0.75)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1px solid rgba(255,255,255,0.14)",
          }}
        >
          <span
            className="pulse-dot w-2 h-2 rounded-full"
            style={{ background: "#a78bfa", flexShrink: 0 }}
          />
          <span className="text-white text-xs font-medium">Wardrobe OS 2.0</span>
        </div>
      </div>

      {/* Hero text content */}
      <div
        className="absolute bottom-0 left-0 right-0 px-5 pb-10 pt-8 z-10"
        style={{ background: "linear-gradient(to top, #0a0a0f 70%, transparent)" }}
      >
        <h1
          className="text-white font-bold leading-tight mb-3"
          style={{ fontSize: "clamp(2rem,9vw,3.2rem)", letterSpacing: "-0.02em" }}
        >
          Your wardrobe.<br />Finally intelligent.
        </h1>
        <p className="text-white/55 text-sm leading-relaxed mb-6" style={{ maxWidth: "280px" }}>
          The premium AI stylist that digitizes your closet and curates daily looks.
        </p>

        {/* Primary CTA */}
        <button className="white-btn w-full py-4 text-base font-semibold mb-4 block">
          Scan My Wardrobe
        </button>

        {/* Secondary CTA */}
        <div className="flex justify-center">
          <button className="text-white/65 text-sm font-medium underline-link hover:text-white transition-colors">
            See how it works
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Stats / Problem Section ─────────────────────────────────────────────────
function StatsSection() {
  const stats = [
    {
      img: "/images/closet-messy.jpg",
      value: "20 min",
      desc: "Wasted every morning staring at a full closet.",
      animClass: "reveal",
      delay: "",
    },
    {
      img: "/images/shopping-woman.jpg",
      value: "80%",
      desc: "Of your wardrobe remains unworn and forgotten.",
      animClass: "reveal",
      delay: "delay-200",
    },
    {
      img: "/images/clothing-rack.jpg",
      value: "$1,700",
      desc: "Average value of unused clothing per person.",
      animClass: "reveal",
      delay: "delay-300",
    },
  ];

  return (
    <section className="bg-[#0a0a0f]">
      {stats.map((stat, i) => (
        <div
          key={i}
          className={`${stat.animClass} ${stat.delay}`}
          style={{ position: "relative" }}
        >
          {/* Full-width image */}
          <div
            className="relative overflow-hidden"
            style={{ height: "clamp(200px, 50vw, 280px)" }}
          >
            <img
              src={stat.img}
              alt={stat.value}
              className="w-full h-full object-cover"
              style={{ transform: "scale(1.05)" }}
            />
            {/* Gradient over image bottom */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 40%, rgba(10,10,15,0.9) 100%)",
              }}
            />
          </div>

          {/* Stat text */}
          <div className="px-5 py-8">
            <div
              className="text-white font-bold"
              style={{
                fontSize: "clamp(3rem, 14vw, 5.5rem)",
                lineHeight: 1,
                letterSpacing: "-0.02em",
              }}
            >
              {stat.value}
            </div>
            <p className="text-white/55 text-sm leading-relaxed mt-3" style={{ maxWidth: "260px" }}>
              {stat.desc}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}

// ─── Wardrobe Engine Section ─────────────────────────────────────────────────
function WardrobeEngineSection() {
  const cards = [
    {
      title: "Instant Digitization",
      desc: "Scan your closet in minutes. Our vision AI auto-tags brand, color, and fabric.",
      img: "/images/phone-scan.jpg",
      bg: "#1a1730",
      badge: "Vision AI",
      showScan: true,
    },
    {
      title: "Daily Outfit Engine",
      desc: "Wake up to curated looks based on weather, calendar, and mood.",
      img: "/images/phone-app.jpg",
      bg: "#141a2e",
      badge: "Smart Picks",
      showScan: false,
    },
  ];

  return (
    <section
      className="py-12 px-5"
      style={{ background: "#0f0f1a" }}
    >
      <h2
        className="reveal text-white font-bold mb-8"
        style={{ fontSize: "clamp(1.5rem,6vw,2.2rem)", letterSpacing: "-0.02em" }}
      >
        The Wardrobe Engine
      </h2>

      <div className="cards-scroll">
        <div className="flex gap-4 pb-2" style={{ minWidth: "max-content" }}>
          {cards.map((card, i) => (
            <div
              key={i}
              className={`engine-card reveal-scale ${i === 0 ? "delay-100" : "delay-300"}`}
              style={{ width: "232px", flexShrink: 0, background: card.bg }}
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ height: "176px" }}>
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
                {/* Scan overlay */}
                {card.showScan && (
                  <div className="absolute inset-0 overflow-hidden">
                    <div
                      className="scan-line absolute left-0 right-0"
                      style={{ height: "2px", background: "rgba(167,139,250,0.8)", top: "0%" }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: "rgba(109,40,217,0.06)" }}
                    />
                  </div>
                )}
                {/* Badge */}
                <span
                  className="absolute top-3 left-3 text-white text-xs px-2.5 py-1 rounded-full"
                  style={{
                    background: "rgba(109,40,217,0.8)",
                    backdropFilter: "blur(6px)",
                  }}
                >
                  {card.badge}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm mb-1.5">{card.title}</h3>
                <p className="text-white/45 text-xs leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Process Section ─────────────────────────────────────────────────────────
function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    {
      num: "1",
      title: "Scan & Sync",
      desc: "Pan your camera across your closet. Drape extracts and categorizes every piece.",
      hasImage: true,
      img: "/images/phone-app.jpg",
    },
    {
      num: "2",
      title: "Learn & Adapt",
      desc: "Swipe on generated looks. The AI learns your true personal style over time.",
      hasImage: false,
      img: null,
    },
    {
      num: "3",
      title: "Wear & Evolve",
      desc: "Get daily recommendations, track wear counts, and know when to sell or donate.",
      hasImage: false,
      img: null,
    },
  ];

  return (
    <section className="py-14 px-5" style={{ background: "#0f0f1a" }}>
      <h2
        className="reveal text-white font-bold mb-10"
        style={{ fontSize: "clamp(1.5rem,6vw,2.2rem)", letterSpacing: "-0.02em" }}
      >
        The Process
      </h2>

      <div className="relative">
        {/* Vertical timeline */}
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: "18px",
            width: "2px",
            background: "linear-gradient(to bottom, #7c3aed 0%, #4338ca 60%, transparent 100%)",
          }}
        />

        <div className="flex flex-col">
          {steps.map((step, i) => {
            const isActive = activeStep === i;
            return (
              <div
                key={i}
                className={`reveal delay-${(i + 1) * 100}`}
                style={{ display: "flex", alignItems: "flex-start", gap: "20px", marginBottom: "24px" }}
              >
                {/* Dot */}
                <div style={{ flexShrink: 0, position: "relative", zIndex: 2 }}>
                  <div
                    className="process-dot"
                    style={
                      isActive
                        ? {
                            background: "#7c3aed",
                            borderColor: "#a78bfa",
                            boxShadow: "0 0 24px rgba(124,58,237,0.7)",
                            color: "white",
                          }
                        : {}
                    }
                  >
                    {step.num}
                  </div>
                </div>

                {/* Card */}
                <div
                  className="flex-1 rounded-2xl p-5 transition-all duration-500"
                  style={{
                    background: isActive
                      ? "linear-gradient(135deg,#1e1b4b 0%,#1a1a2e 100%)"
                      : "#141420",
                    border: `1px solid ${isActive ? "rgba(124,58,237,0.45)" : "rgba(255,255,255,0.05)"}`,
                    boxShadow: isActive ? "0 0 36px rgba(109,40,217,0.18)" : "none",
                  }}
                >
                  <h3 className="text-white font-semibold text-base mb-1">{step.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>

                  {/* Image for step 1 */}
                  {step.hasImage && step.img && (
                    <div className="mt-4 rounded-xl overflow-hidden" style={{ height: "200px" }}>
                      <img
                        src={step.img}
                        alt={step.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Animated progress bar */}
                  {isActive && (
                    <div
                      className="mt-4 rounded-full overflow-hidden"
                      style={{ height: "2px", background: "rgba(124,58,237,0.2)" }}
                    >
                      <div
                        className="h-full rounded-full progress-bar"
                        style={{ background: "#7c3aed" }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Virtual Fitting Section ─────────────────────────────────────────────────
function VirtualFittingSection() {
  return (
    <section className="relative bg-[#0a0a0f] overflow-hidden">
      {/* Main image */}
      <div className="relative" style={{ height: "65vh", minHeight: "380px" }}>
        <img
          src="/images/virtual-fitting.jpg"
          alt="Virtual fitting model"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center top" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 30%, rgba(10,10,15,1) 100%)",
          }}
        />

        {/* Silk Blouse Added tag */}
        <div
          className="reveal absolute"
          style={{ top: "20px", right: "16px", zIndex: 10 }}
        >
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-2xl"
            style={{
              background: "rgba(20,20,35,0.75)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.15)",
              fontSize: "12px",
              color: "white",
            }}
          >
            <span style={{ color: "#4ade80" }}>✓</span>
            <span>Silk Blouse Added</span>
          </div>
        </div>

        {/* Swap Trousers tag */}
        <div
          className="float-badge-1 absolute"
          style={{ top: "68px", left: "16px", zIndex: 10 }}
        >
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-2xl"
            style={{
              background: "rgba(20,20,35,0.75)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.15)",
              fontSize: "12px",
              color: "white",
            }}
          >
            <span>⟳</span>
            <span>Swap Trousers</span>
          </div>
        </div>
      </div>

      {/* Virtual Fitting feature card */}
      <div className="px-5 pb-12 -mt-6 relative z-10">
        <div
          className="reveal rounded-2xl p-5"
          style={{
            background: "rgba(20,20,40,0.85)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <span style={{ fontSize: "18px" }}>✦</span>
            <h3 className="text-white font-semibold text-base">Virtual Fitting</h3>
          </div>
          <ul className="flex flex-col gap-3">
            {[
              "Preview combinations instantly",
              "Accurate drape & physics",
              "One-tap accessory swap",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-2.5 text-white/70 text-sm"
              >
                <span
                  className="flex-shrink-0 w-1.5 h-1.5 rounded-full"
                  style={{ background: "#a78bfa" }}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ─── Reviews Section ─────────────────────────────────────────────────────────
function ReviewsSection() {
  const reviews = [
    {
      stars: 4,
      text: `"It completely eliminated my morning decision fatigue. The AI puts together combinations I never would have thought of."`,
      name: "Sarah J.",
      role: "Creative Director",
      avatar: "/images/avatar-sarah.jpg",
    },
    {
      stars: 5,
      text: `"Like having a personal stylist in my pocket. I've rediscovered clothing I forgot I owned. Finally wearing everything."`,
      name: "Marcus T.",
      role: "Fashion Editor",
      avatar: "/images/avatar-marcus.jpg",
    },
  ];

  return (
    <section className="py-14 px-5" style={{ background: "#0a0a0f" }}>
      <h2
        className="reveal text-white font-bold mb-8"
        style={{ fontSize: "clamp(1.5rem,6vw,2.2rem)", letterSpacing: "-0.02em" }}
      >
        Members
      </h2>

      <div className="cards-scroll">
        <div className="flex gap-4 pb-2" style={{ minWidth: "max-content" }}>
          {reviews.map((review, i) => (
            <div
              key={i}
              className={`review-card reveal-scale ${i === 0 ? "delay-100" : "delay-300"}`}
              style={{ width: "256px", flexShrink: 0 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, si) => (
                  <span
                    key={si}
                    className="text-sm"
                    style={{ color: si < review.stars ? "#d4af37" : "rgba(255,255,255,0.15)" }}
                  >
                    ★
                  </span>
                ))}
              </div>
              {/* Quote */}
              <p className="text-white/80 text-xs leading-relaxed mb-5">{review.text}</p>
              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="rounded-full object-cover"
                  style={{ width: "36px", height: "36px", border: "1px solid rgba(255,255,255,0.2)" }}
                />
                <div>
                  <p className="text-white text-sm font-medium">{review.name}</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section ─────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="px-5 pb-14" style={{ background: "#0a0a0f" }}>
      <div
        className="reveal rounded-3xl px-6 py-12 text-center"
        style={{
          background: "#141420",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <h2
          className="text-white font-bold mb-3 leading-snug"
          style={{ fontSize: "clamp(1.5rem,6vw,2rem)", letterSpacing: "-0.02em" }}
        >
          Your wardrobe is<br />waiting.
        </h2>
        <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.45)" }}>
          Join 10,000+ members elevating their daily style.
        </p>
        <button className="white-btn w-full py-4 text-base font-semibold mb-4 block">
          Download Drape
        </button>
        <button className="text-sm underline-link hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.5)" }}>
          View Membership Plans
        </button>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  const links = ["About Us", "Privacy Policy", "Terms of Service", "Contact"];

  return (
    <footer
      className="py-10 px-5 text-center"
      style={{
        background: "#0a0a0f",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <p className="text-white font-bold text-xl mb-7" style={{ letterSpacing: "-0.02em" }}>
        Drape
      </p>
      <div className="flex flex-col items-center gap-4 mb-8">
        {links.map((link) => (
          <button
            key={link}
            className="text-sm underline-link hover:text-white transition-colors"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            {link}
          </button>
        ))}
      </div>
      <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "11px" }}>
        © 2024 Drape AI. All rights reserved.
      </p>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  useScrollReveal();

  return (
    <div
      style={{
        background: "#0a0a0f",
        minHeight: "100vh",
        maxWidth: "390px",
        margin: "0 auto",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <WardrobeEngineSection />
        <ProcessSection />
        <VirtualFittingSection />
        <ReviewsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
