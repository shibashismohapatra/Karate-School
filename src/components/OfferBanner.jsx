import React, { useState } from "react";
import { X } from "lucide-react";
import { useToast } from "../context/ToastContext";

export default function OfferBanner() {
  const [show, setShow] = useState(true);
  const { addToast } = useToast();
  if (!show) return null;
  return (
    <div className="relative bg-red text-white text-xs py-2.5 px-4 flex items-center justify-center gap-3" style={{ background: "#E53935" }}>
      <span className="font-raj font-bold tracking-widest uppercase">
        🎌 Summer Special — <strong>20% OFF</strong> Annual Plans · Code: <span className="bg-white text-red px-2 py-0.5 font-bebas tracking-widest" style={{ color: "#E53935" }}>BUSHIDO2026</span> · Ends Apr 30
      </span>
      <button onClick={() => { setShow(false); addToast("Offer dismissed!", "info"); }} className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition">
        <X size={14} />
      </button>
    </div>
  );
}