import React, { useRef } from "react";
import { ArrowRight } from "lucide-react";

const programs = [
  { num: "01", tag: "Ages 4–12", title: "Kids Martial Arts", sessions: "3x/Week", duration: "45 Min", price: "₹2,999/mo",
    desc: "Fun, structured classes building confidence, focus and self-discipline. White to Orange belt progression.", tags: ["Kata","Coordination","Discipline"] },
  { num: "02", tag: "Ages 13–17", title: "Youth Competitive", sessions: "5x/Week", duration: "90 Min", price: "₹4,999/mo",
    desc: "Intensive kumite & kata for teen athletes targeting state and national tournaments. Championship track.", tags: ["Kumite","Competition","Strategy"] },
  { num: "03", tag: "Ages 18+", title: "Adult Black Belt", sessions: "6x/Week", duration: "90 Min", price: "₹7,999/mo",
    desc: "Our flagship 4–6 year journey to Shodan. Full Shotokan curriculum with bi-annual belt grading exams.", tags: ["Full Curriculum","Grading","Bunkai"] },
  { num: "04", tag: "All Women", title: "Women's Self-Defense", sessions: "2x/Week", duration: "60 Min", price: "₹2,499/mo",
    desc: "Practical street-ready techniques from Goshin-jutsu. Tuesdays & Saturdays. No experience required.", tags: ["Goshin-jutsu","Practical","Empowerment"] },
];

export default function ProgramsSection() {
  const ref = useRef(null);
  return (
    <section id="programs" className="py-24" style={{ background: "#0d1117" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="sec-tag"><span>Our Programs</span></div>
            <h2 className="sec-title">EXPLORE OUR<br />TRAINING PROGRAMS</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => ref.current?.scrollBy({ left: -360, behavior: "smooth" })}
              className="w-10 h-10 flex items-center justify-center font-raj font-bold text-white transition-all"
              style={{ border: "1px solid rgba(255,255,255,0.1)" }}>←</button>
            <button onClick={() => ref.current?.scrollBy({ left: 360, behavior: "smooth" })}
              className="w-10 h-10 flex items-center justify-center font-raj font-bold text-white transition-all"
              style={{ background: "#E53935" }}>→</button>
          </div>
        </div>

        <div ref={ref} className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory" style={{ scrollbarWidth: "none" }}>
          {programs.map(p => (
            <div key={p.num} className="dark-card snap-start shrink-0" style={{ minWidth: "320px", maxWidth: "320px" }}>
              {/* Card header */}
              <div className="p-6 relative overflow-hidden" style={{ background: "#111", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="absolute -top-2 -right-2 font-bebas text-9xl leading-none" style={{ color: "rgba(255,255,255,0.03)" }}>{p.num}</div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-raj text-[10px] font-bold tracking-[3px] uppercase px-3 py-1" style={{ color: "#E53935", background: "rgba(229,57,53,0.1)", border: "1px solid rgba(229,57,53,0.2)" }}>
                    {p.num} — {p.tag}
                  </span>
                </div>
                <h3 className="font-bebas text-2xl tracking-wider text-white mb-2">{p.title}</h3>
                <div className="flex gap-2 flex-wrap">
                  {p.tags.map(t => (
                    <span key={t} className="font-raj text-[9px] font-semibold tracking-[2px] uppercase px-2 py-0.5" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)" }}>{t}</span>
                  ))}
                </div>
              </div>
              {/* Card body */}
              <div className="p-6">
                <p className="font-inter text-xs leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.45)" }}>{p.desc}</p>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[[p.sessions,"Sessions"],[p.duration,"Duration"],[p.price,"Fees"]].map(([v,k]) => (
                    <div key={k} className="text-center p-3" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
                      <div className="font-raj font-bold text-white text-xs">{v}</div>
                      <div className="font-raj text-[9px] tracking-wider uppercase mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>{k}</div>
                    </div>
                  ))}
                </div>
                <a href="#contact" className="flex items-center gap-2 font-raj font-semibold text-xs tracking-[2px] uppercase transition-all hover:gap-3" style={{ color: "#E53935" }}>
                  Learn More <ArrowRight size={13} />
                </a>
              </div>
            </div>
          ))}

          {/* CTA Card */}
          <div className="snap-start shrink-0 flex flex-col items-center justify-center text-center p-10" style={{ minWidth: "260px", background: "#E53935" }}>
            <div className="font-bebas text-4xl text-white mb-3 tracking-wide">READY<br />TO BEGIN?</div>
            <p className="font-inter text-xs text-white/70 mb-6 leading-relaxed">Join 450+ warriors who've transformed their lives at Bushido Academy.</p>
            <a href="#pricing" className="font-raj font-bold text-xs tracking-[2px] uppercase px-6 py-3 bg-white" style={{ color: "#E53935" }}>View Plans</a>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {[0,1,2,3].map(i => (
            <div key={i} className={`h-0.5 rounded transition-all ${i===0?"w-8 bg-red-500":"w-2 bg-white/10"}`} style={{ background: i===0?"#E53935":undefined }} />
          ))}
        </div>
      </div>
    </section>
  );
}