import React from 'react';
import Header from '../components/Header';
import SEOHead from '../components/SEOHead';

const Insights = () => {
  return (
    <>
      <SEOHead 
        title="Industries | RS Advisory"
        description="Systems in Action"
      />
      <Header />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light text-[#806699] mb-4">Industries</h1>
            <p className="text-xl text-gray-600">Every item has its own supply chain. Every industry has to solve unique problems.</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl text-purple-600 uppercase tracking-wide mb-4">
              <a href="/contact" className="hover:text-purple-600 transition-colors">
    Manufacturing & CPG
              </a>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Navigate complex multi-tier supplier networks, demand volatility, and production planning challenges. We help manufacturers optimize inventory levels, improve forecast accuracy, and build resilient supply chains that balance cost efficiency with customer service.
            </p>
          </div>

   <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl text-purple-600 uppercase tracking-wide mb-4">
              <a href="/contact" className="hover:text-purple-600 transition-colors">
    Retail & Omni-Channel
              </a>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Master the complexity of unified commerce across stores, warehouses, and digital channels. We optimize inventory positioning, fulfillment strategies, and last-mile delivery to meet rising customer expectations while controlling costs and reducing stockouts.
            </p>
          </div>

             <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl text-purple-600 uppercase tracking-wide mb-4">
              <a href="/contact" className="hover:text-purple-600 transition-colors">
    Private Equity & Consulting
              </a>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Accelerate value creation through supply chain due diligence, rapid capability assessments, and operational transformation. We provide the technical expertise to evaluate supply chain risks, identify improvement opportunities, and execute post-acquisition integration strategies.
            </p>
          </div>

             <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl text-purple-600 uppercase tracking-wide mb-4">
              <a href="/contact" className="hover:text-purple-600 transition-colors">
    Cannabis & Marijuana
              </a>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Navigate unique regulatory compliance, seed-to-sale tracking, and rapid market evolution challenges. We help cannabis operators build compliant, scalable supply chains that manage product traceability, optimize cultivation and distribution, and adapt to changing state and federal regulations.
            </p>
          </div>

                       <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl text-purple-600 uppercase tracking-wide mb-4">
              <a href="/contact" className="hover:text-purple-600 transition-colors">
    Footwear & Apparel
              </a>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Master seasonal demand volatility, global sourcing complexity, and SKU proliferation across athletic, outdoor, and lifestyle brands. We optimize pre-season planning, in-season replenishment, and distribution strategies that balance fashion risk with inventory efficiency—bringing experience from leading sportswear and footwear companies.
            </p>
          </div>

                                 <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl text-purple-600 uppercase tracking-wide mb-4">
              <a href="/contact" className="hover:text-purple-600 transition-colors">
    Food & Beverage
              </a>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Navigate perishability constraints, food safety compliance, and complex distribution networks from farm to fork. We bring proven experience across QSR, manufacturing, brewing, dairy, and foodservice distribution to optimize cold chain logistics, demand planning, and traceability while balancing freshness, waste reduction, and service levels.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Insights;