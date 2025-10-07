import React from 'react';
import Header from '../components/Header';
import SEOHead from '../components/SEOHead';

const Insights = () => {
  return (
    <>
      <SEOHead 
        title="Insights | RS Advisory"
        description="Analysis and insights on supply chain AI, quantum-inspired business systems, and industry trends"
      />
      <Header />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light text-[#806699] mb-4">Insights</h1>
            <p className="text-xl text-gray-600">Analysis and perspectives on supply chain technology and quantum-inspired business systems</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-8 mb-4">
            <div className="text-xs text-purple-600 uppercase tracking-wide mb-3">Analysis</div>
            <h2 className="text-lg font-light text-[#669980] mb-2">
              <a href="/insights/pure-ai-supply-chain-companies" className="hover:text-purple-600 transition-colors">
                Pure AI Supply Chain Companies: Genuine Intelligence vs. Traditional Planning Software
              </a>
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Analysis of AI-first companies developing bespoke supply chain solutions and how they contrast with traditional software vendors using AI branding.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 mb-4">
            <div className="text-xs text-purple-600 uppercase tracking-wide mb-3">Analysis</div>
            <h2 className="text-lg font-light text-[#669980] mb-2">
              <a href="/insights/the-great-rebranding" className="hover:text-purple-600 transition-colors">
                The Great Rebranding: How Supply Chain Software Companies Sell Yesterday's Technology as Tomorrow's AI
              </a>
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              An examination of how supply chain software vendors rebrand the same fundamental technologies every 3-5 years, from planning solutions to optimization to AI.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 mb-4">
            <div className="text-xs text-purple-600 uppercase tracking-wide mb-3">Analysis</div>
            <h2 className="text-lg font-light text-[#669980] mb-2">
              <a href="/insights/gartner-magic-quandrant-2025-analysis" className="hover:text-purple-600 transition-colors">
                2025 Gartner Magic Quadrant AI Reality Check: Supply Chain Planning Vendors Exposed
              </a>
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Comprehensive analysis of all 20 vendors in the 2025 Gartner Magic Quadrant for Supply Chain Planning, exposing the gap between AI marketing claims and actual capabilities.
            </p>
          </div>

                    <div className="bg-white rounded-lg shadow-md p-8 mb-4">
            <div className="text-xs text-purple-600 uppercase tracking-wide mb-3">Analysis</div>
            <h2 className="text-lg font-light text-[#669980] mb-2">
              <a href="/insights/retail-supply-chain-ai" className="hover:text-purple-600 transition-colors">
              Retail Supply Chain AI: The Same Algorithms, New Acronyms
              </a>
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Analysis of AI marketing claims in retail-focused supply chain software revealing sophisticated statistical forecasting repackaged as revolutionary artificial intelligence.
            </p>
          </div>

                              <div className="bg-white rounded-lg shadow-md p-8 mb-4">
            <div className="text-xs text-purple-600 uppercase tracking-wide mb-3">Analysis</div>
            <h2 className="text-lg font-light text-[#669980] mb-2">
              <a href="/insights/gartner-ai-predictions-supply-chain-impact" className="hover:text-purple-600 transition-colors">
              Gartner's 2025 AI Predictions: Supply Chain Industry Impact Analysis
              </a>
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
               How Gartner's strategic AI predictions for 2025-2029 will reshape supply chain planning software and operations, from energy crises to organizational flattening.
            </p>
          </div>

                    <div className="bg-white rounded-lg shadow-md p-8 mb-4">
            <div className="text-xs text-purple-600 uppercase tracking-wide mb-3">Risk Assessment</div>
            <h2 className="text-lg font-light text-[#669980] mb-2">
              <a href="/insights/supply-chain-energy-risk-matrix" className="hover:text-purple-600 transition-colors">
              Supply Chain Risk Matrix: AI Energy Crisis & Creative Solutions
              </a>
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
               Risk assessment of the AI data center energy crisis and its impact on global supply chains, featuring nuclear power renaissance and Arctic connectivity solutions.
            </p>
          </div>

                    <div className="bg-white rounded-lg shadow-md p-8 mb-4">
            <div className="text-xs text-purple-600 uppercase tracking-wide mb-3">Analysis</div>
            <h2 className="text-lg font-light text-[#669980] mb-2">
              <a href="/insights/zoho-competitive-analysis" className="hover:text-purple-600 transition-colors">
              Zoho Competitive Analysis: Strategic Insights for Small Market Companies
              </a>
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Analysis of Zoho vs Salesforce, Oracle, and SAP with feature-cost assessment, implementation insights, and market sentiment for small business CRM decisions.
            </p>
          </div>

        </div>
      </div>
    </>
  );
};

export default Insights;