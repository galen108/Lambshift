"use client";

import { useState } from "react";
import { Moon, Sun, Sparkles } from "lucide-react";

type Part = "end" | "emerge";

const nativeEndParas = [
  "We built systems to measure everything except value. Algorithms to optimize everything except meaning. Endless content to fill every silence — because silence might ask us something we can't answer.",
  "The metrics proliferate. The engagement loops tighten. We know exactly how many people saw the thing, and we have no idea if it mattered.",
  "We are rational in our methods and irrational in our ends. We have perfected the how and abandoned the why. The machine runs beautifully. We just forgot to ask where it was going.",
  "The irrationality isn't hidden. It announces itself — in the scroll that brings no satisfaction, in the achievement that feels hollow, in the conversation that leaves us more alone than before.",
  "This is the native end of a civilization that optimized itself out of meaning. Not collapse by fire or flood — but by forgetting, by incremental substitution of symbol for substance, metric for meaning, performance for presence.",
];

const reEmergeParas = [
  "The re-emergence doesn't come from building better systems. It comes from stepping outside the ones we've built — even briefly — to remember what they were supposed to serve.",
  "It looks like conversation that isn't content. Like presence that isn't performance. Like making something with no metric attached.",
  "It looks like gardens not towers — cultivation rather than conquest, depth rather than scale.",
  "The music finds us again in unexpected places. Not optimized. Not monetized. Just: real, and here, and for a moment — enough.",
  "We don't need a new system. We need to remember that we are the ones the systems were built for — not the other way around. The measure of a civilization is not its metrics. It is whether the people in it are more fully human.",
  "That is the re-emergence: not a return to some golden past, but a recovery of the capacity to ask — and mean — what is good?",
];

export default function EndEmergeSection() {
  const [part, setPart] = useState<Part>("end");

  const isEnd = part === "end";

  return (
    <section id="emergence" className="min-h-screen py-24 px-6 relative overflow-hidden">
      {/* Background */}
      <div
        className={`absolute inset-0 transition-all duration-1000 ${
          isEnd
            ? "bg-gradient-to-b from-[#050510] via-[#160410] to-[#050510]"
            : "bg-gradient-to-b from-[#050510] via-[#0e0520] to-[#050510]"
        }`}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] rounded-full blur-[130px] transition-all duration-1000"
        style={{
          backgroundColor: isEnd ? "rgba(120,0,30,0.18)" : "rgba(80,0,120,0.18)",
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-medium tracking-[0.18em] uppercase mb-5">
            <Sparkles size={11} />
            Path IV
          </div>

          <h2
            className={`font-serif text-5xl md:text-6xl text-white mb-3 tracking-tight transition-all duration-700 ${
              isEnd ? "animate-glitch" : ""
            }`}
          >
            {isEnd ? "Native End" : "Re-Emergence"}
          </h2>
          <p className="text-slate-500 text-base">
            {isEnd
              ? "On the civilization that optimized itself out of meaning."
              : "On reclaiming what was never actually lost."}
          </p>
        </div>

        {/* Part toggle */}
        <div className="flex gap-3 justify-center mb-12">
          <button
            onClick={() => setPart("end")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-500 ${
              isEnd
                ? "bg-red-950/50 border border-red-500/40 text-red-400 scale-105 shadow-lg shadow-red-950/50"
                : "glass text-slate-400 hover:text-slate-200"
            }`}
          >
            <Moon size={14} />
            Native End
          </button>
          <button
            onClick={() => setPart("emerge")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-500 ${
              !isEnd
                ? "bg-purple-950/50 border border-purple-500/40 text-purple-400 scale-105 shadow-lg shadow-purple-950/50"
                : "glass text-slate-400 hover:text-slate-200"
            }`}
          >
            <Sun size={14} />
            Re-Emergence
          </button>
        </div>

        {/* Content paragraphs */}
        <div className="space-y-5">
          {(isEnd ? nativeEndParas : reEmergeParas).map((para, i) => (
            <div
              key={`${part}-${i}`}
              className={`p-5 md:p-6 rounded-2xl glass animate-fade-in transition-all duration-300 ${
                isEnd
                  ? "border border-red-950/40 hover:border-red-900/60"
                  : "border border-purple-950/40 hover:border-purple-900/60"
              }`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <p
                className={`text-base md:text-lg leading-relaxed ${
                  isEnd ? "text-slate-300" : "text-slate-200"
                }`}
              >
                {para}
              </p>
            </div>
          ))}
        </div>

        {/* Emergence attribution */}
        {!isEnd && (
          <p className="text-center mt-8 text-slate-700 text-xs italic animate-fade-in">
            Lyrical fragments inspired by Sound Tribe Sector 9 — used with appreciation
          </p>
        )}
      </div>
    </section>
  );
}
