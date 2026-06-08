"use client";

import { useState, useEffect } from "react";
import { Waves, Mountain, BookOpen, Sparkles, Menu, X } from "lucide-react";

const sections = [
  { id: "serenity", label: "Serenity", icon: Waves, color: "#3b82f6" },
  { id: "sermon", label: "The Sermon", icon: Mountain, color: "#d4af37" },
  { id: "revelation", label: "Revelation", icon: BookOpen, color: "#10b981" },
  { id: "emergence", label: "Emergence", icon: Sparkles, color: "#ec4899" },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      const current = sections.find((s) => {
        const el = document.getElementById(s.id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });
      setActiveSection(current?.id ?? "");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-dark shadow-2xl" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex items-center gap-2"
        >
          <span className="font-serif text-xl font-bold tracking-[0.15em] text-white opacity-90 group-hover:opacity-100 transition-opacity">
            LAMBSHIFT
          </span>
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {sections.map(({ id, label, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeSection === id
                  ? "scale-105"
                  : "text-slate-400 hover:text-white"
              }`}
              style={
                activeSection === id
                  ? {
                      backgroundColor: `${color}18`,
                      color,
                      boxShadow: `0 0 20px ${color}22`,
                    }
                  : {}
              }
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-slate-400 hover:text-white transition-colors p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass-dark px-6 py-4 flex flex-col gap-1">
          {sections.map(({ id, label, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/8 transition-all text-left"
            >
              <Icon size={16} style={{ color }} />
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
