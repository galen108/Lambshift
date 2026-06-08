"use client";

import { Waves, Mountain, BookOpen, Sparkles } from "lucide-react";

const paths = [
  { id: "serenity", label: "Serenity", icon: Waves, color: "#3b82f6", sub: "Path I" },
  { id: "sermon", label: "The Sermon", icon: Mountain, color: "#d4af37", sub: "Path II" },
  { id: "revelation", label: "Revelation", icon: BookOpen, color: "#10b981", sub: "Path III" },
  { id: "emergence", label: "Emergence", icon: Sparkles, color: "#ec4899", sub: "Path IV" },
];

export default function Footer() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="py-20 px-6 relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-[#050510]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-950/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Logo */}
        <div className="text-center mb-12">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-serif text-5xl font-bold text-white/80 hover:text-white transition-colors tracking-[0.1em]"
          >
            LAMBSHIFT
          </button>
          <p className="text-slate-600 text-sm mt-2 tracking-widest uppercase">
            Four Paths. One Horizon.
          </p>
        </div>

        {/* Path cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {paths.map(({ id, label, icon: Icon, color, sub }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="p-4 rounded-2xl glass flex flex-col items-center gap-2 hover:scale-105 transition-all duration-300 group"
              style={{ borderColor: `${color}18` }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${color}18` }}
              >
                <Icon size={16} style={{ color }} />
              </div>
              <div className="text-center">
                <p className="text-slate-200 text-sm font-medium">{label}</p>
                <p className="text-slate-600 text-xs">{sub}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent mb-8" />

        {/* Attribution */}
        <div className="text-center space-y-2">
          <p className="text-slate-700 text-xs leading-relaxed">
            A synthesis of{" "}
            <span className="text-slate-600">End-Emerge</span>,{" "}
            <span className="text-slate-600">Extended Serenity Prayer</span>,{" "}
            <span className="text-slate-600">Jesus Sermon</span>, and{" "}
            <span className="text-slate-600">Revelation Hope</span>
          </p>
          <p className="text-slate-800 text-xs">
            Serenity Prayer attributed to Reinhold Niebuhr &middot; Sermon on the Mount, Matthew 5–7 &middot; Revelation, John of Patmos
          </p>
        </div>
      </div>
    </footer>
  );
}
