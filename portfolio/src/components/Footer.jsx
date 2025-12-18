import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Footer() {
  const iconBtn = `
    group inline-flex h-10 w-10 items-center justify-center rounded-full
    text-lg text-slate-500
    transition-all duration-300 ease-out
    hover:-translate-y-0.5 hover:scale-110
    dark:text-slate-400
  `;

  return (
    <footer className="relative z-50 border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <p>Built with ❤️ by Zoe Vera Lenizo</p>

          <div className="relative z-50 flex items-center justify-center gap-4">
            {/* GitHub */}
            <a
              href="https://github.com/programmer-zoe/Portfolio-React-"
              aria-label="GitHub"
              className={`${iconBtn}
                hover:text-slate-900
                hover:shadow-[0_0_12px_rgba(0,0,0,0.25)]
                dark:hover:text-white
                dark:hover:shadow-[0_0_12px_rgba(255,255,255,0.2)]
              `}
            >
              <FaGithub />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/karen-zoe-vera-lenizo-637913245/"
              aria-label="LinkedIn"
              className={`${iconBtn}
                hover:text-orange-500
                hover:shadow-[0_0_12px_rgba(249,115,22,0.45)]
                dark:hover:text-orange-400
                dark:hover:shadow-[0_0_12px_rgba(249,115,22,0.35)]
              `}
            >
              <FaLinkedinIn />
            </a>

            {/* Email */}
            <a
              href="mailto:zoeveralenizo@gmail.com"
              aria-label="Email"
              className={`${iconBtn}
                hover:text-orange-500
                hover:shadow-[0_0_12px_rgba(249,115,22,0.45)]
                dark:hover:text-orange-400
                dark:hover:shadow-[0_0_12px_rgba(249,115,22,0.35)]
              `}
            >
              <HiOutlineMail />
            </a>
          </div>

          <p>© 2025. Trusting God’s plan.</p>
        </div>
      </div>
    </footer>
  );
}
