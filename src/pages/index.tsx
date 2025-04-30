import React from "react";
import Layout from "@/layouts/Layout";
import Link from "next/link";

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="px-8 py-24 text-center bg-gradient-to-br from-[#806699] to-[#669980] text-white">
        <h1 className="text-5xl font-bold mb-6">
          The Intelligence Layer for Supply Chain Strategy
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-8">
          SCubits turns your data into optimized forecasts, replenishment, and margin-driven decisions—all with a single prompt.
        </p>
        <div className="space-x-4">
          <Link href="/contact">
            <a className="bg-white text-black px-6 py-3 rounded hover:bg-gray-100 transition">
              Schedule a Demo
            </a>
          </Link>
          <Link href="/platform">
            <a className="border border-white px-6 py-3 rounded hover:bg-white hover:text-black transition">
              Explore SCubits
            </a>
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-8 py-20 bg-white text-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-2">Vision</h3>
              <p className="text-gray-600">
                Forecasts that learn, adapt, and collaborate across functions.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Good</h3>
              <p className="text-gray-600">
                Replenishment logic that reacts in real-time to scenario shifts.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Cortex</h3>
              <p className="text-gray-600">
                Strategic logic that explains, compares, and optimizes decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="px-8 py-20 bg-gray-50 text-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Who It&apos;s For</h2>
          <div className="space-y-4 text-gray-700 text-lg">
            <p>CPG & Retail Planners</p>
            <p>Cannabis Operators</p>
            <p>Consulting Firms</p>
            <p>Strategic S&amp;OP Teams</p>
          </div>
          <p className="mt-10 italic text-gray-500">
            &ldquo;We built SCubits to work where ERP ends and intuition begins.&rdquo;
          </p>
        </div>
      </section>
    </Layout>
  );
}
