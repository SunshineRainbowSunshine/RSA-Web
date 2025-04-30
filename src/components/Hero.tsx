import React from "react";

interface HeroProps {
  title: string;
  subtitle: string;
  primaryCta?: React.ReactNode;
  secondaryCta?: React.ReactNode;
}

export default function Hero({ title, subtitle, primaryCta, secondaryCta }: HeroProps) {
  return (
    <section className="px-8 py-24 text-center bg-gradient-to-br from-[#806699] to-[#669980] text-white">
      <h1 className="text-5xl font-bold mb-6">{title}</h1>
      <p className="text-lg max-w-2xl mx-auto mb-8">{subtitle}</p>
      <div className="space-x-4">
        {primaryCta}
        {secondaryCta}
      </div>
    </section>
  );
}
