"use client";

import { useState } from "react";
import { Mountain, Heart, BookOpen } from "lucide-react";

type Tab = "beatitudes" | "teachings" | "prayer";

const beatitudes = [
  {
    blessing: "Blessed are the poor in spirit,",
    promise: "for theirs is the kingdom of heaven.",
  },
  {
    blessing: "Blessed are those who mourn,",
    promise: "for they will be comforted.",
  },
  {
    blessing: "Blessed are the meek,",
    promise: "for they will inherit the earth.",
  },
  {
    blessing: "Blessed are those who hunger and thirst for righteousness,",
    promise: "for they will be filled.",
  },
  {
    blessing: "Blessed are the merciful,",
    promise: "for they will be shown mercy.",
  },
  {
    blessing: "Blessed are the pure in heart,",
    promise: "for they will see God.",
  },
  {
    blessing: "Blessed are the peacemakers,",
    promise: "for they will be called children of God.",
  },
  {
    blessing: "Blessed are those who are persecuted because of righteousness,",
    promise: "for theirs is the kingdom of heaven.",
  },
];

const teachings = [
  {
    title: "Salt and Light",
    mark: "✦",
    body: '"You are the salt of the earth... You are the light of the world. A town built on a hill cannot be hidden." Be present. Illuminate. Season the world with what is good — not as a performance, but as a nature.',
  },
  {
    title: "Love Your Enemies",
    mark: "♡",
    body: '"Love your enemies and pray for those who persecute you." This is perhaps the most radical teaching in human history — that love must extend even to those who wish us harm. It redefines love itself.',
  },
  {
    title: "Do Not Judge",
    mark: "◎",
    body: '"Do not judge, or you too will be judged. For in the same way you judge others, you will be judged." Attend to the plank in your own eye before the speck in another\'s. Mercy begins with honesty about ourselves.',
  },
  {
    title: "Ask, Seek, Knock",
    mark: "∞",
    body: '"Ask and it will be given to you; seek and you will find; knock and the door will be opened to you." This is not a formula — it is an invitation into receptivity. Into the posture of a life open to grace.',
  },
  {
    title: "The Golden Rule",
    mark: "◈",
    body: '"Do to others what you would have them do to you." The entire law and the prophets summed up in one sentence. Simple. Enormous. A lifetime of practice compressed into ten words.',
  },
];

const lordsPrayer = [
  { text: "Our Father in heaven,", indent: false },
  { text: "hallowed be your name,", indent: false },
  { text: "your kingdom come,", indent: false },
  { text: "your will be done,", indent: false },
  { text: "on earth as it is in heaven.", indent: true },
  { text: "Give us today our daily bread.", indent: false },
  { text: "And forgive us our debts,", indent: false },
  { text: "as we also have forgiven our debtors.", indent: true },
  { text: "And lead us not into temptation,", indent: false },
  { text: "but deliver us from the evil one.", indent: true },
];

const tabs = [
  { id: "beatitudes" as Tab, label: "Beatitudes", icon: Mountain },
  { id: "teachings" as Tab, label: "Teachings", icon: Heart },
  { id: "prayer" as Tab, label: "The Prayer", icon: BookOpen },
];

export default function SermonSection() {
  const [tab, setTab] = useState<Tab>("beatitudes");
  const [expanded, setExpanded] = useState<number | null>(null);

  const handleTabChange = (t: Tab) => {
    setTab(t);
    setExpanded(null);
  };

  return (
    <section id="sermon" className="min-h-screen py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#100b00] to-[#050510]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-amber-950/20 rounded-full blur-[130px]" />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium tracking-[0.18em] uppercase mb-5">
            <Mountain size={11} />
            Path II
          </div>
          <h2 className="font-serif text-5xl md:text-6xl text-white mb-3 tracking-tight">
            The Sermon
          </h2>
          <p className="text-slate-500 text-base">
            The mountain where teaching became revolution.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-full glass mx-auto w-fit mb-10">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => handleTabChange(id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                tab === id
                  ? "bg-amber-500 text-white shadow-lg shadow-amber-500/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </div>

        {/* Beatitudes */}
        {tab === "beatitudes" && (
          <div className="space-y-2.5">
            {beatitudes.map(({ blessing, promise }, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl glass border border-amber-500/10 hover:border-amber-500/25 transition-all duration-300 animate-fade-in cursor-pointer group"
                style={{ animationDelay: `${i * 55}ms` }}
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center flex-shrink-0 text-amber-400 font-serif text-sm font-bold mt-0.5">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-lora text-base md:text-lg text-slate-200 italic leading-relaxed">
                      {blessing}
                    </p>
                    {expanded === i && (
                      <p className="font-lora text-amber-300/80 italic text-base mt-1.5 leading-relaxed animate-fade-in">
                        {promise}
                      </p>
                    )}
                  </div>
                  <span
                    className={`text-slate-600 text-base flex-shrink-0 mt-1 transition-transform duration-300 ${
                      expanded === i ? "rotate-90" : ""
                    }`}
                  >
                    ›
                  </span>
                </div>
              </div>
            ))}
            <p className="text-center text-slate-700 text-xs mt-4 tracking-wide">
              Tap each to reveal the promise — Matthew 5:3–12
            </p>
          </div>
        )}

        {/* Teachings */}
        {tab === "teachings" && (
          <div className="space-y-3">
            {teachings.map(({ title, mark, body }, i) => (
              <div
                key={i}
                className="rounded-2xl glass border border-amber-500/10 overflow-hidden cursor-pointer hover:border-amber-500/22 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${i * 70}ms` }}
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                <div className="flex items-center justify-between p-5 gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-amber-500 text-lg leading-none">{mark}</span>
                    <h3 className="font-serif text-lg md:text-xl text-amber-300/90">
                      {title}
                    </h3>
                  </div>
                  <span
                    className={`text-slate-500 text-base flex-shrink-0 transition-transform duration-300 ${
                      expanded === i ? "rotate-90" : ""
                    }`}
                  >
                    ›
                  </span>
                </div>
                {expanded === i && (
                  <div className="px-5 pb-5 pt-3 border-t border-amber-500/10 text-slate-300 text-sm leading-relaxed animate-fade-in">
                    {body}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Lord's Prayer */}
        {tab === "prayer" && (
          <div className="glass rounded-3xl p-8 md:p-12 text-center border border-amber-500/12">
            <div className="text-amber-500/20 font-serif text-[6rem] leading-none mb-2 select-none">
              "
            </div>
            <div className="space-y-2 mb-4">
              {lordsPrayer.map(({ text, indent }, i) => (
                <p
                  key={i}
                  className={`font-lora italic leading-relaxed animate-fade-in ${
                    indent
                      ? "text-amber-300/65 text-sm pl-6 md:pl-12"
                      : "text-slate-200 text-base md:text-lg"
                  }`}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  {text}
                </p>
              ))}
            </div>
            <div className="text-amber-500/20 font-serif text-[6rem] leading-none select-none">
              "
            </div>
            <p className="text-slate-600 text-xs tracking-widest mt-2">
              Matthew 6:9–13
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
