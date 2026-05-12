import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const points = [
  "JKA & WKF Certified Instructors",
  "Traditional Shotokan Karate System",
  "Structured Belt Progression — White to Black",
  "State & National Competition Support",
  "Flexible Batch Timings — Morning & Evening",
];

export default function AboutSection() {
  return (
<section id="about" className="py-24 px-6" style={{ background: "#0d1117" }}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT */}
        <div className="relative">
          <div className="rounded-none overflow-hidden relative" style={{ background: "#161616", border: "1px solid rgba(255,255,255,0.06)", padding: "48px 40px" }}>
            <div className="absolute -top-px left-8 w-16 h-px" style={{ background: "#E53935" }} />
            <div className="absolute -left-px top-8 w-px h-16" style={{ background: "#E53935" }} />
            <div className="absolute -bottom-px right-8 w-16 h-px" style={{ background: "#E53935" }} />
            <div className="absolute -right-px bottom-8 w-px h-16" style={{ background: "#E53935" }} />

            {/* Dojo illustration */}
            <svg viewBox="0 0 400 300" className="w-full" xmlns="http://www.w3.org/2000/svg">
              {/* Floor */}
              <rect x="0" y="240" width="400" height="60" fill="#0a0a0a"/>
              <rect x="0" y="236" width="400" height="4" fill="#E53935"/>
              {/* Sensei */}
              <g transform="translate(200,70)">
                <circle cx="0" cy="0" r="24" fill="none" stroke="#E53935" strokeWidth="2.5"/>
                <line x1="0" y1="24" x2="0" y2="110" stroke="rgba(255,255,255,0.8)" strokeWidth="4" strokeLinecap="round"/>
                <path d="M0 55 L48 35" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="3" strokeLinecap="round"/>
                <path d="M0 55 L-44 68" fill="none" stroke="#E53935" strokeWidth="3.5" strokeLinecap="round"/>
                <circle cx="-52" cy="72" r="11" fill="none" stroke="#E53935" strokeWidth="2"/>
                <rect x="-28" y="75" width="56" height="8" rx="2" fill="#111" stroke="#E53935" strokeWidth="1.5"/>
                <line x1="-8" y1="118" x2="-22" y2="165" stroke="rgba(255,255,255,0.8)" strokeWidth="3.5" strokeLinecap="round"/>
                <line x1="8" y1="118" x2="25" y2="163" stroke="rgba(255,255,255,0.8)" strokeWidth="3.5" strokeLinecap="round"/>
                <text x="0" y="-38" textAnchor="middle" fontFamily="Rajdhani,sans-serif" fontSize="10" fill="#E53935" fontWeight="700" letterSpacing="4">SENSEI</text>
              </g>
              {/* Student 1 */}
              <g transform="translate(90,90)">
                <circle cx="0" cy="0" r="18" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2"/>
                <line x1="0" y1="18" x2="0" y2="85" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeLinecap="round"/>
                <path d="M0 40 L-34 52" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M0 40 L30 28" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round"/>
                <rect x="-20" y="58" width="40" height="6" rx="2" fill="#111" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
                <line x1="-5" y1="85" x2="-15" y2="128" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round"/>
                <line x1="5" y1="85" x2="18" y2="125" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round"/>
              </g>
              {/* Student 2 */}
              <g transform="translate(320,95)">
                <circle cx="0" cy="0" r="18" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2"/>
                <line x1="0" y1="18" x2="0" y2="85" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeLinecap="round"/>
                <path d="M0 40 L35 28" fill="none" stroke="#E53935" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="43" cy="24" r="9" fill="none" stroke="#E53935" strokeWidth="1.5"/>
                <path d="M0 40 L-28 55" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round"/>
                <rect x="-20" y="58" width="40" height="6" rx="2" fill="#111" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
                <line x1="-5" y1="85" x2="-18" y2="126" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round"/>
                <line x1="5" y1="85" x2="20" y2="123" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round"/>
                <line x1="56" y1="18" x2="72" y2="14" stroke="rgba(229,57,53,0.6)" strokeWidth="2" strokeDasharray="4,3" strokeLinecap="round"/>
                <line x1="54" y1="26" x2="70" y2="24" stroke="rgba(229,57,53,0.4)" strokeWidth="1.5" strokeDasharray="4,3" strokeLinecap="round"/>
              </g>
              {/* Dojo text */}
              <text x="200" y="270" textAnchor="middle" fontFamily="serif" fontSize="13" fill="rgba(229,57,53,0.15)" letterSpacing="10">武士道道場 · BUSHIDO DOJO</text>
            </svg>

            {/* Quote */}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: "20px", paddingTop: "20px" }}>
              <p className="font-inter text-sm italic leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                "The mind is the essence of the body. Train both, and you become unbreakable."
              </p>
              <div className="flex items-center gap-2 mt-3">
                <div className="hex-clip w-7 h-7 flex items-center justify-center font-raj font-bold text-white text-xs" style={{ background: "#E53935", fontSize: "10px" }}>SS</div>
                <span className="font-raj text-[10px] tracking-[3px] uppercase" style={{ color: "rgba(255,255,255,0.3)" }}>Sensei Suresh Singh · Head Instructor</span>
              </div>
            </div>
          </div>

          {/* Stat badge */}
          <div className="absolute -bottom-5 -right-4 flex flex-col items-center text-center" style={{ background: "#E53935", padding: "16px 24px" }}>
            <span className="font-bebas text-white text-5xl leading-none">20+</span>
            <span className="font-raj text-white text-[10px] tracking-[2px] uppercase opacity-80 mt-1">Years of Excellence</span>
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <div className="sec-tag"><span>Who We Are</span></div>
          <h2 className="sec-title mb-6">CERTIFIED KARATE TRAINING FROM EXPERT SENSEIS</h2>
          <p className="font-inter text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
            Founded in 2005, Bushido Karate Academy is Odisha's premier JKA-affiliated dojo. We follow the traditional Shotokan karate system — the world's most widely practiced martial art style.
          </p>
          <p className="font-inter text-sm leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.5)" }}>
            From young children to senior adults, our structured programs build physical prowess, mental fortitude, respect, and an indomitable spirit. Every student is on a personal journey to excellence.
          </p>
          <ul className="space-y-3 mb-10">
            {points.map(p => (
              <li key={p} className="flex items-start gap-3 font-inter text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: "#E53935" }} /> {p}
              </li>
            ))}
          </ul>
          <a href="#programs" className="btn-red">Explore Programs <ArrowRight size={15} /></a>
        </div>
      </div>
    </section>
  );
}