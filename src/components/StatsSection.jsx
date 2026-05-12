import React from "react";

const stats = [
  { n: "450+", l: "Active Students", i: "👥" },
  { n: "20+",  l: "Years of Excellence", i: "🏅" },
  { n: "28",   l: "Black Belts/Year", i: "🥋" },
  { n: "12",   l: "National Champions", i: "🏆" },
  { n: "3",    l: "State Championship Titles", i: "🎌" },
  { n: "4.9★", l: "Google Rating", i: "⭐" },
];

export default function StatsSection() {
  return (
   <section className="py-20 px-6" style={{ background: "#161b22", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="sec-tag justify-center"><span>By The Numbers</span></div>
          <h2 className="sec-title">TWO DECADES OF<br />PROVEN EXCELLENCE</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map(s => (
            <div key={s.l} className="text-center group">
              <div className="text-3xl mb-3">{s.i}</div>
              <div className="font-bebas text-5xl leading-none mb-2" style={{ color: "#E53935" }}>{s.n}</div>
              <div className="font-raj text-[10px] tracking-[2px] uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}