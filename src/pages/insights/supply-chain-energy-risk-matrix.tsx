import React from 'react';
import Image from 'next/image';
import Header from '../../components/Header';
import SEOHead from '../../components/SEOHead';

const SupplyChainEnergyRiskMatrix = () => {
  return (
    <>
      <SEOHead 
        title="Supply Chain Risk Matrix: AI Energy Crisis & Creative Solutions | RS Advisory"
        description="Comprehensive risk assessment of the AI data center energy crisis and its impact on global supply chains, featuring nuclear power renaissance and Arctic connectivity solutions."
        keywords="AI energy crisis, supply chain risk, nuclear power, data centers, Arctic connectivity, energy security"
      />
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <article className="bg-white rounded-lg shadow-lg p-8 mb-8">
            {/* Article header */}
            <div className="text-center mb-12 pb-8 border-b-2 border-gray-100">
              <div className="mb-8">
                <Image
                  src="/images/rsa-logo-slogan.png"
                  alt="RS Advisory - limitless possibility"
                  width={400}
                  height={120}
                  className="mx-auto"
                />
              </div>
              <div className="text-purple-600 text-sm uppercase tracking-wide mb-4">Strategic Risk Assessment</div>
              <h1 className="text-4xl font-light text-gray-800 leading-tight mb-4">
                Supply Chain Risk Matrix: AI Energy Crisis & Creative Solutions
              </h1>
              <div className="text-xl text-green-600 font-light mb-6">
                Comprehensive analysis of the highest impact risk to global supply chains in the next 5 years
              </div>
              <div className="text-gray-500 text-sm">September 2025 • RS Advisory</div>
            </div>

            {/* Hero section */}
            <div className="w-full h-64 bg-gradient-to-br from-[#806699] to-[#669980] rounded-lg mb-8 flex items-center justify-center">
              <div className="text-white text-4xl font-light text-center px-6">
                The Energy Wars Are Here
              </div>
            </div>

            {/* Executive Summary */}
            <div className="text-lg text-gray-700 font-light mb-8 p-6 bg-gray-50 border-l-4 border-purple-600 rounded">
              <h2 className="text-xl font-semibold text-purple-600 mb-4">Bottom Line Up Front</h2>
              The AI data center energy crisis represents the highest probability, highest impact risk to global supply chains in the next 5 years. Data center electricity consumption is projected to double by 2030 to 945 TWh globally, with AI-specific servers consuming 53-76 TWh in the US alone in 2024—enough to power 7.2 million homes.
            </div>

            {/* Article content */}
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-normal text-purple-600 mt-12 mb-6">Risk Assessment Matrix</h2>

              {/* High Probability High Impact */}
              <div className="bg-red-50 p-6 my-6 rounded-lg border-l-4 border-red-500">
                <h3 className="text-xl font-semibold text-red-800 mb-4">High Probability, High Impact Risks</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-red-100">
                      <tr>
                        <th className="text-left p-3 font-semibold text-red-800">Risk Factor</th>
                        <th className="text-left p-3 font-semibold text-red-800">Probability</th>
                        <th className="text-left p-3 font-semibold text-red-800">Impact</th>
                        <th className="text-left p-3 font-semibold text-red-800">Timeline</th>
                        <th className="text-left p-3 font-semibold text-red-800">Mitigation Difficulty</th>
                      </tr>
                    </thead>
                    <tbody className="text-red-700">
                      <tr className="border-b border-red-200">
                        <td className="p-3 font-semibold">AI Data Center Energy Shortage</td>
                        <td className="p-3">95%</td>
                        <td className="p-3">Catastrophic</td>
                        <td className="p-3">2025-2027</td>
                        <td className="p-3">Extremely Hard</td>
                      </tr>
                      <tr className="border-b border-red-200">
                        <td className="p-3 font-semibold">Nuclear Power Adoption Delays</td>
                        <td className="p-3">80%</td>
                        <td className="p-3">High</td>
                        <td className="p-3">2028-2035</td>
                        <td className="p-3">Hard</td>
                      </tr>
                      <tr className="border-b border-red-200">
                        <td className="p-3 font-semibold">Grid Infrastructure Collapse</td>
                        <td className="p-3">70%</td>
                        <td className="p-3">Catastrophic</td>
                        <td className="p-3">2026-2028</td>
                        <td className="p-3">Extremely Hard</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold">Energy Cost Hyperinflation</td>
                        <td className="p-3">90%</td>
                        <td className="p-3">High</td>
                        <td className="p-3">2025-2026</td>
                        <td className="p-3">Moderate</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Medium Probability High Impact */}
              <div className="bg-orange-50 p-6 my-6 rounded-lg border-l-4 border-orange-500">
                <h3 className="text-xl font-semibold text-orange-800 mb-4">Medium Probability, High Impact Risks</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-orange-100">
                      <tr>
                        <th className="text-left p-3 font-semibold text-orange-800">Risk Factor</th>
                        <th className="text-left p-3 font-semibold text-orange-800">Probability</th>
                        <th className="text-left p-3 font-semibold text-orange-800">Impact</th>
                        <th className="text-left p-3 font-semibold text-orange-800">Timeline</th>
                        <th className="text-left p-3 font-semibold text-orange-800">Mitigation Difficulty</th>
                      </tr>
                    </thead>
                    <tbody className="text-orange-700">
                      <tr className="border-b border-orange-200">
                        <td className="p-3 font-semibold">Submarine Cable Vulnerabilities</td>
                        <td className="p-3">60%</td>
                        <td className="p-3">High</td>
                        <td className="p-3">2025-2030</td>
                        <td className="p-3">Hard</td>
                      </tr>
                      <tr className="border-b border-orange-200">
                        <td className="p-3 font-semibold">Geographic Data Center Concentration</td>
                        <td className="p-3">75%</td>
                        <td className="p-3">Medium</td>
                        <td className="p-3">2025-2027</td>
                        <td className="p-3">Moderate</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold">Regulatory Energy Restrictions</td>
                        <td className="p-3">65%</td>
                        <td className="p-3">High</td>
                        <td className="p-3">2026-2028</td>
                        <td className="p-3">Hard</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <h2 className="text-2xl font-normal text-purple-600 mt-12 mb-6">The Nuclear Renaissance: Tech Giants Go Atomic</h2>

              <div className="bg-blue-50 p-6 my-6 rounded-lg border-l-4 border-blue-500">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">The Big Deals That Changed Everything</h3>
                
                <div className="space-y-4 text-blue-700">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Microsoft's $1.6 Billion Gamble</h4>
                    <p>Microsoft signed a deal with Constellation Energy to restart the decommissioned Three Mile Island reactor—yes, THAT Three Mile Island. The 835-megawatt reactor is expected back online by 2028 with a 20-year power purchase agreement.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Google's SMR Strategy</h4>
                    <p>Google signed a deal with Kairos Power for up to 500 megawatts of electricity by 2035 from small modular reactors, with the first unit scheduled to come online by 2030.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Amazon's Nuclear Portfolio</h4>
                    <p>Amazon announced a $500 million deal with Dominion Energy for small modular reactor development, plus partnerships with Energy Northwest and X-energy.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">The Numbers Are Insane</h4>
                    <p>Big tech companies have signed new contracts for more than 10 GW of nuclear capacity in the US in just the last year, with Goldman Sachs Research seeing potential for three plants online by 2030.</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-6 my-6 rounded-lg border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Why This Matters for Supply Chains</h3>
                <ol className="list-decimal pl-6 space-y-2 text-gray-700">
                  <li><strong>Energy Security Becomes Strategic Asset:</strong> Companies with nuclear partnerships gain 20-year energy cost predictability</li>
                  <li><strong>Geographic Competitive Advantage:</strong> Regions with nuclear capacity become preferred manufacturing locations</li>
                  <li><strong>Vendor Consolidation Acceleration:</strong> Only energy-secure suppliers survive the transition period</li>
                </ol>
              </div>

              <h2 className="text-2xl font-normal text-purple-600 mt-12 mb-6">Creative Solutions: The Iceland Model</h2>

              <div className="bg-green-50 p-6 my-6 rounded-lg border-l-4 border-green-500">
                <h3 className="text-xl font-semibold text-green-800 mb-4">The Arctic Data Center Revolution</h3>
                
                <h4 className="font-semibold text-gray-800 mb-3">Iceland's Advantages:</h4>
                <ul className="space-y-2 text-green-700 mb-4">
                  <li>100% renewable electricity from geothermal and hydroelectric power</li>
                  <li>Natural cooling with mild climate providing free ambient cooling, resulting in exceptionally low Power Usage Effectiveness (PUE)</li>
                  <li>New €50 million Iris cable makes Iceland a "digital suburb of Dublin" with 10ms latency to Ireland</li>
                </ul>

                <h4 className="font-semibold text-gray-800 mb-3">The Nordic Network Effect:</h4>
                <ul className="space-y-2 text-green-700">
                  <li>Submarine cables connecting Iceland to North America, UK, Greenland, Faroe Islands, and Denmark</li>
                  <li>Denmark predicts data centers will account for 85% of the country's increase in electricity use by 2030</li>
                  <li>Polar Connect cable project would create direct Europe-Asia connection through the Arctic Circle</li>
                </ul>
              </div>

              <div className="bg-yellow-50 p-6 my-6 rounded-lg border-l-4 border-yellow-500">
                <h3 className="text-xl font-semibold text-yellow-800 mb-4">Underwater Cable Infrastructure</h3>
                
                <h4 className="font-semibold text-gray-800 mb-3">Global Connectivity Revolution:</h4>
                <ul className="space-y-2 text-yellow-700">
                  <li>Quintillion's Trans-Pacific Cable System (JAWS TPCS) planned to extend through Northwest Passage with landings in Canadian Arctic, Greenland, and Iceland en route to London</li>
                  <li>Iceland exploring 727-mile power cable to Scotland to connect to European energy market</li>
                </ul>
              </div>

              <h2 className="text-2xl font-normal text-purple-600 mt-12 mb-6">Supply Chain Impact Analysis</h2>

              <div className="grid md:grid-cols-1 gap-6 my-8">
                <div className="bg-white p-6 rounded-lg border border-red-200">
                  <h3 className="text-xl font-semibold text-red-800 mb-4">Immediate Impacts (2025-2026)</h3>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Energy Cost Explosion:</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>Electricity accounts for 46% of total spending for enterprise datacenters and 60% for service provider datacenters</li>
                      <li>Goldman Sachs estimates $720 billion needed for grid upgrades through 2030</li>
                    </ul>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Geographic Rebalancing:</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>Manufacturing shifts to energy-secure regions</li>
                      <li>Nordic countries become premium manufacturing locations</li>
                      <li>Asia-Pacific supply chains face energy-driven disruption</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Technology Vendor Shakeout:</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>Cloud services pricing models collapse under energy pressure</li>
                      <li>SaaS companies forced to geographic restrictions</li>
                      <li>On-premises solutions revival for energy control</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg border border-orange-200">
                  <h3 className="text-xl font-semibold text-orange-800 mb-4">Medium-term Transformation (2027-2030)</h3>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Nuclear Infrastructure Race:</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>Oracle announcing gigawatt-scale data center powered by three SMRs with building permits already secured</li>
                      <li>Regional economic advantages for nuclear-friendly jurisdictions</li>
                      <li>Supply chain partners selected based on energy partnerships</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Arctic as Manufacturing Hub:</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>Polar Connect enabling Europe-Asia data flow through Arctic Circle</li>
                      <li>Cold climate manufacturing for electronics and semiconductors</li>
                      <li>Natural cooling eliminating energy-intensive HVAC systems</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg border border-purple-200">
                  <h3 className="text-xl font-semibold text-purple-800 mb-4">Long-term Implications (2030+)</h3>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Energy Colonialism:</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>Countries with renewable energy become strategic suppliers</li>
                      <li>Iceland, Norway, Denmark as the "Middle East of renewable energy"</li>
                      <li>Geopolitical power shifting to renewable energy producers</li>
                    </ul>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-normal text-purple-600 mt-12 mb-6">Strategic Recommendations by Risk Level</h2>

              <div className="space-y-6">
                <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                  <h3 className="text-xl font-semibold text-red-800 mb-4">For Energy-Intensive Industries (Critical Risk)</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Immediate Actions (2025):</h4>
                      <ul className="space-y-1 text-red-700 text-sm">
                        <li>Audit energy consumption across entire supply chain</li>
                        <li>Establish partnerships with nuclear-committed hyperscalers</li>
                        <li>Evaluate Nordic manufacturing feasibility</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Medium-term Positioning (2026-2028):</h4>
                      <ul className="space-y-1 text-red-700 text-sm">
                        <li>Relocate critical operations to energy-secure regions</li>
                        <li>Invest in renewable energy partnerships</li>
                        <li>Develop Arctic supply chain capabilities</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Long-term Strategy (2029+):</h4>
                      <ul className="space-y-1 text-red-700 text-sm">
                        <li>Build integrated energy-manufacturing ecosystems</li>
                        <li>Establish permanent presence in Nordic/Arctic regions</li>
                        <li>Develop quantum-inspired optimization to reduce computational demands</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
                  <h3 className="text-xl font-semibold text-orange-800 mb-4">For Traditional Manufacturing (Moderate Risk)</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Energy Cost Hedging:</h4>
                      <ul className="space-y-1 text-orange-700 text-sm">
                        <li>10-year energy contracts in stable regions</li>
                        <li>Manufacturing location diversification</li>
                        <li>Investment in on-site renewable generation</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Supply Chain Resilience:</h4>
                      <ul className="space-y-1 text-orange-700 text-sm">
                        <li>Multiple supplier qualifications in different energy zones</li>
                        <li>Inventory buffers in energy-uncertain regions</li>
                        <li>Transportation route optimization for energy efficiency</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="text-xl font-semibold text-yellow-800 mb-4">For Service Industries (Lower Direct Risk, High Indirect Risk)</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Technology Strategy:</h4>
                      <ul className="space-y-1 text-yellow-700 text-sm">
                        <li>Evaluate cloud vs. on-premises based on energy costs</li>
                        <li>Partner with energy-efficient data center providers</li>
                        <li>Implement energy-aware application design</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Geographic Strategy:</h4>
                      <ul className="space-y-1 text-yellow-700 text-sm">
                        <li>Establish Nordic operations for carbon-neutral credentials</li>
                        <li>Leverage Arctic connectivity for Asia-Pacific markets</li>
                        <li>Develop remote work capabilities to reduce data center demands</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-normal text-purple-600 mt-12 mb-6">The Crazy Opportunities Hidden in This Crisis</h2>

              <div className="grid md:grid-cols-2 gap-6 my-8">
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                  <h3 className="text-xl font-semibold text-blue-800 mb-4">Iceland as the New Singapore</h3>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Why Iceland Could Dominate:</h4>
                    <ul className="space-y-1 text-blue-700 text-sm">
                      <li>Iceland tops The Green Future Index by MIT Technology Review</li>
                      <li>Direct flying time from JFK to Keflavík is about 5.5 hours—same as JFK to LAX</li>
                      <li>Member of European Single Market through EFTA and EEA</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">The Manufacturing Revolution:</h4>
                    <ul className="space-y-1 text-blue-700 text-sm">
                      <li>Electronics manufacturing with natural cooling</li>
                      <li>Semiconductor production in stable, cold environment</li>
                      <li>Data center colocation with manufacturing for edge processing</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                  <h3 className="text-xl font-semibold text-green-800 mb-4">Arctic as the New Suez Canal</h3>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">The Connectivity Game-Changer:</h4>
                    <ul className="space-y-1 text-green-700 text-sm">
                      <li>Polar Connect would provide direct Europe-Asia data flow through Arctic Circle</li>
                      <li>Russian Polar Express cable already operational, creating geopolitical competition</li>
                      <li>Natural cooling eliminates traditional data center energy penalties</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 p-6 my-6 rounded-lg border border-purple-200">
                <h3 className="text-xl font-semibold text-purple-800 mb-4">Nuclear-Powered Manufacturing Hubs</h3>
                
                <h4 className="font-semibold text-gray-800 mb-3">The Three Mile Island Model:</h4>
                <ul className="space-y-2 text-purple-700">
                  <li>835-megawatt reactor provides enough power for massive manufacturing complex</li>
                  <li>Predictable energy costs for 20 years enable long-term planning</li>
                  <li>Carbon-neutral manufacturing credentials for ESG compliance</li>
                </ul>
              </div>

              <h2 className="text-2xl font-normal text-purple-600 mt-12 mb-6">Bottom Line: The Energy Wars Are Here</h2>

              <p className="mb-6 text-gray-700 leading-relaxed">
                This isn't some distant future scenario—<strong>the energy crisis for AI and supply chains is happening RIGHT NOW</strong>. Microsoft's emissions are up 30% since 2020, Google's emissions have risen almost 50% over the past five years.
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-8">
                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                  <h3 className="text-lg font-semibold text-green-800 mb-3">The Winners Will Be:</h3>
                  <ul className="space-y-2 text-green-700">
                    <li>Companies that secure long-term energy partnerships TODAY</li>
                    <li>Organizations that move operations to renewable energy regions</li>
                    <li>Businesses that develop Arctic/Nordic supply chain capabilities</li>
                    <li>Technology providers that optimize for energy efficiency over raw performance</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                  <h3 className="text-lg font-semibold text-red-800 mb-3">The Losers Will Be:</h3>
                  <ul className="space-y-2 text-red-700">
                    <li>Companies stuck in energy-scarce regions without alternatives</li>
                    <li>Organizations dependent on energy-intensive cloud services without nuclear backing</li>
                    <li>Businesses that ignore the geographic rebalancing until it's too late</li>
                  </ul>
                </div>
              </div>

              <div className="bg-purple-50 p-6 my-6 rounded-lg border-l-4 border-purple-500">
                <p className="text-purple-700 mb-4">
                  <strong>The crazy part?</strong> We're watching the birth of a completely new economic geography where Iceland becomes a "digital suburb" of major cities and the Arctic Circle becomes a critical data highway.
                </p>
                <p className="text-purple-700">
                  Supply chain leaders who understand this energy paradigm shift will build the dominant businesses of the 2030s. Those who don't will be left managing increasingly expensive and unreliable operations in the old energy-scarce world.
                </p>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg mt-12 border-l-4 border-purple-500">
                <h3 className="text-lg font-semibold text-purple-800 mb-3">The RS Advisory Take</h3>
                <p className="text-purple-700">
                  This is the most significant supply chain disruption since containerization. The energy crisis will determine who survives the AI transition and who gets left behind in an increasingly expensive, carbon-intensive legacy world.
                </p>
              </div>

              <div className="text-sm text-gray-500 mt-12 pt-6 border-t border-gray-200">
                <p><strong>About This Analysis:</strong> Based on comprehensive research of energy consumption trends, nuclear power investments, and Arctic connectivity developments. Analysis focuses on practical supply chain implications rather than theoretical projections, providing actionable risk assessment for strategic decision-making.</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </>
  );
};

export default SupplyChainEnergyRiskMatrix;