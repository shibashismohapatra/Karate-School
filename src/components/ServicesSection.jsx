import React from "react";
import { Sword, Users, ShieldCheck, Trophy, Dumbbell, Heart } from "lucide-react";

const services = [
  { Icon: Sword,       title: "Advanced Karate",       tag: "Intermediate+", desc: "Shotokan advanced kata, Bunkai application, and Jiyu-kumite for experienced practitioners." },
  { Icon: Users,       title: "Kids Martial Arts",     tag: "Ages 4-12",     desc: "Age-appropriate, fun-first approach building discipline, motor skills and confidence." },
  { Icon: ShieldCheck, title: "Women's Self-Defense",  tag: "All Women",     desc: "Practical, street-ready Goshin-jutsu techniques. No prior experience required." },
  { Icon: Trophy,      title: "Competition Coaching",  tag: "Elite Track",   desc: "Intensive kumite and kata training for state, national and international tournaments." },
  { Icon: Dumbbell,    title: "Fitness Martial Arts",  tag: "Adults",        desc: "High-intensity workout blending karate techniques with functional strength training." },
  { Icon: Heart,       title: "Senior Gentle Karate",  tag: "Ages 50+",      desc: "Slow-paced, joint-friendly martial arts for flexibility, balance and mental wellbeing." },
];

export default function ServicesSection() {
  return (
    <section className="py-24 px-6" style={{ background: "#0d1117" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="sec-tag justify-center"><span>What We Offer</span></div>
          <h2 className="sec-title">BUILD STRENGTH THROUGH<br />MARTIAL ARTS</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map(({ Icon, title, tag, desc }) => (
            <div key={title} className="dark-card p-7 group cursor-pointer">
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 flex items-center justify-center transition-all" style={{ background: "rgba(229,57,53,0.1)", border: "1px solid rgba(229,57,53,0.2)" }}>
                  <Icon size={20} style={{ color: "#E53935" }} />
                </div>
                <span className="font-raj text-[9px] font-bold tracking-[2px] uppercase px-2.5 py-1" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.06)" }}>{tag}</span>
              </div>
              <h3 className="font-raj font-bold text-white text-lg tracking-wide uppercase mb-3">{title}</h3>
              <p className="font-inter text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>{desc}</p>
              <div className="flex items-center gap-2 mt-5 font-raj text-xs tracking-[2px] uppercase transition-all hover:gap-3" style={{ color: "#E53935", cursor: "pointer" }}>
                Learn More →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}