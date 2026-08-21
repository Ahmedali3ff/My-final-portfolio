"use client";
import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.35, rootMargin: "-80px 0px -40% 0px" }
    );
    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 transition-all duration-300 ${
        scrolled ? "pt-3" : "pt-5"
      }`}
    >
      <nav
        className={`glass rounded-full px-6 py-3 flex items-center gap-6 transition-all duration-300 ${
          scrolled ? "shadow-lg shadow-black/40" : ""
        }`}
        style={{ maxWidth: "calc(100vw - 2rem)" }}
      >
        {/* Logo */}
        <button
          onClick={() => handleNav("#home")}
          className="flex items-center gap-2 shrink-0"
          aria-label="Go to top"
        >
          <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent font-bold text-xs">
            AA
          </div>
          <span className="font-semibold text-slate-100 text-sm hidden sm:inline">
            Ahmed Ali
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label }) => {
            const id = href.replace("#", "");
            return (
              <li key={href}>
                <button
                  onClick={() => handleNav(href)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    active === id
                      ? "bg-accent/15 text-accent"
                      : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
                  }`}
                >
                  {label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Get in touch */}
        <button
          onClick={() => handleNav("#contact")}
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-slate-100 transition-all duration-200 shrink-0"
        >
          Get in touch
        </button>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-slate-300 hover:text-white transition-colors p-1"
          aria-label="Toggle menu"
        >
          {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-4 right-4 mt-2 glass rounded-2xl p-4 flex flex-col gap-1 shadow-xl shadow-black/60">
          {navLinks.map(({ href, label }) => {
            const id = href.replace("#", "");
            return (
              <button
                key={href}
                onClick={() => handleNav(href)}
                className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active === id
                    ? "bg-accent/15 text-accent"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {label}
              </button>
            );
          })}
          <button
            onClick={() => handleNav("#contact")}
            className="mt-2 px-4 py-2.5 rounded-xl bg-white text-black text-sm font-semibold hover:bg-slate-100 transition-all duration-200"
          >
            Get in touch
          </button>
        </div>
      )}
    </header>
  );
}
