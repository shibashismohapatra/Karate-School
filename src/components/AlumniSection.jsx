import React from "react";
import { Linkedin, Trophy } from "lucide-react";

const alumni = [
  { name: "Vikram Nanda",   batch: "2008", role: "National Karate Referee, SAI",      achievement: "Represented India at Asian Games 2014",     init: "VN", belt: "3rd Dan" },
  { name: "Ananya Mishra",  batch: "2011", role: "Head Coach, DPS Bhubaneswar",       achievement: "2× National Women's Kata Champion",         init: "AM", belt: "2nd Dan" },
  { name: "Rahul Behera",   batch: "2013", role: "Instructor, Odisha Police",          achievement: "State Champion 4× Consecutive Years",       init: "RB", belt: "1st Dan" },
  { name: "Sneha Rath",     batch: "2015", role: "Founder, Shakti Self-Defense",       achievement: "Gold — National Goshin-jutsu 2022",         init: "SR", belt: "2nd Dan" },
  { name: "Deepak Mohanty", batch: "2016", role: "Sports Manager, Reliance Foundation",achievement: "U-21 National Kumite Finalist",             init: "DM", belt: "1st Dan" },
  { name: "Priti Das",      batch: "2019", role: "Karate Coach, Kalinga Institute",    achievement: "State Youth Champion 3× Times",             init: "PD", belt: "Brown Belt" },
];

const colors = ["rgba(229,57,53,0.15)","rgba(66,165,245,0.15)","rgba(212,175,55,0.15)","rgba(102,187,106,0.15)","rgba(171,71,188,0.15)","rgba(255,138,101,0.15)"];
const textc  = ["#E53935","#42A5F5","#D4AF37","#66BB6A","#AB47BC","#FF8A65"];

export default function AlumniSection() {
  return (
    <section id="alumni" className="py-24 px-6" style={{ background: "#161b22" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="sec-tag"><span>Our Alumni</span></div>
            <h2 className="sec-title">WARRIORS WE'VE<br />FORGED</h2>
          </div>
          <p className="font-inter text-sm max-w-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
            Our graduates are now national champions, coaches, sports administrators and founders — carrying the Bushido spirit across India.
          </p>
        </div>

        {/* Banner */}
        <div className="flex flex-wrap items-center justify-between gap-6 p-6 mb-8" style={{ background: "rgba(229,57,53,0.08)", border: "1px solid rgba(229,57,53,0.2)" }}>
          <div className="flex items-center gap-4">
            <Trophy size={28} style={{ color: "#E53935" }} />
            <div>
              <div className="font-bebas text-2xl text-white tracking-wider">Alumni Hall of Fame</div>
              <div className="font-inter text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>250+ graduates · 40+ National Medalists · 15 States</div>
            </div>
          </div>
          <div className="flex gap-8">
            {[["250+","Graduates"],["40+","National Medals"],["15","States"]].map(([n,l]) => (
              <div key={l} className="text-center">
                <div className="font-bebas text-3xl" style={{ color: "#E53935" }}>{n}</div>
                <div className="font-raj text-[10px] tracking-[2px] uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {alumni.map((a, i) => (
            <div key={a.name} className="dark-card p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-raj font-bold text-sm" style={{ background: colors[i], color: textc[i] }}>{a.init}</div>
                  <div>
                    <div className="font-raj font-bold text-white text-sm">{a.name}</div>
                    <div className="font-raj text-[10px] tracking-[2px] uppercase" style={{ color: "rgba(255,255,255,0.3)" }}>Batch {a.batch}</div>
                  </div>
                </div>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 flex items-center justify-center transition hover:opacity-80" style={{ background: "#0077b5" }}>
                  <Linkedin size={13} className="text-white" />
                </a>
              </div>
              <div className="font-inter text-xs mb-2 leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>▸ {a.role}</div>
              <div className="flex items-start gap-2 font-inter text-xs mb-3" style={{ color: "rgba(255,255,255,0.35)" }}>
                <Trophy size={11} className="mt-0.5 shrink-0" style={{ color: "#E53935" }} /> {a.achievement}
              </div>
              <span className="font-raj text-[10px] font-bold tracking-[2px] uppercase px-2.5 py-1" style={{ background: "#111", color: "#E53935", border: "1px solid rgba(229,57,53,0.2)" }}>{a.belt}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}