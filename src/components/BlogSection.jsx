import React from "react";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const blogs = [
  { date: "Apr 18", read: "5 min", tag: "Training Tips",
    title: "5 Beginner Karate Techniques Everyone Should Master First",
    excerpt: "Every grand master started with these five fundamentals — Oi-zuki, Gyaku-zuki, Age-uke, Gedan-barai, and Mae-geri. Master these and you've laid your foundation." },
  { date: "Apr 06", read: "7 min", tag: "Mental Health",
    title: "How Martial Arts Training Transforms Mental Clarity",
    excerpt: "Research confirms what masters have taught for centuries — regular training reduces cortisol, builds self-discipline, and creates measurable improvements in focus and decision-making." },
  { date: "Mar 28", read: "4 min", tag: "Self Defense",
    title: "7 Self-Defense Principles Every Woman Should Know",
    excerpt: "Awareness is your first weapon. Distance is your second. Our Women's Self-Defense Sensei breaks down the 7 core principles of our Goshin Safety System." },
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-24 px-6" style={{ background: "#0a0a0a" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="sec-tag"><span>Blog & News</span></div>
            <h2 className="sec-title">LATEST INSIGHTS ON<br />KARATE & MARTIAL ARTS</h2>
          </div>
          <a href="#blog" className="btn-outline-w self-start text-xs">View All Articles</a>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {blogs.map((b,i) => (
            <article key={i} className="dark-card overflow-hidden group cursor-pointer">
              <div className="relative flex items-center justify-center py-14" style={{ background: "#161616", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                <div className="text-7xl opacity-20">🥋</div>
                <div className="absolute bottom-3 left-3 flex items-center gap-2 font-raj text-[10px] font-bold tracking-[2px] uppercase px-2.5 py-1" style={{ background: "#E53935", color: "#fff" }}>
                  {b.tag}
                </div>
                <div className="absolute top-3 right-3 font-bebas text-4xl tracking-wider" style={{ color: "rgba(229,57,53,0.15)" }}>{b.date}</div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4 font-raj text-[10px] tracking-[2px] uppercase" style={{ color: "rgba(255,255,255,0.3)" }}>
                  <span className="flex items-center gap-1"><Calendar size={10} />{b.date}, 2026</span>
                  <span className="flex items-center gap-1"><Clock size={10} />{b.read} read</span>
                </div>
                <h3 className="font-raj font-bold text-white text-base leading-snug mb-3 group-hover:text-red-400 transition-colors">{b.title}</h3>
                <p className="font-inter text-xs leading-relaxed mb-5 line-clamp-2" style={{ color: "rgba(255,255,255,0.38)" }}>{b.excerpt}</p>
                <span className="flex items-center gap-2 font-raj text-xs font-semibold tracking-[2px] uppercase" style={{ color: "#E53935" }}>
                  Read More <ArrowRight size={12} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}