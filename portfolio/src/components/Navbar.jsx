import React, { useMemo } from "react";

export default function Navbar({ dark, onToggleTheme }) {
  const links = useMemo(
    () => [
      { label: "Home", href: "#home" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    []
  );

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur dark:bg-slate-950/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="#home" className="flex items-center gap-2 font-semibold">
          <span className="text-orange-500">&lt;Dev/&gt;</span>
        </a>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 text-sm text-slate-600 dark:text-slate-300 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-slate-900 dark:hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <button
            onClick={onToggleTheme}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900"
            aria-label="Toggle theme"
            type="button"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          <a
            href="#contact"
            className="hidden rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-orange-600 md:inline-block"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </header>
  );
}
