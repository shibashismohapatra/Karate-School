import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useToast } from "../context/ToastContext";

export default function ContactSection() {
  const [f, setF] = useState({ first:"", last:"", email:"", topic:"", msg:"" });
  const { addToast } = useToast();
  const sub = () => {
    if (!f.first||!f.email) { addToast("Please fill required fields!", "error"); return; }
    addToast("Message sent! We'll respond within 24 hours. 🥋", "success");
    setF({ first:"", last:"", email:"", topic:"", msg:"" });
  };
  const inp = "w-full py-3 px-4 font-inter text-sm text-white outline-none transition";
  const inpSt = { background: "#161616", border: "1px solid rgba(255,255,255,0.08)" };

  return (
    <section id="contact" className="py-24 px-6" style={{ background: "#0f0f0f" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="sec-tag justify-center"><span>Get In Touch</span></div>
          <h2 className="sec-title">GET IN TOUCH WITH<br />OUR MARTIAL ARTS TEAM</h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="p-10 relative" style={{ background: "#111", border: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="absolute -top-px left-0 w-24 h-px" style={{ background: "#E53935" }} />
            <div className="inline-flex items-center gap-3 mb-8 px-4 py-2" style={{ background: "rgba(229,57,53,0.08)", border: "1px solid rgba(229,57,53,0.2)" }}>
              <div className="w-2 h-2 rounded-full animate-ping-slow" style={{ background: "#4CAF50" }} />
              <span className="font-raj text-xs font-semibold tracking-[3px] uppercase text-white">Currently Accepting Enrollment</span>
            </div>
            <h3 className="font-bebas text-3xl text-white tracking-wider mb-8">TALK TO OUR INSTRUCTORS</h3>
            {[
              { Icon: Phone,  label: "Call / WhatsApp", text: "+91 98765 43210" },
              { Icon: Mail,   label: "Email",            text: "info@bushidokarate.in" },
              { Icon: MapPin, label: "Dojo Location",    text: "Plot 45, Saheed Nagar, Bhubaneswar 751007" },
              { Icon: Clock,  label: "Timings",          text: "Mon–Sat 5:30AM–9PM · Sun 6AM–12PM" },
            ].map(({ Icon, label, text }) => (
              <div key={label} className="flex items-start gap-4 mb-5">
                <div className="w-9 h-9 flex items-center justify-center shrink-0" style={{ background: "rgba(229,57,53,0.1)", border: "1px solid rgba(229,57,53,0.2)" }}>
                  <Icon size={15} style={{ color: "#E53935" }} />
                </div>
                <div>
                  <div className="font-raj text-[10px] font-bold tracking-[3px] uppercase mb-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>{label}</div>
                  <div className="font-inter text-sm text-white">{text}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-10" style={{ background: "#111", border: "1px solid rgba(255,255,255,0.06)" }}>
            <h3 className="font-bebas text-2xl text-white tracking-wider mb-6">SEND US A MESSAGE</h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input value={f.first} onChange={e=>setF({...f,first:e.target.value})} placeholder="First Name *" className={inp} style={inpSt} />
              <input value={f.last} onChange={e=>setF({...f,last:e.target.value})} placeholder="Last Name" className={inp} style={inpSt} />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input type="email" value={f.email} onChange={e=>setF({...f,email:e.target.value})} placeholder="Email *" className={inp} style={inpSt} />
              <input value={f.topic} onChange={e=>setF({...f,topic:e.target.value})} placeholder="Interest / Topic" className={inp} style={inpSt} />
            </div>
            <textarea rows={5} value={f.msg} onChange={e=>setF({...f,msg:e.target.value})} placeholder="Tell us your goals, preferred batch timing..." className={`${inp} resize-none mb-4`} style={inpSt} />
            <button onClick={sub} className="btn-red w-full justify-center">Send Message</button>
            <p className="text-center font-inter text-xs mt-3" style={{ color: "rgba(255,255,255,0.25)" }}>We respond within 24 hours</p>
          </div>
        </div>
      </div>
    </section>
  );
}