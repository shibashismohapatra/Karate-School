import React from "react";
import { Users, FileText, CreditCard, BookOpen, Bell, BarChart3, MessageSquare, Shield } from "lucide-react";

const features = [
  { icon: Users,         title: "Student Management",      desc: "Complete student profiles, admission, TC generation, and more." },
  { icon: FileText,      title: "Attendance Tracking",     desc: "Digital attendance with instant parent WhatsApp alerts." },
  { icon: CreditCard,    title: "Fee Management",          desc: "Online & offline fee collection with receipts and reminders." },
  { icon: BookOpen,      title: "Exam & Results",          desc: "Create exams, publish results, generate report cards instantly." },
  { icon: Bell,          title: "Smart Notifications",     desc: "Auto WhatsApp, SMS & email alerts for parents and staff." },
  { icon: BarChart3,     title: "Analytics Dashboard",     desc: "Real-time insights on fees, attendance, and performance." },
  { icon: MessageSquare, title: "Parent Communication",    desc: "Two-way messaging, circulars, and event updates." },
  { icon: Shield,        title: "Data Security",           desc: "Enterprise-grade encryption and daily cloud backups." },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
          <h2 className="font-heading text-4xl font-black text-primary mt-2">Everything Your School Needs</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">A complete ecosystem to run your institution — digital, efficient, and stress-free.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-6 rounded-2xl border border-gray-100 hover:border-primary/30 card-hover bg-light group">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <Icon size={22} className="text-white" />
              </div>
              <h3 className="font-semibold text-primary text-base mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}