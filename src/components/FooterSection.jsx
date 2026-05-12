import React, { useState } from "react";
import { Phone, Mail, MapPin, Linkedin, Instagram, Facebook, Twitter } from "lucide-react";
import { useToast } from "../context/ToastContext";

export default function FooterSection() {
  const [email, setEmail] = useState("");
  const { addToast } = useToast();
  const sub = () => {
    if (!email.includes("@")) { addToast("Enter a valid email!", "error"); return; }
    addToast("Subscribed! 🥋", "success"); setEmail("");
  };

  return (
    <footer style={{ background: "#060606", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="hex-clip w-9 h-9 flex items-center justify-center" style={{ background: "#E53935" }}>
                <span className="font-bebas text-white text-sm">武</span>
              </div>
              <div>
                <div className="font-bebas text-xl text-white tracking-widest leading-none">BUSHIDO</div>
                <div className="font-raj text-[9px] tracking-[4px] leading-none mt-0.5" style={{ color: "#E53935" }}>KARATE ACADEMY</div>
              </div>
            </div>
            <p className="font-inter text-xs leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.3)" }}>
              Odisha's premier JKA-affiliated karate dojo. Forging warriors through discipline, tradition, and excellence since 2005.
            </p>
            <div className="flex gap-2">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 flex items-center justify-center transition-all hover:bg-red-600" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <Icon size={13} className="text-white/50" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-raj font-bold text-[10px] tracking-[3px] uppercase mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>Contact</h4>
            <ul className="space-y-3">
              {[{ Icon: Phone, text: "+91 98765 43210" }, { Icon: Mail, text: "info@bushidokarate.in" }, { Icon: MapPin, text: "Saheed Nagar, Bhubaneswar 751007" }].map(({ Icon, text }) => (
                <li key={text} className="flex items-start gap-2.5 font-inter text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                  <Icon size={12} className="shrink-0 mt-0.5" style={{ color: "#E53935" }} /> {text}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-raj font-bold text-[10px] tracking-[3px] uppercase mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>Quick Links</h4>
            <ul className="space-y-2">
              {["About the Academy","Our Programs","Meet Our Senseis","Alumni Network","Pricing & Plans","Blog & News"].map(l => (
                <li key={l}>
                  <a href="#" className="font-raj text-xs tracking-wide font-medium transition hover:text-white" style={{ color: "rgba(255,255,255,0.35)" }}>› {l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-raj font-bold text-[10px] tracking-[3px] uppercase mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>Newsletter</h4>
            <p className="font-inter text-xs leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.3)" }}>Training tips, events & offers in your inbox.</p>
            <div className="flex gap-2 mb-6">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email" className="flex-1 font-inter text-xs text-white px-3 py-2.5 outline-none" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }} />
              <button onClick={sub} className="btn-red text-[11px] px-4 py-2.5">Go</button>
            </div>
            <div className="font-raj text-[10px] tracking-[2px] uppercase mb-2" style={{ color: "rgba(255,255,255,0.25)" }}>Training Hours</div>
            <div className="font-inter text-xs space-y-1" style={{ color: "rgba(255,255,255,0.4)" }}>
              <div>Mon–Sat: <span className="text-white">5:30 AM – 9:00 PM</span></div>
              <div>Sunday: <span className="text-white">6:00 AM – 12:00 PM</span></div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <p className="font-raj text-[10px] tracking-[2px] uppercase" style={{ color: "rgba(255,255,255,0.2)" }}>
            © {new Date().getFullYear()} BUSHIDO KARATE ACADEMY, BHUBANESWAR. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy","Terms of Service","Cookies"].map(l => (
              <a key={l} href="#" className="font-raj text-[10px] tracking-[1px] uppercase transition hover:text-white" style={{ color: "rgba(255,255,255,0.25)" }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}