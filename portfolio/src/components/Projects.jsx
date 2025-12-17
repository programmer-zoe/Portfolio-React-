import React, { useState } from "react";
import { projects } from "../data/projects";

/* ---------- Tech Pill ---------- */
function TechPill({ label }) {
  return (
    <span
      className="
        group inline-flex items-center
        rounded-full border border-slate-200 bg-white
        px-3 py-1 text-xs font-medium text-slate-700
        shadow-sm
        transition-all duration-300 ease-out
        hover:-translate-y-0.5 hover:scale-[1.03]
        hover:border-orange-400 hover:text-orange-600
        hover:shadow-[0_0_0_3px_rgba(249,115,22,0.18)]
        dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300
        dark:hover:border-orange-400 dark:hover:text-orange-300
        dark:hover:shadow-[0_0_0_3px_rgba(249,115,22,0.22)]
      "
    >
      {label}
    </span>
  );
}


/* ---------- Image Slider ---------- */
function ImageSlider({ images = [], title }) {
  const [index, setIndex] = useState(0);

  if (!images.length) {
    return (
      <div className="grid h-64 w-full place-items-center rounded-2xl border border-slate-200 bg-slate-100 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 md:h-80">
        No images available
      </div>
    );
  }

  const prev = () =>
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));

  const next = () =>
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-950">
      <img
        src={images[index]}
        alt={`${title} screenshot ${index + 1}`}
        className="h-64 w-full object-cover md:h-80 transition-transform duration-500 group-hover:scale-[1.02]"
        loading="lazy"
      />

      {/* overlay only on hover */}
      <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/40" />

      {images.length > 1 && (
        <>
          {/* Previous */}
          <button
            onClick={prev}
            type="button"
            aria-label="Previous image"
            className="
              absolute left-4 top-1/2 -translate-y-1/2
              grid h-12 w-12 place-items-center rounded-full
              bg-black/50 text-white
              opacity-0 scale-95
              transition-all duration-300
              group-hover:opacity-100 group-hover:scale-100
              hover:bg-black/70
            "
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18l-6-6 6-6"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Next */}
          <button
            onClick={next}
            type="button"
            aria-label="Next image"
            className="
              absolute right-4 top-1/2 -translate-y-1/2
              grid h-12 w-12 place-items-center rounded-full
              bg-black/50 text-white
              opacity-0 scale-95
              transition-all duration-300
              group-hover:opacity-100 group-hover:scale-100
              hover:bg-black/70
            "
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {images.map((_, i) => (
              <span
                key={i}
                className={`h-2 w-2 rounded-full ${
                  i === index ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- Project Card ---------- */
function ProjectCard({ p, flip }) {
  return (
    <div className="grid items-center gap-8 md:grid-cols-2">
      <div className={flip ? "md:order-2" : ""}>
        <ImageSlider images={p.images} title={p.title} />
      </div>

      <div className={flip ? "md:order-1" : ""}>
        <p className="text-xs font-semibold text-orange-500">{p.tag}</p>

        <h3 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
          {p.title}
        </h3>

        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          {p.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <TechPill key={t} label={t} />
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3 text-sm">
          <a
            href={p.code}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900"
            aria-label="Code"
          >
            {"</>"}
          </a>

          <a
            href={p.live}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900"
            aria-label="Live"
          >
            ↗
          </a>
        </div>
      </div>
    </div>
  );
}

/* ---------- Projects Section ---------- */
export default function Projects() {
  return (
    <section id="projects" className="bg-white py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="text-xs font-semibold text-orange-500">My Work</p>

          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white md:text-4xl">
            Featured <span className="text-orange-500">Projects</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Here are some of the projects I&apos;ve worked on. Each one represents
            a unique challenge and an opportunity to create something meaningful.
          </p>
        </div>

        <div className="mt-12 space-y-14">
          {projects.map((p, idx) => (
            <ProjectCard key={p.title} p={p} flip={idx % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
