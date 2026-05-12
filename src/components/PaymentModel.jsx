import React, { useState } from "react";
import { X, MessageCircle, QrCode, Copy, Check } from "lucide-react";
import { useToast } from "../context/ToastContext";

const WA = "916372569846", UPI = "bushidokarate@upi", PAY = "https://rzp.io/l/bushidokarate";

export default function PaymentModal({ plan, onClose }) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState(""), [phone, setPhone] = useState("");
  const { addToast } = useToast();
  const sendWA = () => {
    if (!name||!phone) { addToast("Please enter name and phone!", "error"); return; }
    const m = encodeURIComponent(`🥋 *Bushido Academy Enrollment*\n\nPlan: *${plan.name}* — ₹${plan.price.toLocaleString()}/month\nName: ${name}\nPhone: ${phone}\n\nKindly confirm enrollment!`);
    window.open(`https://wa.me/${WA}?text=${m}`, "_blank");
    addToast("WhatsApp opened! Send message to complete enrollment. ✅", "success");
  };
  const copy = () => { navigator.clipboard.writeText(UPI); setCopied(true); addToast("UPI ID copied!", "success"); setTimeout(()=>setCopied(false), 2000); };
  const inp = { background: "#161616", border: "1px solid rgba(255,255,255,0.1)" };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in" style={{ background: "rgba(0,0,0,0.85)" }} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="w-full max-w-md overflow-hidden" style={{ background: "#0f0f0f", border: "1px solid rgba(255,255,255,0.08)" }}>
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-5" style={{ background: "#E53935" }}>
          <div>
            <div className="font-bebas text-xl text-white tracking-widest">COMPLETE ENROLLMENT</div>
            <div className="font-raj text-xs text-white/70">{plan.name} — ₹{plan.price.toLocaleString()}/month</div>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white transition"><X size={20} /></button>
        </div>

        <div className="p-8">
          <div className="space-y-3 mb-6">
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full Name *" className="w-full px-4 py-3 font-inter text-sm text-white outline-none" style={inp} />
            <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="WhatsApp Number *" type="tel" className="w-full px-4 py-3 font-inter text-sm text-white outline-none" style={inp} />
          </div>

          <div className="text-center p-5 mb-4" style={{ background: "#161616", border: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="flex items-center justify-center gap-2 font-raj font-bold text-xs tracking-[2px] uppercase mb-3" style={{ color: "#E53935" }}>
              <QrCode size={14} /> SCAN UPI QR TO PAY
            </div>
            <div className="w-36 h-36 mx-auto flex flex-col items-center justify-center mb-3" style={{ border: "2px dashed rgba(255,255,255,0.1)", background: "#111" }}>
              <QrCode size={36} style={{ color: "rgba(255,255,255,0.1)" }} />
              <span className="font-inter text-[10px] mt-2" style={{ color: "rgba(255,255,255,0.25)" }}>Add your QR image here</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="font-mono text-sm font-bold" style={{ color: "#E53935" }}>{UPI}</span>
              <button onClick={copy} className="transition hover:opacity-70" style={{ color: "rgba(255,255,255,0.4)" }}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
            <p className="font-inter text-[10px] mt-1" style={{ color: "rgba(255,255,255,0.25)" }}>GPay · PhonePe · Paytm · Any UPI</p>
          </div>

          <a href={PAY} target="_blank" rel="noreferrer" onClick={()=>addToast("Redirecting to secure payment...","info")}
            className="flex items-center justify-center w-full py-3.5 mb-3 font-raj font-bold text-sm tracking-[2px] uppercase transition-all" style={{ border: "1px solid rgba(229,57,53,0.4)", color: "#E53935" }}>
            💳 PAY SECURELY ONLINE
          </a>

          <button onClick={sendWA} className="w-full flex items-center justify-center gap-2 py-3.5 font-raj font-bold text-sm tracking-[2px] uppercase" style={{ background: "#25D366", color: "#fff" }}>
            <MessageCircle size={16} /> CONFIRM VIA WHATSAPP
          </button>
          <p className="text-center font-inter text-[10px] mt-4" style={{ color: "rgba(255,255,255,0.25)" }}>
            Account activated within 2 hours of payment confirmation.
          </p>
        </div>
      </div>
    </div>
  );
}