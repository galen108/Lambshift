"use client";

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

const PATHS = [
  { label: "Serenity", color: "#3b82f6", id: "serenity" },
  { label: "The Sermon", color: "#d4af37", id: "sermon" },
  { label: "Revelation", color: "#10b981", id: "revelation" },
  { label: "Emergence", color: "#ec4899", id: "emergence" },
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type Particle = {
      x: number;
      y: number;
      r: number;
      speed: number;
      opacity: number;
      hue: number;
    };

    const particles: Particle[] = Array.from({ length: 180 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.2,
      speed: Math.random() * 0.25 + 0.08,
      opacity: Math.random() * 0.7 + 0.2,
      hue: Math.random() * 60 + 220, // blue-purple range
    }));

    let animId: number;
    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.004;

      for (const p of particles) {
        p.y -= p.speed;
        if (p.y < -4) {
          p.y = canvas.height + 4;
          p.x = Math.random() * canvas.width;
        }
        const flicker = Math.sin(t * 2.5 + p.x * 0.01) * 0.15 + 0.85;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 70%, 75%, ${p.opacity * flicker})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Deep cosmic gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#0c0520] to-[#050510]" />

      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-950/30 rounded-full blur-[130px] animate-pulse-slow" />
      <div
        className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-blue-950/25 rounded-full blur-[110px] animate-pulse-slow"
        style={{ animationDelay: "1.5s" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-950/20 rounded-full blur-[150px]" />

      {/* Star canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-55" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-8 inline-flex items-center gap-2.5 px-5 py-2 rounded-full glass text-xs font-medium text-slate-400 tracking-[0.2em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          Four Paths. One Horizon.
        </div>

        <h1 className="font-serif text-[clamp(4rem,16vw,9rem)] font-bold text-white mb-6 tracking-[-0.02em] leading-none">
          LAMB
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
            SHIFT
          </span>
        </h1>

        <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-3 leading-relaxed font-light">
          A convergence of stillness, sacred teaching, prophetic vision, and
          societal renewal.
        </p>
        <p className="text-slate-500 text-sm max-w-lg mx-auto mb-14 leading-relaxed">
          Four distinct paths woven into one horizon — each offering its own
          light, its own language, its own way of seeing the world whole again.
        </p>

        {/* Path indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto mb-14">
          {PATHS.map(({ label, color, id }, i) => (
            <button
              key={id}
              onClick={() =>
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-3 py-3 rounded-xl glass text-xs font-medium text-slate-300 text-center hover:scale-105 transition-all duration-300 animate-fade-in group"
              style={{
                animationDelay: `${i * 90}ms`,
                borderColor: `${color}28`,
              }}
            >
              <div
                className="w-2 h-2 rounded-full mx-auto mb-2 transition-all group-hover:scale-150"
                style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}88` }}
              />
              {label}
            </button>
          ))}
        </div>

        <button
          onClick={() =>
            document.getElementById("serenity")?.scrollIntoView({ behavior: "smooth" })
          }
          className="text-slate-600 hover:text-slate-400 transition-colors flex flex-col items-center gap-1.5 mx-auto text-xs tracking-widest uppercase"
        >
          <span>Begin</span>
          <ChevronDown size={18} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
}
