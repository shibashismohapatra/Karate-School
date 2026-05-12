export const plans = [
  {
    id: "kihon", icon: "⏱", name: "KIHON", tagline: "For Beginners",
    price: 2999, period: "/month",
    desc: "Start your journey with fundamentals. Perfect for complete beginners of all ages.",
    features: ["3 Classes per Week","Basic Karate (Kihon)","Group Training","Free Gi Uniform","Monthly Assessment"],
    belt: "White → Yellow", beltClass: "belt-yello",
  },
  {
    id: "kata", icon: "💎", name: "KATA", tagline: "Most Popular",
    price: 4999, period: "/month",
    desc: "Advance your forms, sparring and belt progression with intermediate-level training.",
    features: ["5 Classes per Week","Advanced Kata & Kumite","Sparring Sessions","Video Analysis","Priority Grading"],
    belt: "Green → Blue", beltClass: "belt-blue", popular: true,
  },
  {
    id: "bushido", icon: "🏆", name: "BUSHIDO", tagline: "Elite Track",
    price: 7999, period: "/month",
    desc: "For serious martial artists and competition aspirants. Includes personal coaching.",
    features: ["6 Days Training","Personal 1-on-1 Coaching","Competition Prep","Nutrition Guidance","All Workshops"],
    belt: "Brown → Black", beltClass: "belt-black",
  },
];