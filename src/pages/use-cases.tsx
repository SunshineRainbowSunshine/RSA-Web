import React from "react";
import Layout from "@/layouts/Layout";
import Card from "@/components/Card";

export default function UseCasesPage() {
  return (
    <Layout>
      <section className="px-8 py-20 bg-white text-gray-900">
        <h1 className="text-4xl font-bold text-center mb-6">Industry Use Cases</h1>
        <p className="text-center max-w-3xl mx-auto text-lg text-gray-600 mb-12">
          SCubits is built to flex across complex supply chain environments. Here’s how real businesses
          are using SCubits to make smarter decisions.
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-gray-50 p-6 rounded-lg shadow">
            <h3 className="text-2xl font-semibold mb-2">Cannabis Operators</h3>
            <p className="text-gray-600">
              Forecast demand by THC%, allocate biomass for profitability, and manage state-specific supply
              chains from grow to dispensary.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow">
            <h3 className="text-2xl font-semibold mb-2">CPG & Retail</h3>
            <p className="text-gray-600">
              Improve forecast collaboration across departments, simulate promotions, and deploy scenario-driven
              replenishment across multiple networks.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow">
            <h3 className="text-2xl font-semibold mb-2">Manufacturing Networks</h3>
            <p className="text-gray-600">
              Balance capacity, inventory, and transportation constraints across distributed factories
              and suppliers with a Cortex-optimized approach.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow">
            <h3 className="text-2xl font-semibold mb-2">Consulting Firms</h3>
            <p className="text-gray-600">
              Deliver SCubits to your own clients as a white-labeled AI planning assistant, or partner with
              us to supercharge your transformation engagements.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
