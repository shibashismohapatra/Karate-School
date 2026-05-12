import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";

const R = {
  "price": "Plans: Kihon ₹2,999/mo · Kata ₹4,999/mo · Bushido ₹7,999/mo. All include free uniform!",
  "batch": "Morning 5:30AM, Evening 6PM, Weekend batches available for all age groups!",
  "trial": "3 FREE trial classes — no payment, no commitment. WhatsApp +91 98765 43210 to book!",
  "age":   "Ages 4 and above! Kids, Youth, Adults, Seniors — all have dedicated programs.",
  "belt":  "White → Yellow → Orange → Green → Blue → Brown → Black. Grading twice yearly!",
  "women": "Women's Self-Defense batch: Tuesdays & Saturdays 7–8 AM. Very popular!",
  "locate":"Plot 45, Saheed Nagar, Bhubaneswar. Near Saheed Nagar Market. Free parking.",
  "default":"Our team is here! WhatsApp +91 98765 43210 | info@bushidokarate.in 🥋",
};
const reply = m => { const ml = m.toLowerCase(); for (const k of Object.keys(R)) if (ml.includes(k)) return R[k]; return R.default; };

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ from:"bot", text:"🥋 Oss! I'm DojoBot. Ask about pricing, batches, trial, belt system, or directions!" }]);
  const [inp, setInp] = useState("");
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [msgs]);
  const send = () => {
    if (!inp.trim()) return;
    setMsgs(p => [...p, { from:"user", text:inp }, { from:"bot", text:reply(inp) }]);
    setInp("");
  };

  return (
    <>
      <button onClick={() => setOpen(!open)} className="fixed bottom-28 right-6 z-50 w-14 h-14 flex items-center justify-center shadow-xl transition-all hover:scale-110" style={{ background: "#111", border: "2px solid #E53935" }}>
        {open ? <X size={20} className="text-white" /> : <MessageCircle size={20} className="text-white" />}
      </button>

      {open && (
        <div className="fixed bottom-48 right-6 z-50 shadow-2xl overflow-hidden animate-fade-in" style={{ width: "300px", background: "#0f0f0f", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="flex items-center gap-3 px-5 py-4" style={{ background: "#161616", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="hex-clip w-8 h-8 flex items-center justify-center" style={{ background: "#E53935" }}>
              <span className="font-bebas text-white text-sm">武</span>
            </div>
            <div>
              <div className="font-raj font-bold text-white text-sm tracking-wide">DOJOBOT</div>
              <div className="flex items-center gap-1.5 font-raj text-[10px]" style={{ color: "#4CAF50" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> Online
              </div>
            </div>
          </div>

          <div className="overflow-y-auto p-4 flex flex-col gap-3" style={{ height: "240px", background: "#0a0a0a" }}>
            {msgs.map((m,i) => (
              <div key={i} className={`max-w-[85%] px-4 py-2.5 font-inter text-xs leading-relaxed ${m.from==="bot" ? "self-start" : "self-end"}`}
                style={{ background: m.from==="bot"?"#161616":"#E53935", color: "#fff", border: m.from==="bot"?"1px solid rgba(255,255,255,0.06)":"none" }}>
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="flex items-center gap-2 px-4 py-3" style={{ background: "#161616", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()}
              placeholder="Ask anything..." className="flex-1 font-inter text-xs text-white outline-none bg-transparent placeholder-white/30" />
            <button onClick={send} className="w-7 h-7 flex items-center justify-center" style={{ background: "#E53935" }}>
              <Send size={12} className="text-white" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}