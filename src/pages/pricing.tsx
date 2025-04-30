import React from "react";
import Layout from "@/layouts/Layout";

export default function PricingPage() {
  return (
    <Layout>
      <section className="px-8 py-20 bg-white text-gray-900">
        <h1 className="text-4xl font-bold text-center mb-6">Pricing</h1>
        <p className="text-center max-w-2xl mx-auto text-lg text-gray-600 mb-12">
          SCubits offers transparent, value-aligned pricing to match your supply chain ambition.
          Annual subscriptions. Predictable usage. No guesswork.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-2xl font-semibold mb-2">Core</h3>
            <p className="text-gray-600 mb-4">Perfect for small teams or pilot programs.</p>
            <ul className="text-sm text-gray-700 space-y-2 mb-4">
              <li>✓ Access to Vision & Good</li>
              <li>✓ Single user environment</li>
              <li>✓ Up to 500 prompts/month</li>
              <li>✓ Email-based support</li>
            </ul>
            <div className="text-2xl font-bold mb-1">$499/mo</div>
            <p className="text-xs text-gray-500">Billed annually</p>
          </div>

          <div className="border-2 border-black rounded-lg p-6 shadow-md">
            <h3 className="text-2xl font-semibold mb-2">Growth</h3>
            <p className="text-gray-600 mb-4">Scale your planning and collaboration.</p>
            <ul className="text-sm text-gray-700 space-y-2 mb-4">
              <li>✓ Full access to all SCubits layers</li>
              <li>✓ Multi-user environment</li>
              <li>✓ Up to 2,000 prompts/month</li>
              <li>✓ Dedicated onboarding</li>
            </ul>
            <div className="text-2xl font-bold mb-1">$1,299/mo</div>
            <p className="text-xs text-gray-500">Billed annually</p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-2xl font-semibold mb-2">Enterprise</h3>
            <p className="text-gray-600 mb-4">For global teams, partners, or embedded deployments.</p>
            <ul className="text-sm text-gray-700 space-y-2 mb-4">
              <li>✓ Unlimited users & prompts</li>
              <li>✓ API access + white-label support</li>
              <li>✓ Cortex configuration per brand</li>
              <li>✓ Corp-to-corp onboarding by RS Advisory</li>
            </ul>
            <div className="text-xl font-bold mb-1">Custom Pricing</div>
            <p className="text-xs text-gray-500">Let’s build the right plan together</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
