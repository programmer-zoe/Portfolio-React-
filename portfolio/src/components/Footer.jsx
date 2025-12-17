import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 dark:text-slate-400 md:flex-row">
        <p>Built with ❤️ by Zoe Vera Lenizo</p>

        <div className="flex items-center gap-4">
          {/* GitHub */}
          <a
            href="https://github.com/programmer-zoe"
            aria-label="GitHub"
            className="
              text-lg
              transition-colors duration-300
              hover:text-slate-900
              dark:hover:text-white
            "
          >
            <FaGithub />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/karen-zoe-vera-lenizo-637913245/"
            aria-label="LinkedIn"
            className="
              text-lg
              transition-colors duration-300
              hover:text-orange-500
              dark:hover:text-orange-400
            "
          >
            <FaLinkedinIn />
          </a>

          {/* Email */}
          <a
            href="zoeveralenizo@gmail.com"
            aria-label="Email"
            className="
              text-lg
              transition-colors duration-300
              hover:text-orange-500
              dark:hover:text-orange-400
            "
          >
            <HiOutlineMail />
          </a>
        </div>

        <p>© 2025 All rights reserved.</p>
      </div>
    </footer>
  );
}
