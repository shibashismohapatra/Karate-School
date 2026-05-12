import React, { useEffect, useState } from "react";
import { ArrowRight, Phone, ChevronDown } from "lucide-react";

// Real karate fighter images from Unsplash (free, no API needed)
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=900&q=85&fit=crop&crop=center",
  "https://thumbs.dreamstime.com/b/kung-fu-fighter-practising-sunset-12156990.jpg",
  "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=900&q=85&fit=crop&crop=top",
];

export default function HeroSection() {
  const [imgIndex, setImgIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [counts, setCounts] = useState({ s: 0, y: 0, b: 0 });

  // Auto-cycle background image
  useEffect(() => {
    const id = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setImgIndex((i) => (i + 1) % HERO_IMAGES.length);
        setFade(true);
      }, 600);
    }, 5000);https://www.dreamstime.com/about-stock-image-licenses
    return () => clearInterval(id);
  }, []);

  // Count-up on mount
  useEffect(() => {
    const targets = { s: 450, y: 20, b: 28 };
    let step = 0;
    const id = setInterval(() => {
      step++;
      const p = Math.min(step / 80, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setCounts({
        s: Math.floor(e * targets.s),
        y: Math.floor(e * targets.y),
        b: Math.floor(e * targets.b),
      });
      if (step >= 80) clearInterval(id);
    }, 25);
    return () => clearInterval(id);
  }, []);

  const marqueeItems = [
    "JKA AFFILIATED DOJO", "SHOTOKAN KARATE", "3 FREE TRIAL CLASSES",
    "ALL AGE GROUPS", "NATIONAL CHAMPIONS", "EST. 2005 BHUBANESWAR",
    "BELT GRADING TWICE YEARLY", "500+ STUDENTS TRAINED",
  ];

  return (
    <section
      id="home"
      style={{
        background: "#0d1117",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.018) 1px,transparent 1px)," +
            "linear-gradient(90deg,rgba(255,255,255,0.018) 1px,transparent 1px)",
          backgroundSize: "70px 70px",
          zIndex: 1,
        }}
      />

      {/* Main hero grid */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* ── LEFT PANEL ── */}
        <div
          style={{
            padding: "clamp(40px,5vw,70px) clamp(30px,4vw,60px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Left red accent bar */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: "15%",
              bottom: "15%",
              width: "3px",
              background: "#C8102E",
            }}
          />

          {/* Live enrollment badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "7px 18px",
              marginBottom: "30px",
              border: "1px solid rgba(200,16,46,0.35)",
              background: "rgba(200,16,46,0.07)",
              width: "fit-content",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                background: "#C8102E",
                borderRadius: "50%",
                flexShrink: 0,
                animation: "heroPing 1.5s ease-in-out infinite",
              }}
            />
            <span
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "3px",
                color: "#EF5350",
                textTransform: "uppercase",
              }}
            >
              Now Enrolling — Summer Batch 2026
            </span>
          </div>

          {/* Hero headline */}
          <h1
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              lineHeight: "0.88",
              letterSpacing: "2px",
              marginBottom: "26px",
            }}
          >
            <span
              style={{
                display: "block",
                fontSize: "clamp(60px, 7.5vw, 100px)",
                color: "rgba(255,255,255,0.95)",
              }}
            >
              FIDELSYA
            </span>
            <span
              style={{
                display: "block",
                fontSize: "clamp(60px, 7.5vw, 100px)",
                color: "#C8102E",
              }}
            >
              TECHNOLOGY
            </span>
            <span
              style={{
                display: "block",
                fontSize: "clamp(60px, 7.5vw, 100px)",
                WebkitTextStroke: "1.5px rgba(255,255,255,0.18)",
                color: "transparent",
              }}
            >
              WARRIOR
            </span>
          </h1>

          {/* Sub description */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "15px",
              lineHeight: "1.8",
              color: "rgba(255,255,255,0.48)",
              maxWidth: "430px",
              marginBottom: "36px",
              fontWeight: 300,
            }}
          >
            Train under{" "}
            <strong style={{ color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>
              JKA-certified Senseis
            </strong>{" "}
            with 20+ years of championship experience. Authentic{" "}
            <strong style={{ color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>
              Shotokan Karate
            </strong>{" "}
            for all ages — building discipline, strength, and an indomitable spirit since 2005.
          </p>

          {/* Feature pills */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "32px",
            }}
          >
            {["Free Uniform", "3 Trial Classes", "All Age Groups", "Flexible Batches"].map((f) => (
              <span
                key={f}
                style={{
                  fontFamily: "'Rajdhani', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.55)",
                  padding: "5px 12px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                ✓ {f}
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "44px" }}>
            <a
              href="#programs"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#C8102E",
                color: "#fff",
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                padding: "15px 34px",
                textDecoration: "none",
                transition: "all 0.25s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#a50d26"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#C8102E"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              Start Training <ArrowRight size={16} />
            </a>

            <a
              href="tel:+919876543210"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                background: "transparent",
                color: "rgba(255,255,255,0.8)",
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                padding: "14px 22px",
                border: "1px solid rgba(255,255,255,0.14)",
                textDecoration: "none",
                transition: "all 0.25s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C8102E"; e.currentTarget.style.color = "#EF5350"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)"; e.currentTarget.style.color = "rgba(255,255,255,0.8)"; }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  background: "rgba(200,16,46,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Phone size={14} style={{ color: "#EF5350" }} />
              </div>
              <span>
                <span
                  style={{
                    display: "block",
                    fontFamily: "'Rajdhani', sans-serif",
                    fontSize: "9px",
                    letterSpacing: "3px",
                    color: "rgba(255,255,255,0.3)",
                    textTransform: "uppercase",
                    lineHeight: 1,
                  }}
                >
                  CALL NOW
                </span>
                <span style={{ fontWeight: 700, fontSize: "14px" }}>+91 98765 43210</span>
              </span>
            </a>
          </div>

          {/* Animated stats */}
          <div
            style={{
              display: "flex",
              gap: "32px",
              paddingTop: "28px",
              borderTop: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            {[
              { n: `${counts.s}+`, l: "Active Students" },
              { n: `${counts.y}+`, l: "Years Excellence" },
              { n: counts.b, l: "Black Belts / yr" },
              { n: "4.9★", l: "Google Rating" },
            ].map(({ n, l }) => (
              <div key={l}>
                <div
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "36px",
                    color: "#C8102E",
                    lineHeight: 1,
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontFamily: "'Rajdhani', sans-serif",
                    fontSize: "9px",
                    fontWeight: 600,
                    letterSpacing: "2px",
                    color: "rgba(255,255,255,0.28)",
                    textTransform: "uppercase",
                    marginTop: "4px",
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT PANEL — Real Photo ── */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          {/* Actual photo with crossfade */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${HERO_IMAGES[imgIndex]})`,
              backgroundSize: "cover",
              backgroundPosition: "center top",
              opacity: fade ? 1 : 0,
              transition: "opacity 0.6s ease",
            }}
          />

          {/* Overlay gradients */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, #0d1117 0%, rgba(13,17,23,0.45) 25%, rgba(13,17,23,0.05) 60%, rgba(13,17,23,0.35) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "140px",
              background: "linear-gradient(to top, #0d1117, transparent)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "80px",
              background: "linear-gradient(to bottom, rgba(13,17,23,0.5), transparent)",
            }}
          />

          {/* Image dot indicators */}
          <div
            style={{
              position: "absolute",
              bottom: "150px",
              right: "24px",
              display: "flex",
              gap: "6px",
              zIndex: 5,
            }}
          >
            {HERO_IMAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => { setFade(false); setTimeout(() => { setImgIndex(i); setFade(true); }, 300); }}
                style={{
                  width: i === imgIndex ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: i === imgIndex ? "#C8102E" : "rgba(255,255,255,0.25)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0,
                }}
              />
            ))}
          </div>

          {/* Floating info badges on photo */}
          {[
            {
              pos: { top: "44px", right: "28px" },
              delay: "0s",
              label: "AFFILIATION",
              value: "JKA Certified",
              sub: "Japan Karate Association",
            },
            {
              pos: { top: "168px", right: "28px" },
              delay: "1s",
              label: "ESTABLISHED",
              value: "Since 2005",
              sub: "Bhubaneswar, Odisha",
            },
            {
              pos: { bottom: "160px", right: "28px" },
              delay: "2s",
              label: "GOOGLE RATING",
              value: "4.9 / 5 ★",
              sub: "380+ verified reviews",
            },
          ].map(({ pos, delay, label, value, sub }) => (
            <div
              key={label}
              style={{
                position: "absolute",
                ...pos,
                background: "rgba(13,17,23,0.88)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderLeft: "2px solid #C8102E",
                padding: "11px 16px",
                zIndex: 5,
                animation: `heroBadge 4s ${delay} ease-in-out infinite alternate`,
                backdropFilter: "blur(6px)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Rajdhani', sans-serif",
                  fontSize: "9px",
                  fontWeight: 700,
                  letterSpacing: "3px",
                  color: "rgba(255,255,255,0.3)",
                  textTransform: "uppercase",
                  marginBottom: "3px",
                }}
              >
                {label}
              </div>
              <div
                style={{
                  fontFamily: "'Rajdhani', sans-serif",
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#fff",
                  lineHeight: 1.2,
                }}
              >
                {value}
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "11px",
                  color: "#EF5350",
                  marginTop: "2px",
                }}
              >
                {sub}
              </div>
            </div>
          ))}

          {/* Achievement ribbon bottom */}
          <div
            style={{
              position: "absolute",
              bottom: "40px",
              left: "24px",
              right: "24px",
              background: "rgba(13,17,23,0.85)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderLeft: "3px solid #C8102E",
              padding: "12px 18px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              backdropFilter: "blur(6px)",
              zIndex: 5,
            }}
          >
            <div style={{ fontSize: "24px" }}>🏆</div>
            <div>
              <div
                style={{
                  fontFamily: "'Rajdhani', sans-serif",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "1px",
                }}
              >
                Odisha's #1 Ranked Karate Academy
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.4)",
                  marginTop: "2px",
                }}
              >
                12 National Champions · 3 State Championship Titles · 450+ Active Students
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Red marquee strip ── */}
      <div
        style={{
          background: "#C8102E",
          padding: "10px 0",
          overflow: "hidden",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            animation: "heroMarquee 22s linear infinite",
            whiteSpace: "nowrap",
          }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "13px",
                letterSpacing: "3px",
                color: "rgba(255,255,255,0.92)",
                padding: "0 28px",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                gap: "28px",
              }}
            >
              {item}
              <span style={{ opacity: 0.35, fontSize: "5px" }}>●</span>
            </span>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div
        style={{
          position: "absolute",
          bottom: "70px",
          left: "clamp(30px,4vw,60px)",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: "1px",
            height: "40px",
            background: "rgba(255,255,255,0.15)",
            animation: "heroScrollLine 2s ease-in-out infinite",
          }}
        />
        <span
          style={{
            fontFamily: "'Rajdhani', sans-serif",
            fontSize: "9px",
            fontWeight: 600,
            letterSpacing: "4px",
            color: "rgba(255,255,255,0.2)",
            textTransform: "uppercase",
            writingMode: "vertical-rl",
          }}
        >
          SCROLL
        </span>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes heroPing {
          0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(200,16,46,0.5)}
          50%{opacity:0.4;box-shadow:0 0 0 5px rgba(200,16,46,0)}
        }
        @keyframes heroMarquee {
          from{transform:translateX(0)}
          to{transform:translateX(-50%)}
        }
        @keyframes heroBadge {
          0%{transform:translateY(0px)}
          100%{transform:translateY(-9px)}
        }
        @keyframes heroScrollLine {
          0%,100%{transform:scaleY(1);opacity:0.3}
          50%{transform:scaleY(1.4);opacity:0.15}
        }
      `}</style>
    </section>
  );
}