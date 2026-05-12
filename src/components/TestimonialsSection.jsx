import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const tests = [
  { name: "Arjun Mehta", role: "Brown Belt · 3 Years", init: "AM", col: "rgba(229,57,53,0.15)", txt: "#E53935",
    text: "Joining Bushido was a life-changing decision. Sensei Suresh's teaching is firm yet compassionate. I went from zero fitness to winning bronze at the State Kumite Championship in 2 years. The discipline reflects in my professional life too." },
  { name: "Priya Sahu", role: "Women's Self-Defense · 1 Year", init: "PS", col: "rgba(66,165,245,0.15)", txt: "#42A5F5",
    text: "As a working woman, feeling safe is my priority. The techniques here are practical, not just theoretical. The instructors create a completely safe, supportive environment. I've recommended it to all my friends and colleagues." },
  { name: "Rohan Das", role: "Parent · Kids Program", init: "RD", col: "rgba(212,175,55,0.15)", txt: "#D4AF37",
    text: "My son (8 years) joined 18 months ago. The transformation is incredible — from a shy, unfocused boy to a confident, disciplined young martial artist. His grades improved and he absolutely LOVES coming to class every day." },
  { name: "Dr. Sunita Panda", role: "Senior Batch · 6 Months", init: "SP", col: "rgba(102,187,106,0.15)", txt: "#66BB6A",
    text: "At 58, I thought martial arts was not for me. But the senior batch is perfectly paced. My joint pain has reduced significantly, my balance improved, and I've made wonderful friends. The Senseis are extremely patient and encouraging." },
];

export default function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  const t = tests[idx];

  return (
   <section id="testimonials" className="py-24 px-6" style={{ background: "#161b22" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-2/5 shrink-0">
            <div className="sec-tag"><span>Success Stories</span></div>
            <h2 className="sec-title mb-6">WHAT OUR<br />WARRIORS SAY</h2>
            <p className="font-inter text-sm leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.4)" }}>
              Real stories from real students — hear how Bushido Academy has transformed discipline, fitness, and confidence.
            </p>
            {/* Overall rating */}
            <div className="flex items-center gap-5 mb-8">
              <div>
                <div className="font-bebas text-6xl leading-none" style={{ color: "#E53935" }}>4.9</div>
                <div className="flex gap-1 my-1">
                  {Array(5).fill(0).map((_,i) => (
                    <div key={i} className="w-3 h-3" style={{ background: "#E53935", clipPath: "polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)" }} />
                  ))}
                </div>
                <div className="font-raj text-[10px] tracking-[2px] uppercase" style={{ color: "rgba(255,255,255,0.3)" }}>380+ Reviews</div>
              </div>
              <div style={{ width: "1px", height: "60px", background: "rgba(255,255,255,0.08)" }} />
              <div>
                <div className="font-bebas text-2xl text-white">25,000+</div>
                <div className="font-raj text-[10px] tracking-[2px] uppercase" style={{ color: "rgba(255,255,255,0.3)" }}>Students Trained</div>
              </div>
            </div>
            {/* Controls */}
            <div className="flex gap-3">
              <button onClick={() => setIdx((idx-1+tests.length)%tests.length)} className="w-11 h-11 flex items-center justify-center transition" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                <ChevronLeft size={18} className="text-white" />
              </button>
              <button onClick={() => setIdx((idx+1)%tests.length)} className="w-11 h-11 flex items-center justify-center" style={{ background: "#E53935" }}>
                <ChevronRight size={18} className="text-white" />
              </button>
              <span className="font-raj text-sm self-center ml-2" style={{ color: "rgba(255,255,255,0.3)" }}>{idx+1} / {tests.length}</span>
            </div>
          </div>

          {/* Featured testimonial */}
          <div className="flex-1">
            <div className="relative p-10" style={{ background: "#161616", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="absolute -top-px left-0 w-24 h-px" style={{ background: "#E53935" }} />
              <div className="flex gap-1 mb-6">
                {Array(5).fill(0).map((_,i) => (
                  <div key={i} className="w-3.5 h-3.5" style={{ background: "#E53935", clipPath: "polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)" }} />
                ))}
              </div>
              <p className="font-inter text-base leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.6)", fontStyle: "italic" }}>
                "{t.text}"
              </p>
              <div className="flex items-center gap-4 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-raj font-bold text-sm" style={{ background: t.col, color: t.txt }}>{t.init}</div>
                <div>
                  <div className="font-raj font-bold text-white text-base">{t.name}</div>
                  <div className="font-raj text-xs tracking-wider" style={{ color: "rgba(255,255,255,0.35)" }}>{t.role}</div>
                </div>
              </div>
            </div>

            {/* Mini cards */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              {tests.filter((_,i) => i!==idx).slice(0,2).map((tt,i) => (
                <button key={i} onClick={() => setIdx(tests.indexOf(tt))} className="text-left p-4 transition-all" style={{ background: "#111", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center font-raj font-bold text-xs" style={{ background: tt.col, color: tt.txt }}>{tt.init}</div>
                    <div className="font-raj font-semibold text-white text-xs">{tt.name}</div>
                  </div>
                  <p className="font-inter text-[11px] leading-relaxed line-clamp-2" style={{ color: "rgba(255,255,255,0.35)" }}>{tt.text}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}