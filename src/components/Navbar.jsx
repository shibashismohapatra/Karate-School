import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = ["Home","About","Programs","Trainers","Alumni","Pricing","Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-dark/98 shadow-xl shadow-black/50 backdrop-blur" : "bg-dark/90 backdrop-blur"}`} style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <div className="hex-clip w-9 h-9 flex items-center justify-center" style={{ background: "#E53935" }}>
            <span className="font-bebas text-white text-sm">FIDEL</span>
          </div>
          <div>
            <div className="font-bebas text-xl text-white tracking-widest leading-none">FIDELSYA</div>
            <div className="font-raj text-[9px] tracking-[4px] leading-none mt-0.5" style={{ color: "#E53935" }}>KARATE ACADEMY</div>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="font-raj text-xs font-semibold tracking-[2.5px] uppercase text-white/50 hover:text-white transition-colors">
              {l}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+919876543210" className="btn-outline-w text-xs px-4 py-2.5">Call Now</a>
          <a href="#pricing" className="btn-red text-xs px-5 py-2.5">Join Academy</a>
        </div>

        <button className="lg:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden px-6 py-5 flex flex-col gap-4 animate-fade-in" style={{ background: "#111", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="font-raj font-semibold text-white/60 tracking-[2px] uppercase text-sm hover:text-white transition">
              {l}
            </a>
          ))}
          <a href="#pricing" className="btn-red self-start">Join Academy</a>
        </div>
      )}
    </nav>
  );
}