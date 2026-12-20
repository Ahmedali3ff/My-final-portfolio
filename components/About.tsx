"use client";
import { useEffect, useRef } from "react";
import { FiCpu, FiCode, FiAward, FiBriefcase } from "react-icons/fi";

const stats = [
  { icon: <FiCpu size={20} />, label: "AI & ML Focus", value: "Core" },
  { icon: <FiCode size={20} />, label: "Featured Projects", value: "3" },
  { icon: <FiAward size={20} />, label: "Verified certificates", value: "3" },
  { icon: <FiBriefcase size={20} />, label: "Internships", value: "2" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible"); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 px-4">
      <div ref={ref} className="section-reveal max-w-5xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-slate-800" />
          <span className="text-accent text-xs uppercase tracking-widest font-semibold">About</span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-14">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Text */}
          <div className="space-y-5 text-slate-400 leading-relaxed">
            <p>
              I&apos;m an{" "}
              <span className="text-accent font-medium">
                AI &amp; Machine Learning developer
              </span>{" "}
              focused on building intelligent systems with Python and modern
              machine learning technologies.
            </p>
            <p>
              My work combines machine learning, artificial intelligence, data
              analysis, and web development to turn technical ideas into useful
              real-world applications.
            </p>
            <p>
              I&apos;m particularly interested in applying AI to{" "}
              <span className="text-slate-200">healthcare</span>,{" "}
              <span className="text-slate-200">intelligent systems</span>, and
              practical software solutions — with a commitment to making
              technology accessible and impactful.
            </p>
            <p>
              Accepted to{" "}
              <span className="text-accent font-medium">
                The Knowledge Society (TKS) in July 2026
              </span>
              ; enrollment was not taken up. TKS is a global program for
              ambitious young innovators whose alumni have interned at NASA,
              Neuralink, and OpenAI.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass-card rounded-2xl p-5 flex flex-col gap-2 hover:border-accent/20 border border-slate-800 transition-all duration-300 group"
              >
                <div className="text-accent group-hover:scale-110 transition-transform duration-200">
                  {s.icon}
                </div>
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-slate-500 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
