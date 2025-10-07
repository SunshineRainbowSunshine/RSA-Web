import React from "react";
import Link from "next/link";
import Image from "next/image";
import Layout from "@/layouts/Layout";
import SEOHead from "@/components/SEOHead";

export default function AboutPage() {
  return (
    <>
      <SEOHead 
        title="About | RS Advisory"
        description="RS Advisory combines business and technical expertise to transform supply chains through All Intelligence—built by supply chain experts and technology veterans."
      />
   <Layout>
      <section className="px-8 py-2 text-center bg-white text-gray-900">
        <h1 className="flex items-center justify-center px-8 py-4 shadow-sm bg-white text-gray-900">
          <Link href="./" className="flex items-center">
            <Image
              src="/images/rsa-logo-slogan.png"
              alt="RS Advisory - Limitless Possibility"
              width={800}
              height={240}
              priority
              className="h-36 w-auto object-contain"
            />
          </Link>
        </h1>
        <p className="max-w-xl mx-auto text-lg text-gray-600">
RS Advisory transforms supply chains by combining deep technical expertise with strategic business insight. Built by supply chain veterans and technology experts, we turn operational complexity into competitive advantage.
        </p>
        <div className="mt-12 text-lg max-w-2xl mx-auto text-gray-700 space-y-6">
          <p>
            Our mission is simple: help business leaders outsmart their supply chains.
            We believe most supply chains struggle with, and stop at ERP limitations 
            — RS Advisory begins where your existing processes and systems end.
          </p>
          <p>
            When it comes to solving business problems, our thesis starts with people, process, data, and technology. 
            When it comes to business solutions, whether it's new technology, new process, or organizational change; We design them, build them, test them and break them; then we build them to last.
          </p>
        </div>
      </section>
    </Layout>
    </>
  );
}