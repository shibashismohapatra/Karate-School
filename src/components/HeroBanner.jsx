import React from "react";
import { ArrowRight, Star, CheckCircle } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden gradient-primary text-white py-24 px-6">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4" />

      <div className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 text-sm mb-6">
            <Star size={14} fill="white" /> Trusted by 500+ Schools Across India
          </div>
          <h1 className="font-heading text-5xl md:text-6xl leading-tight font-black mb-6">
            Smart School <br />
            <span className="text-orange-300">Management</span><br />
            Made Simple
          </h1>
          <p className="text-blue-100 text-lg mb-8 leading-relaxed">
            Manage students, fees, attendance, exams, staff & more — all in one powerful platform built for modern schools and coaching institutes.
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            {["Free Setup", "No Hidden Charges", "24/7 Support"].map((f) => (
              <span key={f} className="flex items-center gap-1.5 text-sm text-blue-100">
                <CheckCircle size={16} className="text-green-300" /> {f}
              </span>
            ))}
          </div>
          <div className="flex gap-4 flex-wrap">
            <a href="#pricing" className="flex items-center gap-2 bg-accent hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition shadow-lg">
              See Plans <ArrowRight size={18} />
            </a>
            <a href="#features" className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold px-6 py-3 rounded-xl transition border border-white/30">
              Explore Features
            </a>
          </div>
        </div>

        {/* Stats Card */}
        <div className="grid grid-cols-2 gap-4 animate-fade-in">
          {[
            { number: "500+", label: "Schools" },
            { number: "2L+", label: "Students" },
            { number: "99.9%", label: "Uptime" },
            { number: "4.9★", label: "Rating" },
          ].map((s) => (
            <div key={s.label} className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center border border-white/20 card-hover">
              <div className="font-heading text-4xl font-black text-orange-300">{s.number}</div>
              <div className="text-blue-100 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}