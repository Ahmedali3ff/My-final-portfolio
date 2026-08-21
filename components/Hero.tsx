"use client";
import { useEffect, useRef } from "react";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiArrowRight,
  FiDownload,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    setTimeout(() => el.classList.add("opacity-100", "translate-y-0"), 100);
  }, []);

  const socials = [
    {
      icon: <FiGithub size={18} />,
      href: "https://github.com/Ahmedali3ff",
      label: "GitHub",
    },
    {
      icon: <FiLinkedin size={18} />,
      href: "https://www.linkedin.com/in/ahmed-ali-160928328/",
      label: "LinkedIn",
    },
    {
      icon: <FiMail size={18} />,
      href: "mailto:ahmedalwekil467@gmail.com",
      label: "Email",
    },
    {
      icon: <FaWhatsapp size={18} />,
      href: "https://wa.me/201013469945",
      label: "WhatsApp",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-28 pb-16 overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-accent/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(rgba(56,189,248,0.4) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div
        ref={containerRef}
        className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto opacity-0 translate-y-8 transition-all duration-700 ease-out"
      >
        {/* Location badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-glow text-sm text-slate-400 mb-8">
          <FiMapPin size={13} className="text-accent" />
          <span>Egypt</span>
        </div>

        {/* Main heading */}
        <h1 className="font-extrabold tracking-tight leading-none mb-4">
          <span
            className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white"
            style={{ animationDelay: "0.1s" }}
          >
            Ahmed Ali
          </span>
          <span
            className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gradient mt-1"
            style={{ animationDelay: "0.2s" }}
          >
            Elwekil
          </span>
        </h1>

        {/* Role */}
        <p className="text-sm sm:text-base uppercase tracking-[0.25em] text-accent font-semibold mb-5 mt-2">
          AI &amp; Machine Learning Developer
        </p>

        {/* Stack line */}
        <p className="text-slate-500 text-sm tracking-widest uppercase mb-6">
          Python&nbsp;•&nbsp;Machine Learning&nbsp;•&nbsp;Intelligent Systems&nbsp;•&nbsp;Web
        </p>

        {/* Description */}
        <p className="text-slate-400 max-w-xl text-base sm:text-lg leading-relaxed mb-10">
          I build intelligent systems and machine learning solutions that turn
          data into practical, real-world applications.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mb-10 w-full sm:w-auto justify-center">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-slate-100 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            View Projects
            <FiArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="/Ahmed_Ali_CV.pdf"
            download
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full glass border border-slate-700 text-slate-200 font-semibold text-sm hover:border-accent/40 hover:text-accent transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <FiDownload size={16} />
            Download CV
          </a>
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-accent hover:border-accent/40 border border-slate-800 transition-all duration-200 hover:scale-110"
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-14 flex flex-col items-center gap-1 text-slate-600">
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-slate-600 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
