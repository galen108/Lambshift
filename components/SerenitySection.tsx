"use client";

import { useState, useEffect } from "react";
import { Waves, Leaf, Sparkles, Wind } from "lucide-react";

type View = "short" | "extended" | "reflect";

const shortLines = [
  { text: "God, grant me the serenity", icon: Waves, color: "#3b82f6" },
  { text: "to accept the things I cannot change,", icon: Leaf, color: "#10b981" },
  { text: "courage to change the things I can,", icon: Sparkles, color: "#f97316" },
  { text: "and wisdom to know the difference.", icon: Wind, color: "#a78bfa" },
];

const extendedLines = [
  "Living one day at a time,",
  "enjoying one moment at a time,",
  "accepting hardship as a pathway to peace.",
  "Taking, as Jesus did, this sinful world as it is,",
  "not as I would have it,",
  "trusting that You will make all things right",
  "if I surrender to Your will.",
  "So that I may be reasonably happy in this life",
  "and supremely happy with You forever in the next.",
];

const reflections = [
  {
    line: "God, grant me the serenity",
    color: "#3b82f6",
    body: "Serenity is not the absence of difficulty — it is a state of stillness within it. We ask not to be spared from the storm, but to find the calm eye at its center.",
  },
  {
    line: "to accept the things I cannot change,",
    color: "#10b981",
    body: "Acceptance is not resignation. It is the wisdom to release our grip on what we cannot alter — weather, time, other people's choices — and find freedom in that release.",
  },
  {
    line: "courage to change the things I can,",
    color: "#f97316",
    body: "Courage lives in the small daily acts: speaking truth, choosing differently, showing up again after failure. The world changes one courageous decision at a time.",
  },
  {
    line: "and wisdom to know the difference.",
    color: "#a78bfa",
    body: "This is the hardest ask of all. Wisdom is not knowledge — it's the discernment to know when to act and when to release, when to fight and when to surrender.",
  },
];

const breatheLabels = ["Inhale", "Hold", "Exhale"];

export default function SerenitySection() {
  const [view, setView] = useState<View>("short");
  const [phase, setPhase] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 3), 4000);
    return () => clearInterval(id);
  }, []);

  const isExpanded = phase === 0 || phase === 1;

  return (
    <section id="serenity" className="min-h-screen py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#040d20] to-[#050510]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-950/25 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium tracking-[0.18em] uppercase mb-5">
            <Waves size={11} />
            Path I
          </div>
          <h2 className="font-serif text-5xl md:text-6xl text-white mb-3 tracking-tight">
            Serenity
          </h2>
          <p className="text-slate-500 text-base">
            The prayer that reframes what we carry.
          </p>
        </div>

        {/* Breathing orb */}
        <div className="flex flex-col items-center mb-12">
          <div className="relative w-28 h-28 mb-5">
            {/* Outer glow */}
            <div
              className="absolute inset-0 rounded-full transition-all duration-[4000ms] ease-in-out"
              style={{
                backgroundColor: "#3b82f6",
                opacity: isExpanded ? 0.18 : 0.06,
                transform: isExpanded ? "scale(1.4)" : "scale(1)",
                filter: "blur(24px)",
              }}
            />
            {/* Ring */}
            <div
              className="absolute inset-3 rounded-full border-2 transition-all duration-[4000ms] ease-in-out flex items-center justify-center"
              style={{
                borderColor: `rgba(59,130,246,${isExpanded ? 0.7 : 0.35})`,
                transform: isExpanded ? "scale(1.12)" : "scale(1)",
                backgroundColor: isExpanded ? "rgba(59,130,246,0.1)" : "transparent",
              }}
            >
              <Waves
                size={22}
                style={{
                  color: "#3b82f6",
                  opacity: isExpanded ? 0.9 : 0.4,
                  transition: "opacity 4000ms ease-in-out",
                }}
              />
            </div>
          </div>
          <p
            className="text-xs font-medium tracking-[0.25em] uppercase transition-all duration-700"
            style={{ color: isExpanded ? "#60a5fa" : "#475569" }}
          >
            {breatheLabels[phase]}
          </p>
        </div>

        {/* View toggle */}
        <div className="flex gap-1 p-1 rounded-full glass mx-auto w-fit mb-10">
          {(["short", "extended", "reflect"] as View[]).map((v) => (
            <button
              key={v}
              onClick={() => {
                setView(v);
                setExpanded(null);
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all duration-300 ${
                view === v
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        {/* Short view */}
        {view === "short" && (
          <div className="space-y-3">
            {shortLines.map(({ text, icon: Icon, color }, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-5 rounded-2xl glass hover:bg-white/8 transition-all duration-300 animate-fade-in group"
                style={{
                  animationDelay: `${i * 80}ms`,
                  borderColor: `${color}20`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${color}18` }}
                >
                  <Icon size={17} style={{ color }} />
                </div>
                <p className="font-lora text-lg md:text-xl text-slate-200 italic leading-snug">
                  {text}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Extended view */}
        {view === "extended" && (
          <div className="glass rounded-3xl p-8 md:p-10">
            <div className="space-y-3 mb-6">
              {shortLines.map(({ text, icon: Icon, color }, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Icon
                    size={15}
                    className="mt-1.5 flex-shrink-0"
                    style={{ color, opacity: 0.7 }}
                  />
                  <p className="font-lora text-base md:text-lg text-slate-200 italic leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent my-7" />

            <div className="space-y-1.5 text-center">
              {extendedLines.map((line, i) => (
                <p
                  key={i}
                  className="font-lora text-sm md:text-base text-slate-400 italic leading-relaxed animate-fade-in"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {line}
                </p>
              ))}
            </div>

            <p className="text-center mt-7 text-slate-600 text-xs tracking-widest">
              — Reinhold Niebuhr
            </p>
          </div>
        )}

        {/* Reflect view */}
        {view === "reflect" && (
          <div className="space-y-3">
            {reflections.map(({ line, color, body }, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden glass cursor-pointer hover:bg-white/7 transition-all duration-300 animate-fade-in"
                style={{
                  animationDelay: `${i * 70}ms`,
                  borderColor: expanded === i ? `${color}40` : "rgba(255,255,255,0.07)",
                }}
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                <div className="flex items-center justify-between p-5 gap-4">
                  <p className="font-lora text-base md:text-lg text-slate-200 italic">
                    {line}
                  </p>
                  <span
                    className={`text-slate-500 text-lg flex-shrink-0 transition-transform duration-300 ${
                      expanded === i ? "rotate-90" : ""
                    }`}
                  >
                    ›
                  </span>
                </div>
                {expanded === i && (
                  <div
                    className="px-5 pb-5 pt-3 border-t text-slate-400 text-sm leading-relaxed animate-fade-in"
                    style={{ borderColor: `${color}22` }}
                  >
                    {body}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
