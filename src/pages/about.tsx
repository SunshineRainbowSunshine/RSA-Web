import React from "react";
import Layout from "@/layouts/Layout";

export default function AboutPage() {
  return (
    <Layout>
      <section className="px-8 py-20 text-center bg-white text-gray-900">
        <h1 className="text-4xl font-bold mb-4">About SCubits</h1>
        <p className="max-w-3xl mx-auto text-lg text-gray-600">
          SCubits is the intelligence layer for supply chain strategy. Built by supply chain veterans,
          SCubits transforms raw operational data into actionable decisions through forecasting,
          replenishment, and margin-optimized scenario planning.
        </p>
        <div className="mt-12 max-w-2xl mx-auto text-gray-700 space-y-6">
          <p>
            Our mission is simple: help supply chain leaders outthink their systems.
            We believe most ERP and planning tools stop at process—SCubits begins where your
            existing systems end.
          </p>
          <p>
            Powered by a modular, prompt-driven interface, SCubits provides real-time insight and
            accountability for decisions across demand, supply, inventory, and strategy.
          </p>
          <p>
            SCubits, Inc. is a wholly owned subsidiary of <strong>Sunshine Rainbow, Inc.</strong>,
            and is operated independently as its own platform and product company.
          </p>
        </div>
      </section>
    </Layout>
  );
}
