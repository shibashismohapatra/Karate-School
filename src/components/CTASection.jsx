import React from "react";
import { Phone, ArrowUpRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Full BG image placeholder */}
      <div className="absolute inset-0 bg-dark3 flex items-center justify-center">
        <div className="text-gray-800 text-center">
          <div className="text-6xl mb-2">🏯</div>
          <p className="text-sm">Add full-width dojo background image here</p>
        </div>
        <div className="absolute inset-0 bg-dark/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="section-label">Master Your Self-Defense Skills</span>
          <h2 className="font-heading text-5xl md:text-6xl font-black uppercase text-white leading-tight mt-2 mb-5">
            Unleash Your Inner Strength with Martial Arts Training
          </h2>
          <p className="text-gray-300 leading-relaxed mb-8 max-w-md">
            Join thousands of students who've transformed their lives through discipline, focus and the power of martial arts. Start your journey today.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="btn-lime">
              Contact Now <span className="arrow-box"><ArrowUpRight size={14} /></span>
            </a>
            <a href="tel:+919876543210" className="btn-outline">
              <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <Phone size={16} className="text-lime" />
              </span>
              <span>
                <span className="block text-xs text-gray-400 leading-none">Call Us Now</span>
                <span className="text-sm font-semibold">+91 98765 43210</span>
              </span>
            </a>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden aspect-video bg-dark3/50 border border-white/10 flex items-center justify-center">
          <div className="text-center text-gray-600">
            <div className="text-4xl mb-2">🎬</div>
            <p className="text-sm">Add class video/image here</p>
          </div>
        </div>
      </div>
    </section>
  );
}