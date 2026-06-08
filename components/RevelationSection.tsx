"use client";

import { useState } from "react";
import { BookOpen, ChevronDown } from "lucide-react";

const accordionSections = [
  {
    title: "The Point Isn't 'Everything Gets Worse Forever'",
    gradient: "from-amber-500 to-orange-600",
    accent: "#f59e0b",
    lines: [
      "Evil systems appear unbeatable — until they collapse.",
      "Empires fall. Oppression expires. Violence consumes itself.",
      "Revelation's visions of beast-power are not celebrations of domination —",
      "they're autopsies of systems that were already dying.",
      "",
      "The beast makes war. The Lamb endures.",
      "But the beast is the one who ends.",
    ],
  },
  {
    title: "Power Can't Save the World — Love Can",
    gradient: "from-rose-500 to-pink-600",
    accent: "#f43f5e",
    lines: [
      "The beastly way: coercion, violence, fear, propaganda.",
      "The Lamb's way: vulnerability, truth, justice, sacrificial love.",
      "",
      "The Lamb wins — not by becoming a beast — but by remaining the Lamb.",
      "",
      "This is not weakness. This is the most subversive power in the universe.",
    ],
  },
  {
    title: "Resistance Isn't Futile — It's Sacred",
    gradient: "from-purple-500 to-indigo-600",
    accent: "#8b5cf6",
    lines: [
      "Don't bow.",
      "Don't sell your conscience.",
      "Don't mistake empire for God.",
      "Don't lose your humanity.",
      "Don't surrender your soul to fear.",
      "",
      "Revelation was written to the oppressed.",
      "The message was simple: faithfulness itself is power.",
    ],
  },
  {
    title: "The Alternative Kingdom Vision",
    gradient: "from-cyan-500 to-blue-600",
    accent: "#06b6d4",
    lines: [
      "Revelation ends not with escape — but with renewal.",
      "Heaven comes to earth. Matter matters. Bodies matter.",
      "",
      "The new city has no temple — God is fully present.",
      "No sun needed — the Lamb is the light.",
      "The gates are never shut — welcome is permanent.",
      "",
      "No violence. No exploitation. No tears. No death. No domination.",
      "Just restored relationship.",
    ],
  },
  {
    title: "The Most Radical Line",
    gradient: "from-emerald-500 to-green-600",
    accent: "#10b981",
    lines: [
      '"Behold, I am making all things new."',
      "",
      "Not 'all new things' — all things NEW.",
      "",
      "That is redemption, not replacement.",
      "That is resurrection, not deletion.",
      "That is the whole story, told in one sentence.",
    ],
  },
];

const summaryItems = [
  "Empire is not God",
  "Fear doesn't rule",
  "Humans aren't commodities",
  "Life is restored",
  "Justice is real",
  "Community replaces domination",
  "Love outlasts violence",
  "Hope is not naive — it's the hardest thing of all",
];

export default function RevelationSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [finalRevealed, setFinalRevealed] = useState(false);

  return (
    <section id="revelation" className="min-h-screen py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#031408] to-[#050510]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-emerald-950/20 rounded-full blur-[130px]" />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium tracking-[0.18em] uppercase mb-5">
            <BookOpen size={11} />
            Path III
          </div>
          <h2 className="font-serif text-5xl md:text-6xl text-white mb-3 tracking-tight">
            Revelation
          </h2>
          <p className="text-slate-500 text-base">
            Not a horror story. A manifesto of defiant hope.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-2.5 mb-12">
          {accordionSections.map(({ title, gradient, accent, lines }, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden glass animate-fade-in"
              style={{
                animationDelay: `${i * 80}ms`,
                borderColor: openIdx === i ? `${accent}35` : "rgba(255,255,255,0.06)",
              }}
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-1 h-10 rounded-full bg-gradient-to-b ${gradient} flex-shrink-0`}
                  />
                  <h3 className="font-serif text-base md:text-lg text-slate-200 leading-snug">
                    {title}
                  </h3>
                </div>
                <ChevronDown
                  size={17}
                  className={`text-slate-500 flex-shrink-0 transition-transform duration-300 ${
                    openIdx === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIdx === i && (
                <div className="px-5 pb-5 pt-1 border-t border-white/5 space-y-1">
                  {lines.map((line, j) =>
                    line === "" ? (
                      <div key={j} className="h-2" />
                    ) : (
                      <p
                        key={j}
                        className={`font-lora italic text-sm md:text-base leading-relaxed animate-fade-in ${
                          line.startsWith('"')
                            ? "text-white text-base md:text-lg"
                            : "text-slate-300"
                        }`}
                        style={{ animationDelay: `${j * 40}ms` }}
                      >
                        {line}
                      </p>
                    )
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Summary grid */}
        <div className="glass rounded-3xl p-7 md:p-9 mb-8 border border-emerald-500/10">
          <h3 className="font-serif text-2xl text-emerald-400 text-center mb-6">
            A World Where...
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {summaryItems.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl bg-emerald-950/25 animate-fade-in"
                style={{ animationDelay: `${i * 45}ms` }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                <p className="text-slate-300 text-sm leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final thought */}
        {!finalRevealed ? (
          <div className="text-center">
            <button
              onClick={() => setFinalRevealed(true)}
              className="px-7 py-3 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-sm font-medium hover:bg-emerald-500/25 hover:scale-105 transition-all duration-300"
            >
              Reveal Final Thought
            </button>
          </div>
        ) : (
          <div className="glass rounded-3xl p-8 text-center border border-emerald-500/20 animate-fade-in">
            <p className="font-serif text-xl md:text-2xl text-white mb-4 leading-relaxed">
              Revelation is a book about courage, moral imagination, and defiant hope.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              It doesn't tell you the end of the story so you'll give up. It tells you
              the end of the story so you'll have the courage to live faithfully right
              now — in the middle — where the beast still seems to reign and the Lamb
              still seems vulnerable.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
