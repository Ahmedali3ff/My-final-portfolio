"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { FiX, FiExternalLink, FiAward } from "react-icons/fi";
import { certificates } from "@/lib/data";

const categoryColors: Record<string, string> = {
  ML: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  AI: "bg-cyan-500/15 text-cyan-400 border-cyan-500/20",
  Achievement: "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  Hackathon: "bg-purple-500/15 text-purple-400 border-purple-500/20",
  Science: "bg-indigo-500/15 text-indigo-400 border-indigo-500/20",
  Security: "bg-red-500/15 text-red-400 border-red-500/20",
  Program: "bg-green-500/15 text-green-400 border-green-500/20",
  Leadership: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
};

export default function Certificates() {
  const [selected, setSelected] = useState<(typeof certificates)[0] | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible"); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Close modal on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null); };
    if (selected) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selected]);

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  return (
    <section id="certificates" className="py-24 px-4">
      <div ref={ref} className="section-reveal max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-slate-800" />
          <span className="text-accent text-xs uppercase tracking-widest font-semibold">Credentials</span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-14">
          Certificates &amp; Achievements
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert) => (
            <button
              key={cert.id}
              onClick={() => setSelected(cert)}
              className="group glass-card rounded-2xl overflow-hidden border border-slate-800 hover:border-accent/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5 text-left"
              aria-label={`View certificate: ${cert.title}`}
            >
              {/* Image preview */}
              <div className="relative h-44 bg-slate-900 overflow-hidden">
                <Image
                  src={cert.image}
                  alt={`Certificate: ${cert.title}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1117] via-transparent to-transparent" />
                {/* Category badge */}
                <div className="absolute top-3 right-3">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full border font-medium ${
                      categoryColors[cert.category] || "bg-slate-800 text-slate-400 border-slate-700"
                    }`}
                  >
                    {cert.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm leading-snug mb-1 line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-slate-500 text-xs mb-2">{cert.organization}</p>
                <div className="flex items-center justify-between">
                  <span className="text-accent text-xs font-medium line-clamp-1">{cert.badge}</span>
                  {cert.date && (
                    <span className="text-slate-600 text-xs">{cert.date}</span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className="relative glass-card rounded-2xl overflow-hidden max-w-2xl w-full border border-slate-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            style={{
              animation: "modalIn 0.25s ease-out forwards",
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Close modal"
            >
              <FiX size={18} />
            </button>

            {/* Image */}
            <div className="relative h-72 sm:h-96 bg-slate-900">
              <Image
                src={selected.image}
                alt={`Certificate: ${selected.title}`}
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 100vw, 672px"
                priority
              />
            </div>

            {/* Info */}
            <div className="p-6">
              <div className="flex items-start gap-3 mb-3">
                <FiAward size={20} className="text-accent shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-white font-bold text-lg leading-tight">{selected.title}</h3>
                  <p className="text-slate-400 text-sm mt-1">{selected.organization}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-accent text-sm font-medium">{selected.badge}</span>
                {selected.date && (
                  <span className="text-slate-500 text-sm">{selected.date}</span>
                )}
              </div>
              {selected.verifyUrl && (
                <a
                  href={selected.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm text-accent hover:underline"
                >
                  <FiExternalLink size={14} />
                  Verify Certificate
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </section>
  );
}
