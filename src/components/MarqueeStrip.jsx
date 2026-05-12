import React from "react";

const items = [
  "JKA AFFILIATED DOJO", "SHOTOKAN KARATE", "FREE TRIAL CLASS", "ALL AGE GROUPS",
  "NATIONAL CHAMPIONS", "EST. 2005", "BHUBANESWAR, ODISHA", "BELT GRADING TWICE YEARLY",
];

export default function MarqueeStrip() {
  return (
    <div className="py-3 overflow-hidden" style={{ background: "#E53935" }}>
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center shrink-0 mx-8 font-bebas text-white tracking-[3px] text-sm whitespace-nowrap">
            {item}
            <span className="mx-8 opacity-50">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}