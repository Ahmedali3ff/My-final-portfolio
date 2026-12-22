"use client";
import { useState, useRef, useEffect } from "react";
import {
  FiGithub, FiLinkedin, FiMail, FiSend, FiUser, FiMessageSquare,
} from "react-icons/fi";

type FormState = "idle" | "loading" | "success" | "error" | "offline";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required.";
    else if (name.trim().length < 2) e.name = "Name must be at least 2 characters.";
    if (!email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address.";
    if (!message.trim()) e.message = "Message is required.";
    else if (message.trim().length < 10) e.message = "Message must be at least 10 characters.";
    else if (message.trim().length > 2000) e.message = "Message is too long (max 2000 chars).";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setFormState("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      });

      if (res.ok) {
        setFormState("success");
        setName(""); setEmail(""); setMessage("");
      } else if (res.status === 503) {
        setFormState("offline");
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  const socials = [
    { icon: <FiGithub size={18} />, href: "https://github.com/Ahmedali3ff", label: "GitHub" },
    { icon: <FiLinkedin size={18} />, href: "https://www.linkedin.com/in/ahmed-ali-160928328/", label: "LinkedIn" },
    { icon: <FiMail size={18} />, href: "mailto:ahmedalwekil467@gmail.com", label: "Email" },
  ];

  return (
    <section id="contact" className="py-24 px-4">
      <div ref={ref} className="section-reveal max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-slate-800" />
          <span className="text-accent text-xs uppercase tracking-widest font-semibold">Contact</span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Let&apos;s Build Something Intelligent
          </h2>
          <p className="text-slate-400 text-base max-w-md mx-auto">
            Have a project, idea, or opportunity? Let&apos;s connect.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left: info */}
          <div className="space-y-8">
            <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center text-accent border border-slate-700 group-hover:border-accent/40 transition-all">
                    {s.icon}
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors">
                      {s.label}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="glass-card rounded-2xl p-5 border border-slate-800">
              <p className="text-slate-400 text-sm leading-relaxed">
                I&apos;m currently open to{" "}
                <span className="text-accent font-medium">
                  internships, collaborations, and AI/ML projects
                </span>
                . Feel free to reach out about anything.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800">
            {formState === "success" ? (
              <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-400">
                  <FiSend size={24} />
                </div>
                <h3 className="text-white font-bold text-lg">Message Sent!</h3>
                <p className="text-slate-400 text-sm">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => setFormState("idle")}
                  className="mt-2 text-accent text-sm hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : formState === "offline" ? (
              <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
                <div className="w-14 h-14 rounded-full bg-sky-500/15 flex items-center justify-center text-accent">
                  <FiMail size={24} />
                </div>
                <h3 className="text-white font-bold text-lg">Email me directly</h3>
                <p className="text-slate-400 text-sm">
                  The form is not connected to a mail service right now. Write to me
                  and it reaches the same inbox.
                </p>
                <a
                  href="mailto:ahmedalwekil467@gmail.com?subject=Portfolio%20contact"
                  className="mt-1 inline-flex items-center gap-2 py-3 px-5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-slate-100 transition-all"
                >
                  <FiMail size={15} />
                  ahmedalwekil467@gmail.com
                </a>
                <button
                  onClick={() => setFormState("idle")}
                  className="mt-1 text-accent text-sm hover:underline"
                >
                  Try the form again
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-slate-300 text-sm font-medium mb-2">
                    Name
                  </label>
                  <div className="relative">
                    <FiUser size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })); }}
                      placeholder="Your name"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/60 border text-slate-100 placeholder-slate-600 text-sm outline-none transition-all focus:ring-1 focus:ring-accent/50 ${errors.name ? "border-red-500/60" : "border-slate-700 focus:border-accent/40"}`}
                      disabled={formState === "loading"}
                      autoComplete="name"
                    />
                  </div>
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-slate-300 text-sm font-medium mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <FiMail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })); }}
                      placeholder="your@email.com"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/60 border text-slate-100 placeholder-slate-600 text-sm outline-none transition-all focus:ring-1 focus:ring-accent/50 ${errors.email ? "border-red-500/60" : "border-slate-700 focus:border-accent/40"}`}
                      disabled={formState === "loading"}
                      autoComplete="email"
                    />
                  </div>
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-slate-300 text-sm font-medium mb-2">
                    Message
                  </label>
                  <div className="relative">
                    <FiMessageSquare size={15} className="absolute left-3.5 top-3.5 text-slate-500 pointer-events-none" />
                    <textarea
                      id="contact-message"
                      value={message}
                      onChange={(e) => { setMessage(e.target.value); setErrors((p) => ({ ...p, message: "" })); }}
                      placeholder="Tell me about your project or idea..."
                      rows={5}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/60 border text-slate-100 placeholder-slate-600 text-sm outline-none transition-all focus:ring-1 focus:ring-accent/50 resize-none ${errors.message ? "border-red-500/60" : "border-slate-700 focus:border-accent/40"}`}
                      disabled={formState === "loading"}
                    />
                  </div>
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  <p className="text-slate-600 text-xs mt-1 text-right">{message.length}/2000</p>
                </div>

                {/* Error state */}
                {formState === "error" && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    Something went wrong. Please try again.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formState === "loading"}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-slate-100 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99]"
                >
                  {formState === "loading" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend size={15} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
