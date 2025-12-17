import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please complete all fields.");
      return;
    }

    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-white py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="text-xs font-semibold text-orange-500">Get In Touch</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white md:text-4xl">
            Let&apos;s <span className="text-orange-500">Connect</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Have a project in mind or want to chat? Feel free to reach out.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <form
            onSubmit={onSubmit}
            className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950"
          >
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Your Name
            </label>
            <input
              value={form.name}
              onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
              placeholder="John Doe"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
            />

            <label className="mt-5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Email Address
            </label>
            <input
              value={form.email}
              onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
              placeholder="john@example.com"
              type="email"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
            />

            <label className="mt-5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Your Message
            </label>
            <textarea
              value={form.message}
              onChange={(e) =>
                setForm((s) => ({ ...s, message: e.target.value }))
              }
              placeholder="Tell me about your project..."
              rows={5}
              className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
            />

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-orange-600"
            >
              Send Message ✈️
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
