import React, { useState } from "react";
import Layout from "@/layouts/Layout";
import Highlight from "@/components/Highlight";


export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };

      if (res.ok && json.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(json?.error || "Something went wrong");
      }
    } catch (e: unknown) {
      const msg =
        e instanceof Error
          ? e.message
          : typeof e === "string"
          ? e
          : "Network error";
      setStatus("error");
      setErrorMsg(msg);
    }
  }

  return (
    <Layout>
      <section className="px-6 md:px-8 py-16 md:py-20 bg-white text-gray-900">
        <div className="max-w-3xl mx-auto">
          <header className="text-center mb-10">
            <h1 className="text-4xl font-light text-[#806699]">Let’s Connect</h1>
            <p className="text-gray-600 mt-3">
              It all starts with a conversation. Intelligence awaits...
            </p>
          </header>

          <form onSubmit={onSubmit} className="space-y-6" noValidate>
            {/* Honeypot (hidden field to deter bots) */}
            <input
              type="text"
              name="company"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-[#806699]"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[#806699]"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="you@company.com"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-[#806699]"
              >
                Phone (optional)
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="(555) 555-5555"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-[#806699]"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="How can we help?"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center rounded-md bg-[#669980] px-6 py-2 text-white font-medium hover:bg-[#806699] disabled:opacity-60"
              aria-busy={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>

            {status === "ok" && (
              <p className="text-green-700">Thanks! Your message was sent.</p>
            )}
            {status === "error" && (
              <p className="text-red-700">Error: {errorMsg}</p>
            )}
          </form>
        </div>
      </section>
    </Layout>
  );
}
