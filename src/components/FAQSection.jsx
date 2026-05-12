import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "What age groups do you accept?", a: "We welcome students from age 4 and above. Kids (4–12), Youth (13–17), Adults (18+), and Seniors (50+) all have dedicated age-appropriate programs. No upper age limit!" },
  { q: "Do I need any prior experience?", a: "Absolutely not. Our beginner Kihon program starts from ground zero. Many of our national champions joined with zero martial arts background." },
  { q: "What should I wear for the first class?", a: "Comfortable athletic wear for your first trial class. Once enrolled, we provide a free traditional karate gi (uniform) as part of your membership." },
  { q: "How long to get a Black Belt?", a: "With regular attendance (3–5 days/week), most dedicated students reach Shodan (1st Dan Black Belt) in 4–6 years. Bi-annual grading in January and July." },
  { q: "Do you offer trial classes?", a: "Yes! 3 FREE trial classes — no payment, no commitment. Contact us to book your first session." },
  { q: "Are there batches for working professionals?", a: "Yes — early morning 5:30 AM–7:30 AM, evening 6 PM–8 PM, and weekend-only memberships are all available." },
];

export default function FAQSection() {
  const [open, setOpen] = useState(0);
  return (
   <section id="faq" className="py-24 px-6" style={{ background: "#0d1117" }}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <div className="sec-tag"><span>FAQs</span></div>
          <h2 className="sec-title mb-8">COMMON<br />QUESTIONS</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} style={{ background: "#111", border: "1px solid rgba(255,255,255,0.06)" }}>
                <button onClick={() => setOpen(open===i?-1:i)} className="w-full flex items-center justify-between px-6 py-4 text-left">
                  <span className="font-raj font-semibold text-white text-sm tracking-wide pr-4">{f.q}</span>
                  <span className="w-7 h-7 flex items-center justify-center shrink-0 transition-all" style={{ background: open===i?"#E53935":"rgba(255,255,255,0.05)", border: open===i?"none":"1px solid rgba(255,255,255,0.08)" }}>
                    {open===i ? <Minus size={14} className="text-white" /> : <Plus size={14} className="text-white" />}
                  </span>
                </button>
                {open===i && <div className="px-6 pb-5 font-inter text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>{f.a}</div>}
              </div>
            ))}
          </div>
        </div>

        <div className="relative p-10" style={{ background: "#161616", border: "1px solid rgba(229,57,53,0.15)" }}>
          <div className="absolute -top-px left-0 w-20 h-px" style={{ background: "#E53935" }} />
          <div className="text-5xl mb-6">🤔</div>
          <h3 className="font-bebas text-3xl text-white tracking-wider mb-4">STILL HAVE QUESTIONS?</h3>
          <p className="font-inter text-sm leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.45)" }}>
            Our Senseis are happy to personally walk you through any questions about our programs, timings, fees, or training approach.
          </p>
          <a href="#contact" className="btn-red mb-8 inline-flex">Talk to a Sensei</a>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "24px" }}>
            <p className="font-raj text-[10px] tracking-[3px] uppercase mb-4" style={{ color: "rgba(255,255,255,0.25)" }}>Or reach us directly</p>
            {["📞  +91 98765 43210","📧  info@bushidokarate.in","💬  WhatsApp available 9 AM – 9 PM"].map(t => (
              <div key={t} className="font-inter text-xs mb-2" style={{ color: "rgba(255,255,255,0.45)" }}>{t}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}