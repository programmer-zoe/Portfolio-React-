import React, { useMemo } from "react";

export default function Navbar({ dark, onToggleTheme }) {
  const links = useMemo(
    () => [
      { label: "Home", href: "#home" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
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
                className="
                  group relative px-1 py-2
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:text-slate-900 dark:hover:text-white
                "
              >
                <span className="relative z-10">{l.label}</span>

                <span
                  className="
                    absolute left-0 -bottom-0.5 h-0.5 w-full
                    origin-left scale-x-0
                    bg-orange-500
                    transition-transform duration-300
                    group-hover:scale-x-100
                  "
                />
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

          
        </div>
      </div>
    </header>
  );
}
