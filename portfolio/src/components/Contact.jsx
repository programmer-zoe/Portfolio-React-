import React, { useEffect, useState } from "react";
import { FiCheckCircle, FiX } from "react-icons/fi";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const closeAll = () => {
    setShowModal(false);
    setShowToast(false);
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please complete all fields.");
      return;
    }

    setShowModal(true);
    setShowToast(true);

    setForm({ name: "", email: "", message: "" });
  };

  useEffect(() => {
    if (!showToast) return;
    const t = setTimeout(() => setShowToast(false), 3500);
    return () => clearTimeout(t);
  }, [showToast]);

  useEffect(() => {
    if (!showModal) return;
    const t = setTimeout(() => setShowModal(false), 4500);
    return () => clearTimeout(t);
  }, [showModal]);

  return (
    <section id="contact" className="relative bg-white py-16 dark:bg-slate-950">
      {/* Center Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[999] grid place-items-center px-4">
          <button
            type="button"
            onClick={() => setShowModal(false)}
            className="absolute inset-0 bg-black/60"
            aria-label="Close success modal"
          />

          <div className="relative w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-950/90 p-10 text-center text-white shadow-2xl backdrop-blur">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Close"
            >
              <FiX className="text-lg" />
            </button>

            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-orange-500/15">
              <FiCheckCircle className="text-5xl text-orange-400" />
            </div>

            <h3 className="mt-6 text-3xl font-extrabold">Thank You!</h3>

            <p className="mx-auto mt-3 max-w-xl text-sm text-white/70">
              Your message has been sent successfully. I&apos;ll get back to you
              soon.
            </p>

            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="mt-8 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Bottom-right Toast */}
      <div className="fixed bottom-6 right-6 z-[999]">
        <div
          className={`
            w-[360px] max-w-[calc(100vw-3rem)]
            rounded-2xl border border-white/10 bg-slate-950/90
            p-5 text-white shadow-2xl backdrop-blur
            transition-all duration-300
            ${showToast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}
          `}
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 grid h-10 w-10 place-items-center rounded-full bg-orange-500/15">
              <FiCheckCircle className="text-2xl text-orange-400" />
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold">Message sent successfully!</p>
              <p className="mt-1 text-sm text-white/70">
                Thank you for reaching out. I&apos;ll get back to you soon.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowToast(false)}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Close notification"
            >
              <FiX />
            </button>
          </div>
        </div>
      </div>

      {/* Your Contact Form */}
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="text-xs font-semibold text-orange-500">Get In Touch</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white md:text-4xl">
            Let&apos;s <span className="text-orange-500">Connect</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Feel free to reach out.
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
