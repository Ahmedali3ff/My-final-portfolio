"use client";
import { useEffect, useRef } from "react";
import { FiTrendingUp, FiAward, FiStar, FiCode, FiGlobe } from "react-icons/fi";
import { achievements } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  trophy: <FiTrendingUp size={22} />,
  award: <FiAward size={22} />,
  star: <FiStar size={22} />,
  code: <FiCode size={22} />,
  globe: <FiGlobe size={22} />,
  medal: <FiAward size={22} />,
};

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  blue: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20" },
  green: { bg: "bg-green-500/10", text: "text-green-400", border: "border-green-500/20" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/20" },
  cyan: { bg: "bg-cyan-500/10", text: "text-cyan-400", border: "border-cyan-500/20" },
  orange: { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500/20" },
  indigo: { bg: "bg-indigo-500/10", text: "text-indigo-400", border: "border-indigo-500/20" },
};

export default function Achievements() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="achievements" className="py-24 px-4 bg-surface/20">
      <div ref={ref} className="section-reveal max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-slate-800" />
          <span className="text-accent text-xs uppercase tracking-widest font-semibold">Honours</span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-14">
          Achievements &amp; Recognition
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((a) => {
            const c = colorMap[a.color] || colorMap.blue;
            return (
              <div
                key={a.id}
                className={`glass-card rounded-2xl p-5 border ${c.border} hover:border-opacity-60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                style={{ boxShadow: "none" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 30px rgba(0,0,0,0.3)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <div className={`w-11 h-11 rounded-xl ${c.bg} ${c.text} flex items-center justify-center mb-4`}>
                  {iconMap[a.icon]}
                </div>
                <h3 className="text-white font-bold text-base mb-1 leading-snug">{a.title}</h3>
                <p className={`${c.text} text-xs font-semibold mb-3 uppercase tracking-wide`}>{a.subtitle}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{a.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
