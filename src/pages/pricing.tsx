import React from 'react';
import Header from '../components/Header';
import SEOHead from '../components/SEOHead';

const Pricing = () => {
  return (
    <>
      <SEOHead 
        title="Pricing | RS Advisory"
        description="Value-aligned pricing for supply chain consulting and advisory services without the excess cost of the industry standard leveraged model"
      />
      <Header />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light text-[#806699] mb-4">Pricing</h1>
            <p className="text-xl text-gray-600">Match Your Supply Chain Ambition: Value-aligned pricing without the excess cost of the industry standard leveraged model</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="text-sm text-purple-600 uppercase tracking-wide mb-3">Flexible</div>
              <h2 className="text-2xl font-light text-[#806699] mb-4">Rate Card</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Perfect for small teams or pilot programs that need a jolt.
              </p>
              <ul className="text-sm text-gray-700 space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Supply Chain subject matter expertise</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Extensive technical domain experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Single projects and point solutions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Email and video based support</span>
                </li>
              </ul>
              <div className="text-lg font-semibold text-[#669980] mb-1">Contact Us</div>
              <div className="text-sm text-gray-500">Hourly rates</div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="text-sm text-purple-600 uppercase tracking-wide mb-3">Comprehensive</div>
              <h2 className="text-2xl font-light text-[#806699] mb-4">Projects</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Add experience and expertise to your planning transformation.
              </p>
              <ul className="text-sm text-gray-700 space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Full life-cycle project execution</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Project management and administration</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>On-site consulting and upskilling</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>User onboarding and transition support</span>
                </li>
              </ul>
              <div className="text-lg font-semibold text-[#669980] mb-1">Fixed Fee Services</div>
              <div className="text-sm text-gray-500">Monthly / Milestone based fees</div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="text-sm text-purple-600 uppercase tracking-wide mb-3">Enterprise</div>
              <h2 className="text-2xl font-light text-[#806699] mb-4">Retainer</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                For C-Suite executives, global leaders, and executive partners.
              </p>
              <ul className="text-sm text-gray-700 space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Bespoke services per organizational need</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Preferred access & emergency support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Strategy and operational excellence</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Dedicated check-ins and updates</span>
                </li>
              </ul>
              <div className="text-lg font-semibold text-[#669980] mb-1">Custom Pricing</div>
              <div className="text-sm text-gray-500">Let's build the right plan together</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Pricing;