import React from "react";
import Layout from "@/layouts/Layout";
import Link from "next/link";
import SEOHead from "@/components/SEOHead";
import { Brain, User, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <SEOHead 
        title="RS Advisory | Supply Chain Consulting & AI Intelligence"
        description="Transform your supply chain with All Intelligence—combining AI, human expertise, and strategic consulting. Expert advisory services for assessment, implementation, and optimization."
      />
      <Layout>
             {/* Hero Section */}
      <section className="bg-white text-gray-900 py-28 px-6 md:px-8">
        <div className="max-w-screen-xl mx-auto text-center">
          <div className="mb-6 text-md uppercase tracking-widest">
            Why settle for just AI?
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold mb-6 leading-tight text-[#806699]">
            Bring <span className="hl hl-green">All Intelligence</span> to Your Supply Chain
          </h1>
          
          {/* Visual Equation */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="flex flex-col items-center">
              <div className="bg-purple-100 p-3 rounded-full">
                <Brain className="w-8 h-8 text-purple-600" />
              </div>
              <span className="text-sm text-gray-600 mt-2">AI</span>
            </div>
            
            <span className="text-3xl text-purple-600 font-light">+</span>
            
            <div className="flex flex-col items-center">
              <div className="bg-purple-100 p-3 rounded-full">
                <User className="w-8 h-8 text-purple-600" />
              </div>
              <span className="text-sm text-gray-600 mt-2">Human Expertise</span>
            </div>
            
            <span className="text-3xl text-purple-600 font-light">=</span>
            
            <div className="flex flex-col items-center">
              <div className="bg-purple-600 p-3 rounded-full">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <span className="text-sm font-semibold text-[#806699] mt-2">All Intelligence</span>
            </div>
          </div>
          
          <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            What happens when you combine cutting-edge AI with battle-tested supply chain expertise? Your competitive advantage.
          </p>

          <Link
            href="/contact"
            className="inline-block bg-[#669980] text-white px-6 py-3 rounded hover:bg-[#806699] transition shadow-md hover:scale-105"
          >
            Discover All Intelligence
          </Link>
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-gray-50 py-20 px-6 md:px-8">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-3xl font-light mb-12 text-[#806699]">How We Can Help</h2>
          <div className="grid md:grid-cols-4 gap-12 text-left">
            <div>
              <h3 className="text-xl font-semibold mb-2 text-center">Assessment & Evaluation</h3>
              <p className="text-gray-600 text-center">
                Observe the business. Share <span className="hl hl-green">insights and guidance</span>.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2 text-center">Selection & Implementation</h3>
              <p className="text-gray-600 text-center">
                <span className="hl hl-purple">Unparalleled expertise</span> in supply chain systems.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2 text-center">Optimization & Excellence</h3>
              <p className="text-gray-600 text-center">
                Guide <span className="hl hl-purple">strategy</span>. Drive execution.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-center">Artificial Intelligence</h3>
              <p className="text-gray-600 text-center">
                Get <span className="hl hl-green">help</span>. Not hype.
              </p>
            </div>

          </div>
        </div>

          <div className="max-w-7xl mx-auto">
              <div className="text-center mt-12">
              <Link
                href="/industries"
                className="inline-block text-purple-600 hover:text-[#669980] transition-colors font-medium"
              >
                Explore All Industries →
              </Link>

            </div>
          </div>
        
          <div className="max-w-7xl mx-auto">
              <div className="text-center mt-12">
                <Link
                href="/services"
                className="inline-block text-purple-600 hover:text-[#669980] transition-colors font-medium"
              >
                Explore All Services →
              </Link>
            </div>
          </div>

          <div className="max-w-7xl mx-auto">
              <div className="text-center mt-12">
                <Link
                href="/insights"
                className="inline-block text-purple-600 hover:text-[#669980] transition-colors font-medium"
              >
                Explore Insights & Analysis →
              </Link>
            </div>
          </div>

      </section>



        {/* CTA Section */}
        <section className="bg-[#806699] text-white py-16 px-6 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-light mb-4">Ready to Transform Your Supply Chain?</h2>
            <p className="text-lg mb-8 opacity-90">
              It all starts with a conversation. Intelligence awaits.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-[#806699] px-8 py-3 rounded-md hover:bg-gray-100 transition-colors shadow-md font-medium"
            >
              Let's Connect
            </Link>
          </div>
        </section>
      </Layout>
    </>
  );
}