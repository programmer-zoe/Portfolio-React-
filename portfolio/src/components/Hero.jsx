import React from "react";
import profileImg from "../assets/formal_pic.png";


export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 md:grid-cols-2 md:pb-24 md:pt-16">
        <div>
          <p className="text-xs font-semibold text-orange-500">Hello, I&apos;m</p>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-5xl">
            Karen Zoe Vera <span className="text-orange-500">Lenizo</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300 md:text-base">
            A passionate Full-Stack Developer crafting beautiful, user-centric
            digital experiences with modern technologies.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-orange-600"
            >
              Get in Touch ✉️
            </a>
            <a
              href="#projects"
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:hover:bg-slate-900"
            >
              View Projects
            </a>
          </div>

          <div className="mt-7 flex items-center gap-3 text-slate-600 dark:text-slate-300">
            <span className="text-xs">Find me on</span>
            <div className="flex items-center gap-2">
              <a
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900"
                href="#"
                aria-label="GitHub"
              >
                ⌂
              </a>
              <a
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900"
                href="https://www.linkedin.com/in/karen-zoe-vera-lenizo-637913245/"
                aria-label="LinkedIn"
              >
                in
              </a>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -right-6 -top-10 h-56 w-56 rounded-full bg-orange-300/40 blur-3xl dark:bg-orange-500/20" />
          <div className="absolute -left-10 -bottom-12 h-56 w-56 rounded-full bg-orange-200/40 blur-3xl dark:bg-orange-500/10" />

          <div className="relative mx-auto grid place-items-center">
            <div className="relative h-72 w-72 rounded-full bg-orange-100 p-3 shadow-soft dark:bg-slate-900 md:h-80 md:w-80">
              <div className="h-full w-full overflow-hidden rounded-full bg-orange-200">
                <img
                  src= {profileImg}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <span className="absolute -right-1 top-10 h-4 w-4 rounded-full bg-orange-500" />
            <span className="absolute -left-2 bottom-12 h-3 w-3 rounded-full bg-orange-300" />
            <span className="absolute right-14 bottom-4 h-2.5 w-2.5 rounded-full bg-orange-200" />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl justify-center px-4 pb-8 text-xs text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-2">
          Scroll down <span className="text-sm">↓</span>
        </span>
      </div>
    </section>
  );
}
