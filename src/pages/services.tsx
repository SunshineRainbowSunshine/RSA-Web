import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from '../components/Header';
import SEOHead from '../components/SEOHead';

const Services = () => {
  return (
    <>
      <SEOHead 
        title="Services | RS Advisory"
        description="Advisory and consulting services combining technical domain expertise and management consulting to transform supply chain strategy into execution"
      />
      <Header />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light text-[#806699] mb-4">Advisory and Consulting Services</h1>
            <p className="text-xl text-gray-600">Combining technical expertise and strategic insight to transform supply chain strategy into measurable execution</p>
          </div>
          
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="text-sm text-purple-600 uppercase tracking-wide mb-3">Foundation</div>
              <h2 className="text-2xl font-light text-[#806699] mb-4">Assessment & Evaluation</h2>
              <p className="text-gray-600 leading-relaxed">
                Most supply chains have hidden bottlenecks and untapped potential. We conduct comprehensive assessments to diagnose what's working, what's broken, and where the biggest opportunities lie—whether you're starting from scratch or need fresh perspective on existing operations.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="text-sm text-purple-600 uppercase tracking-wide mb-3">Execution</div>
              <h2 className="text-2xl font-light text-[#806699] mb-4">Selection & Implementation</h2>
              <p className="text-gray-600 leading-relaxed">
                Technology selection is critical—the wrong system wastes millions and sets you back years. We guide you through vendor evaluation, solution design, and implementation to ensure your supply chain technology delivers ROI, not regret. From RFP to go-live and beyond.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="text-sm text-purple-600 uppercase tracking-wide mb-3">Evolution</div>
              <h2 className="text-2xl font-light text-[#806699] mb-4">Optimization & Excellence</h2>
              <p className="text-gray-600 leading-relaxed">
                Good supply chains keep the lights on. Great supply chains drive competitive advantage. We optimize your existing operations—refining processes, upskilling teams, and extracting more value from current systems—to turn supply chain from a cost center into a profit engine.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="text-sm text-purple-600 uppercase tracking-wide mb-3">Innovation</div>
              <h2 className="text-2xl font-light text-[#806699] mb-4">Artificial Intelligence (AI)</h2>
              <p className="text-gray-600 leading-relaxed">
                If your 'AI' solution came in a box, it's probably not AI. Genuine supply chain intelligence requires bespoke development—models trained on your data, adapted to your constraints, and continuously learning from your outcomes. We cut through vendor AI washing to help you build or buy solutions that deliver measurable improvements, not just impressive demos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;