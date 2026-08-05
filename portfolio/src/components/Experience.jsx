import React from "react";

const experiences = [
  {
    date: "February 2026 – June 2026",
    role: "Full Stack Developer Intern",
    org: "RightApps Inc. – Kompra.ph",
    desc:
      "Completed a 5-month internship as a Full Stack Developer for Kompra.ph, contributing to the development and maintenance of a multi-vendor e-commerce platform. Built responsive user interfaces using React.js and Next.js, developed RESTful APIs with Django REST Framework, integrated backend services, and collaborated with the development team using Git and Agile workflows to deliver new features and improve application performance.",
  },
  {
    date: "October 2024 – January 2026",
    role: "Project Manager (POS Inventory System)",
    org: "Cebu Technological University – Ginatilan Campus",
    desc:
      "Led the development of a complete POS inventory system with features including stock tracking, sales monitoring, and user access control to support accurate inventory and transaction management.",
  },
  {
    date: "September 2025 – June 2026",
    role: "Senator (Financial Coordinator)",
    org:
      "Supreme Student Government (SSG), Cebu Technological University – Ginatilan Campus",
    desc:
      "Oversaw financial planning, budgeting, and execution of student programs and campus-wide activities, ensuring proper fund utilization and financial accountability.",
  },
  {
    date: "September 2024 – June 2025",
    role: "Treasurer",
    org:
      "Supreme Student Government (SSG), Cebu Technological University – Ginatilan Campus",
    desc:
      "Managed budget allocation, maintained detailed financial records, and ensured timely and accurate reporting of all SSG financial transactions.",
  },
  {
    date: "September 2023 – June 2024",
    role: "Auditor",
    org:
      "Supreme Student Government (SSG), Cebu Technological University – Ginatilan Campus",
    desc:
      "Audited financial records and organized budgets, expense reports, and financial summaries using Microsoft Excel to ensure transparency and accuracy.",
  },
];


export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 bg-white py-20 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-4xl px-4">
        {/* Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-4 py-1 text-xs font-semibold text-orange-500">
            💼 Experience
          </span>
          <h2 className="mt-4 text-4xl font-extrabold text-slate-900 dark:text-white">
            My <span className="text-orange-500">Journey</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 dark:text-slate-300">
            A timeline of my professional experiences and leadership roles.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-16 border-l border-slate-200 pl-8 dark:border-slate-800">
          {experiences.map((e, i) => (
            <div key={i} className="relative mb-12">
              {/* Dot */}
              <span className="absolute -left-[11px] top-2 h-4 w-4 rounded-full border-4 border-orange-500 bg-white dark:bg-slate-950" />

              {/* Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {e.date}
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                  {e.role}
                </h3>
                <p className="mt-1 text-sm font-semibold text-orange-500">
                  📍 {e.org}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {e.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
