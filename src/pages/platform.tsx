import React from "react";
import Layout from "@/layouts/Layout";
import Card from "@/components/Card";

export default function PlatformPage() {
  return (
    <Layout>
      <section className="px-8 py-20 bg-white text-gray-900">
        <h1 className="text-4xl font-bold text-center mb-6">The SCubits Platform</h1>
        <p className="text-center max-w-3xl mx-auto text-lg text-gray-600 mb-12">
          SCubits is made up of modular intelligence layers that work together—or independently—to
          transform raw data into real business decisions. Explore the layers below.
        </p>

        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <div className="bg-gray-50 p-6 rounded-lg shadow text-center">
            <h3 className="text-2xl font-semibold mb-2">Vision</h3>
            <p className="text-gray-600">
              Generate forecast baselines, compare stakeholder versions, and track delta from actuals.
              Vision creates traceability across time, contributors, and strategy.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow text-center">
            <h3 className="text-2xl font-semibold mb-2">Good</h3>
            <p className="text-gray-600">
              Replenishment and allocation recommendations built from real-time inventory, cost, and lead times.
              Includes promo-aware logic and scenario tuning.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow text-center">
            <h3 className="text-2xl font-semibold mb-2">Cortex</h3>
            <p className="text-gray-600">
              The strategic optimizer and scenario brain. Cortex compares outcomes, quantifies decisions,
              and tracks value contribution by enhancement and user.
            </p>
          </div>
        </div>

        <div className="mt-20 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Enhancement Management System (EMS)</h2>
          <p className="text-gray-600">
            Every business has rules, overrides, and edge-case logic. EMS ensures all of it is captured,
            tracked, versioned, and applied transparently within the SCubits platform.
          </p>
        </div>
      </section>
    </Layout>
  );
}
