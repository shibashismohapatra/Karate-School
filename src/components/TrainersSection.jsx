import React from "react";
import { Linkedin, Instagram } from "lucide-react";

const trainers = [
  { name: "Sensei Suresh Kumar Singh", role: "Chief Instructor & Founder", belt: "6th Dan Black Belt", exp: "22 Years", init: "SS",
    achv: ["National Karate Champion 2003","JKA India Certified","Former Indian Team Coach"] },
  { name: "Sensei Priya Mohanty", role: "Women's Program Head", belt: "4th Dan Black Belt", exp: "14 Years", init: "PM",
    achv: ["2× State Women's Champion","WKF Referee License","Goshin-jutsu Specialist"] },
  { name: "Sensei Arjun Patel", role: "Youth & Competition Coach", belt: "3rd Dan Black Belt", exp: "10 Years", init: "AP",
    achv: ["National University Gold 2019","Certified Sports Nutritionist","Kumite Specialist"] },
];

export default function TrainersSection() {
  return (
    <section id="trainers" className="py-24 px-6" style={{ background: "#0d1117" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="sec-tag justify-center"><span>Our Trainers</span></div>
          <h2 className="sec-title">MEET OUR EXPERT<br />KARATE INSTRUCTORS</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {trainers.map(t => (
            <div key={t.name} className="dark-card overflow-hidden group">
              {/* Photo area */}
              <div className="relative flex items-center justify-center py-16" style={{ background: "#111", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="absolute inset-0 grid-bg opacity-50" />
                <div className="w-28 h-28 rounded-full flex items-center justify-center font-bebas text-5xl relative z-10" style={{ background: "rgba(229,57,53,0.1)", border: "2px solid rgba(229,57,53,0.3)", color: "#E53935" }}>{t.init}</div>
                {/* Social — show on hover */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all" style={{ background: "rgba(0,0,0,0.7)" }}>
                  <a href="#" className="w-10 h-10 flex items-center justify-center" style={{ background: "#0077b5" }}><Linkedin size={16} className="text-white" /></a>
                  <a href="#" className="w-10 h-10 flex items-center justify-center" style={{ background: "#E1306C" }}><Instagram size={16} className="text-white" /></a>
                </div>
                <div className="absolute bottom-3 left-0 right-0 text-center">
                  <span className="font-raj text-[10px] font-bold tracking-[2px] uppercase px-3 py-1" style={{ background: "#111", color: "#E53935", border: "1px solid rgba(229,57,53,0.3)" }}>{t.belt}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-raj font-bold text-white text-lg mb-0.5">{t.name}</h3>
                <p className="font-raj text-xs tracking-[2px] uppercase mb-1" style={{ color: "#E53935" }}>{t.role}</p>
                <p className="font-inter text-xs mb-4" style={{ color: "rgba(255,255,255,0.3)" }}>{t.exp} Experience</p>
                <ul className="space-y-1.5">
                  {t.achv.map(a => (
                    <li key={a} className="flex items-start gap-2 font-inter text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
                      <span className="shrink-0 mt-0.5" style={{ color: "#E53935" }}>✦</span>{a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}