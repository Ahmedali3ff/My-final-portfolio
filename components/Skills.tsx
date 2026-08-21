"use client";
import { useEffect, useRef } from "react";
import {
  SiPython, SiTensorflow, SiPytorch, SiScikitlearn,
  SiPandas, SiNumpy, SiJavascript, SiTypescript,
  SiReact, SiNodedotjs, SiHtml5, SiCss, SiGit, SiGithub,
} from "react-icons/si";
import { FiCpu, FiDatabase, FiTrendingUp } from "react-icons/fi";

const categories = [
  {
    title: "Programming",
    skills: [
      { name: "Python", icon: <SiPython />, color: "#3776AB" },
      { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
      { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      { name: "TensorFlow", icon: <SiTensorflow />, color: "#FF6F00" },
      { name: "PyTorch", icon: <SiPytorch />, color: "#EE4C2C" },
      { name: "Scikit-learn", icon: <SiScikitlearn />, color: "#F7931E" },
      { name: "Pandas", icon: <SiPandas />, color: "#150458" },
      { name: "NumPy", icon: <SiNumpy />, color: "#013243" },
    ],
  },
  {
    title: "AI & Data",
    skills: [
      { name: "Supervised Learning", icon: <FiCpu />, color: "#38bdf8" },
      { name: "Classification", icon: <FiTrendingUp />, color: "#818cf8" },
      { name: "Feature Engineering", icon: <FiDatabase />, color: "#34d399" },
      { name: "Data Preprocessing", icon: <FiDatabase />, color: "#fb923c" },
      { name: "Model Evaluation", icon: <FiTrendingUp />, color: "#a78bfa" },
    ],
  },
  {
    title: "Web & Tools",
    skills: [
      { name: "React", icon: <SiReact />, color: "#61DAFB" },
      { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },
      { name: "HTML5", icon: <SiHtml5 />, color: "#E34F26" },
      { name: "CSS3", icon: <SiCss />, color: "#1572B6" },
      { name: "Git", icon: <SiGit />, color: "#F05032" },
      { name: "GitHub", icon: <SiGithub />, color: "#ffffff" },
    ],
  },
];

export default function Skills() {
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
    <section id="skills" className="py-24 px-4 bg-surface/30">
      <div ref={ref} className="section-reveal max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-slate-800" />
          <span className="text-accent text-xs uppercase tracking-widest font-semibold">Skills</span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-14">
          Skills &amp; Technologies
        </h2>

        <div className="space-y-10">
          {categories.map((cat) => (
            <div key={cat.title}>
              <h3 className="text-slate-400 text-xs uppercase tracking-widest font-semibold mb-5 flex items-center gap-2">
                <span className="h-px w-6 bg-accent/40" />
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-2.5 px-4 py-2.5 glass-card rounded-xl border border-slate-800 hover:border-accent/25 transition-all duration-200 hover:-translate-y-0.5 cursor-default"
                  >
                    <span
                      className="text-lg transition-transform duration-200 group-hover:scale-110"
                      style={{ color: skill.color }}
                    >
                      {skill.icon}
                    </span>
                    <span className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
