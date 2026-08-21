"use client";
import { useEffect, useRef } from "react";
import { FiBriefcase, FiCalendar, FiMapPin, FiChevronRight } from "react-icons/fi";

const experiences = [
  {
    id: "flyrank",
    role: "Machine Learning Intern",
    company: "FlyRank",
    type: "Internship",
    period: "July 2026 – Present",
    location: "Remote",
    bullets: [
      "Built and evaluated machine learning models for real-world search and content intelligence problems.",
      "Worked with 30K rows and 28 features across client-level data to develop and evaluate predictive models.",
      "Achieved 82.18% accuracy and 91.24% ROC-AUC using a random split with a Logistic Regression baseline.",
      "Performed client-grouped validation with zero client overlap — 75.61% accuracy and 84.97% ROC-AUC on unseen clients.",
      "Compared random vs. client-grouped validation strategies to build a more reliable evaluation process.",
      "Applied data analysis, feature engineering, model evaluation, and validation throughout the full ML workflow.",
    ],
    tags: [
      "Python",
      "Logistic Regression",
      "ROC-AUC",
      "Feature Engineering",
      "Model Evaluation",
      "Client-Grouped Validation",
      "Scikit-learn",
    ],
    current: true,
  },
  {
    id: "codealpha",
    role: "Machine Learning Trainee",
    company: "Code Alpha",
    type: "Internship",
    period: "2026",
    location: "Remote",
    bullets: [
      "Completed a machine learning training program covering core ML concepts and practical model building.",
      "Applied supervised learning techniques on real-world datasets.",
      "Built and evaluated classification models using Python and Scikit-learn.",
    ],
    tags: ["Python", "Machine Learning", "Supervised Learning", "Scikit-learn", "Data Science"],
    current: false,
  },
];

export default function Experience() {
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
    <section id="experience" className="py-24 px-4 bg-surface/20">
      <div ref={ref} className="section-reveal max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-slate-800" />
          <span className="text-accent text-xs uppercase tracking-widest font-semibold">
            Experience
          </span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-14">
          Internships &amp; Experience
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-slate-700 to-transparent hidden sm:block" />

          <div className="space-y-6">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative sm:pl-16">
                {/* Timeline dot */}
                <div className="absolute left-4 top-6 w-4 h-4 rounded-full border-2 border-accent bg-[#080a0f] hidden sm:block" />

                <article className="glass-card rounded-2xl p-6 border border-slate-800 hover:border-accent/20 transition-all duration-300">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <FiBriefcase size={15} className="text-accent" />
                        <h3 className="text-white font-bold text-lg">{exp.role}</h3>
                        {exp.current && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 font-medium">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-accent font-semibold">{exp.company}</p>
                    </div>
                    <div className="flex flex-col gap-1 text-slate-500 text-sm shrink-0">
                      <span className="flex items-center gap-1.5">
                        <FiCalendar size={13} />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FiMapPin size={13} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-2 mb-5">
                    {exp.bullets.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-400 text-sm leading-relaxed">
                        <FiChevronRight
                          size={14}
                          className="text-accent shrink-0 mt-0.5"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-lg bg-slate-800/60 text-slate-400 border border-slate-700/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
