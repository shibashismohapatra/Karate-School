import React from "react";

const partners = [
  { name: "Japan Karate Association", short: "JKA" },
  { name: "World Karate Federation", short: "WKF" },
  { name: "Karate India Organization", short: "KIO" },
  { name: "Sports Authority of India", short: "SAI" },
  { name: "Odisha Karate Association", short: "OKA" },
  { name: "National Sports Federation", short: "NSF" },
];

export default function PartnersStrip() {
  return (
    <section className="bg-white border-y border-gray-100 py-6 overflow-hidden">
      <div className="marquee-outer">
        <div className="marquee-track animate-marquee">
          {[...partners, ...partners].map((p, i) => (
            <div key={i} className="flex items-center gap-3 mx-12 shrink-0">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center shrink-0">
                <span className="text-cream font-sub font-bold text-xs">{p.short}</span>
              </div>
              <span className="font-sub text-base font-semibold text-gray-400 tracking-wider uppercase whitespace-nowrap">
                {p.name}
              </span>
              <span className="text-secondary mx-4 text-lg">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}