import React, { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { plans } from "../data/plansData";
import PaymentModal from "../components/PaymentModel";
import { useToast } from "../context/ToastContext";

export default function PricingSection() {
  const [sel, setSel] = useState(null);
  const { addToast } = useToast();
  return (
   <section id="pricing" className="py-24 px-6" style={{ background: "#161b22" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="sec-tag justify-center"><span>Pricing Plans</span></div>
          <h2 className="sec-title">CHOOSE YOUR<br />TRAINING PLAN</h2>
          <p className="font-inter text-sm mt-4" style={{ color: "rgba(255,255,255,0.35)" }}>No hidden fees · Free Gi uniform · Cancel anytime</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 items-start">
          {plans.map((p, i) => (
            <div key={p.id} className={`relative overflow-hidden ${p.popular ? "scale-105" : ""}`}
              style={{ background: p.popular?"#130d0d":"#111", border: p.popular?"1px solid #E53935":"1px solid rgba(255,255,255,0.06)" }}>
              {p.popular && <div className="text-center py-2 font-raj text-xs font-bold tracking-[3px] uppercase text-white" style={{ background: "#E53935" }}>★ MOST POPULAR</div>}
              <div className="p-8">
                <div className="text-3xl mb-4">{p.icon}</div>
                <div className="font-bebas text-3xl text-white tracking-widest mb-1">{p.name}</div>
                <div className="font-raj text-[10px] tracking-[3px] uppercase mb-4" style={{ color: "#E53935" }}>{p.tagline}</div>
                <p className="font-inter text-xs mb-6 leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>{p.desc}</p>

                <div className="flex items-end gap-1 mb-2">
                  <span className="font-bebas text-6xl text-white leading-none">₹{p.price.toLocaleString()}</span>
                  <span className="font-raj font-semibold text-sm mb-2" style={{ color: "#E53935" }}>{p.period}</span>
                </div>
                <div className={`inline-block font-raj text-[10px] font-bold tracking-[2px] uppercase px-2.5 py-1 mb-8 ${p.beltClass}`}>{p.belt}</div>

                <ul className="space-y-2.5 mb-8">
                  {p.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 font-inter text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>
                      <Check size={13} className="shrink-0 mt-0.5" style={{ color: "#E53935" }} />{f}
                    </li>
                  ))}
                </ul>

                <button onClick={() => { setSel(p); addToast(`${p.name} plan selected! 🥋`, "success"); }}
                  className="w-full flex items-center justify-center gap-2 py-4 font-raj font-bold text-sm tracking-[2px] uppercase transition-all"
                  style={{ background: p.popular?"#E53935":"transparent", color: p.popular?"#fff":"#E53935", border: p.popular?"none":"1px solid rgba(229,57,53,0.4)" }}>
                  JOIN NOW <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-6 font-inter text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
          Not sure? <a href="#contact" className="underline" style={{ color: "#E53935" }}>Talk to our Sensei →</a>
        </div>
      </div>
      {sel && <PaymentModal plan={sel} onClose={() => setSel(null)} />}
    </section>
  );
}