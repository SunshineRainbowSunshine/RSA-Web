import React from 'react';
import Header from '../../components/Header';
//import SEOHead from '../../components/SEOHead';

const Insights = () => {
  return (
    <>
      //<SEOHead 
      //  title="Cannabis | RS Advisory"
      //  description="Seed to Sale"
      //>
      <Header />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light text-gray-700 mb-4">Cannabis & Marijuana</h1>
            <p className="text-xl text-gray-600">From Seed to Sale and Everything Else Along the Way</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl text-purple-600 uppercase tracking wide mb-4">
              <a href="/insights/pure-ai-supply-chain-companies" className="hover:text-purple-600 transition-colors">
                Vertically Integrated Cannabis Companies 
              </a>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Solving challenges from retail planning and production to grow schedules and strain rotations.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl text-purple-600 uppercase tracking wide mb-4">
              <a href="/insights/pure-ai-supply-chain-companies" className="hover:text-purple-600 transition-colors">
                Multi State Operaters (MSO) & Multi-Market Retailers 
              </a>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Manage today's independent state level supply chains. Prepare for the new market.
            </p>
          </div>

        </div>
      </div>
    </>
  );
};

export default Insights;