import React, { useState } from "react";

const photos = [
  { label: "Kihon Drills — Beginner Batch",        emoji: "🥋", span: "" },
  { label: "Sensei demonstrating Gyaku-zuki",       emoji: "👊", span: "" },
  { label: "Blue Belt Kumite Practice",             emoji: "⚔️", span: "" },
  { label: "Annual Belt Grading Ceremony 2025",     emoji: "🎌", span: "col-span-2" },
  { label: "Kids Kata Competition — State Level",   emoji: "🏅", span: "" },
];

export default function GallerySection() {
  const [hov, setHov] = useState(null);
  return (
   <section id="gallery" className="py-24 px-6" style={{ background: "#0d1117" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="sec-tag"><span>Photo Gallery</span></div>
            <h2 className="sec-title">TRAINING MOMENTS —<br />DISCIPLINE & STRENGTH</h2>
          </div>
          <p className="font-inter text-sm max-w-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>
            Snapshots from our dojo — real students, real training, real transformation.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {photos.slice(0,3).map((p,i) => (
            <div key={i} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}
              className="relative overflow-hidden cursor-pointer" style={{ aspectRatio: "4/3", background: "#161616", border: "1px solid rgba(255,255,255,0.04)" }}>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-6xl mb-2 transition-transform duration-300 group-hover:scale-110" style={{ transform: hov===i?"scale(1.15)":"scale(1)" }}>{p.emoji}</div>
                <div className="font-raj text-[10px] tracking-[3px] uppercase" style={{ color: "rgba(255,255,255,0.2)" }}>Dojo Photo</div>
              </div>
              <div className="absolute inset-0 flex items-end p-4 transition-opacity duration-300" style={{ background: "linear-gradient(to top, rgba(229,57,53,0.85), transparent)", opacity: hov===i?1:0 }}>
                <p className="font-raj font-semibold text-white text-sm tracking-wide uppercase">{p.label}</p>
              </div>
            </div>
          ))}
          {photos.slice(3).map((p,i) => (
            <div key={i+3} onMouseEnter={() => setHov(i+3)} onMouseLeave={() => setHov(null)}
              className={`relative overflow-hidden cursor-pointer ${p.span}`}
              style={{ aspectRatio: p.span?"21/9":"4/3", background: "#161616", border: "1px solid rgba(255,255,255,0.04)" }}>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-7xl mb-2" style={{ transform: hov===i+3?"scale(1.1)":"scale(1)", transition: "transform 0.3s" }}>{p.emoji}</div>
                <div className="font-raj text-[10px] tracking-[3px] uppercase" style={{ color: "rgba(255,255,255,0.2)" }}>Dojo Photo</div>
              </div>
              <div className="absolute inset-0 flex items-end p-4 transition-opacity duration-300" style={{ background: "linear-gradient(to top, rgba(229,57,53,0.85), transparent)", opacity: hov===i+3?1:0 }}>
                <p className="font-raj font-semibold text-white text-sm tracking-wide uppercase">{p.label}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center font-inter text-xs mt-5" style={{ color: "rgba(255,255,255,0.2)" }}>
          Replace emoji divs with <code style={{ color: "rgba(229,57,53,0.7)" }}>&lt;img src="..." className="w-full h-full object-cover" /&gt;</code> for real dojo photos
        </p>
      </div>
    </section>
  );
}