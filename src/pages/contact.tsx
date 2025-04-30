import React from "react";
import Layout from "@/layouts/Layout";

export default function ContactPage() {
  return (
    <Layout>
      <section className="px-8 py-20 text-center bg-white text-gray-900">
        <h1 className="text-4xl font-bold mb-6">Let’s Connect</h1>
        <p className="max-w-xl mx-auto text-gray-600 text-lg mb-12">
          Interested in a demo, partnership, or support? Drop us a line and we’ll get back to you fast.
        </p>
        <form className="max-w-2xl mx-auto text-left space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" id="name" name="name" className="mt-1 w-full border border-gray-300 rounded px-4 py-2" required />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" id="email" name="email" className="mt-1 w-full border border-gray-300 rounded px-4 py-2" required />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
            <textarea id="message" name="message" rows={5} className="mt-1 w-full border border-gray-300 rounded px-4 py-2" required />
          </div>
          <button type="submit" className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800">
            Send Message
          </button>
        </form>
      </section>
    </Layout>
  );
}