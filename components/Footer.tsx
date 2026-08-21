import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const socials = [
  { icon: <FiGithub size={17} />, href: "https://github.com/Ahmedali3ff", label: "GitHub" },
  { icon: <FiLinkedin size={17} />, href: "https://www.linkedin.com/in/ahmed-ali-160928328/", label: "LinkedIn" },
  { icon: <FiMail size={17} />, href: "mailto:ahmedalwekil467@gmail.com", label: "Email" },
  { icon: <FaWhatsapp size={17} />, href: "https://wa.me/201013469945", label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 py-10 px-4">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-5">
        {/* Brand */}
        <div className="text-center">
          <p className="text-white font-bold text-lg">Ahmed Ali. Dev</p>
          <p className="text-slate-500 text-sm mt-1">AI &amp; Machine Learning Developer</p>
        </div>

        {/* Socials */}
        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-slate-400 hover:text-accent border border-slate-800 hover:border-accent/30 transition-all duration-200 hover:scale-110"
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-slate-600 text-xs">
          © 2026 Ahmed Ali. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
