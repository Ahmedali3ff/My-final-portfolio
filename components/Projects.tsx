"use client";
import { useEffect, useRef } from "react";
import { FiGithub, FiExternalLink, FiAlertCircle } from "react-icons/fi";
import { SiPython, SiScikitlearn } from "react-icons/si";
import { FiCpu, FiActivity, FiDatabase, FiShield } from "react-icons/fi";

const projects = [
  {
    id: "genshield",
    name: "GenShield",
    tagline: "AI-Powered Genomic Risk Assessment",
    fullTitle:
      "GenShield: An AI-Powered Genomic Risk Assessment Tool for Early Breast Cancer Prediction in Egyptian Women",
    description:
      "A machine learning research project designed to predict breast cancer risk using ML techniques, with a focus on supporting early risk assessment for Egyptian women. Presented as an ML research/prototype — not a clinical diagnostic system.",
    badge: "IEEE IC-SIT 2026",
    badgeColor: "blue",
    tags: [
      { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
      { name: "Machine Learning", icon: <FiCpu className="text-accent" /> },
      { name: "Scikit-learn", icon: <SiScikitlearn className="text-[#F7931E]" /> },
      { name: "Data Analysis", icon: <FiDatabase className="text-purple-400" /> },
    ],
    github: "https://github.com/Ahmedali3ff",
    demo: null,
    disclaimer: null,
    highlight: true,
  },
  {
    id: "creditguard",
    name: "CreditGuard",
    tagline: "ML Credit Risk Classification — Code Alpha",
    fullTitle: "CreditGuard — Machine Learning Credit Risk Assessment",
    description:
      "A machine learning project built during the Code Alpha internship. Classifies credit risk using supervised learning on real financial data, applying feature engineering, model training, and evaluation techniques.",
    badge: "Code Alpha Internship",
    badgeColor: "purple",
    tags: [
      { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
      { name: "Machine Learning", icon: <FiCpu className="text-accent" /> },
      { name: "Scikit-learn", icon: <SiScikitlearn className="text-[#F7931E]" /> },
      { name: "Credit Risk", icon: <FiShield className="text-violet-400" /> },
      { name: "Data Analysis", icon: <FiDatabase className="text-purple-400" /> },
    ],
    github: "https://github.com/Ahmedali3ff/creditguard-ml-Code-Alpha-",
    demo: null,
    disclaimer: null,
    highlight: false,
  },
  {
    id: "healthsync",
    name: "Health Sync",
    tagline: "AI Healthcare Report Assistant",
    fullTitle: "Health Sync — AI-Powered Medical Report Explainer",
    description:
      "An AI-powered healthcare assistant concept that allows users to upload or scan medical test reports and receive an AI-generated explanation of the results in more understandable language.",
    badge: "AI Project",
    badgeColor: "green",
    tags: [
      { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
      { name: "AI", icon: <FiCpu className="text-accent" /> },
      { name: "Document Processing", icon: <FiActivity className="text-emerald-400" /> },
    ],
    github: "https://github.com/Ahmedali3ff",
    demo: null,
    disclaimer:
      "For educational and informational purposes only. This tool is not a substitute for professional medical advice.",
    highlight: false,
  },
];

const badgeStyles: Record<string, string> = {
  blue: "bg-blue-500/15 text-blue-400",
  green: "bg-emerald-500/15 text-emerald-400",
  purple: "bg-violet-500/15 text-violet-400",
};

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add("visible");
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-24 px-4">
      <div ref={ref} className="section-reveal max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-slate-800" />
          <span className="text-accent text-xs uppercase tracking-widest font-semibold">Work</span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-14">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article
              key={p.id}
              className={`glass-card rounded-2xl p-6 flex flex-col gap-4 border transition-all duration-300 hover:-translate-y-1 hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5 ${
                p.highlight ? "border-accent/20" : "border-slate-800"
              }`}
            >
              {/* Header */}
              <div>
                <span
                  className={`inline-block text-xs px-2.5 py-1 rounded-full font-semibold mb-2 ${
                    badgeStyles[p.badgeColor] ?? badgeStyles.green
                  }`}
                >
                  {p.badge}
                </span>
                <h3 className="text-lg font-bold text-white leading-snug">{p.name}</h3>
                <p className="text-accent text-sm font-medium">{p.tagline}</p>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed flex-1">
                {p.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t.name}
                    className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-slate-800/60 text-slate-300 border border-slate-700/60"
                  >
                    {t.icon}
                    {t.name}
                  </span>
                ))}
              </div>

              {/* Disclaimer */}
              {p.disclaimer && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/[0.08] border border-amber-500/15 text-amber-400/80 text-xs">
                  <FiAlertCircle size={14} className="shrink-0 mt-0.5" />
                  <span>{p.disclaimer}</span>
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-3 pt-1">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-slate-700 text-slate-300 text-sm hover:border-accent/40 hover:text-accent transition-all duration-200"
                  >
                    <FiGithub size={14} />
                    GitHub
                  </a>
                )}
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/15 border border-accent/30 text-accent text-sm hover:bg-accent/25 transition-all duration-200"
                  >
                    <FiExternalLink size={14} />
                    View Project
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
