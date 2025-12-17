import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 dark:text-slate-400 md:flex-row">
        <p>Built with ❤️ by Zoe Vera Lenizo</p>
        <div className="flex items-center gap-3">
          <a href="https://github.com/programmer-zoe" className="hover:text-slate-900 dark:hover:text-white">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/karen-zoe-vera-lenizo-637913245/" className="hover:text-slate-900 dark:hover:text-white">
            LinkedIn
          </a>
          <a href="#" className="hover:text-slate-900 dark:hover:text-white">
            Email
          </a>
        </div>
        <p>© 2025 All rights reserved.</p>
      </div>
    </footer>
  );
}
