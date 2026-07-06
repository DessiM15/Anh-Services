"use client";

import ScrollReveal from "./ScrollReveal";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  {
    value: 27,
    suffix: "+",
    label: "Years of Experience",
    description: "Over two decades of corporate and financial services expertise guiding families and individuals.",
  },
  {
    value: 500,
    suffix: "+",
    label: "Families Served",
    description: "Hundreds of families trust us with their insurance, retirement, and wealth management needs.",
  },
  {
    value: 50,
    suffix: "+",
    label: "Insurance Carriers",
    description: "Access to 50+ A-rated carriers means we find the best coverage and rates for your situation.",
  },
  {
    value: 100,
    suffix: "%",
    label: "Independent",
    description: "We work for you — not an insurance company. Our recommendations are always in your best interest.",
  },
];

export default function TrustStats() {
  return (
    <section aria-labelledby="trust-heading" className="py-20 md:py-28 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 id="trust-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
              Why Families <span className="text-gold">Trust Us</span>
            </h2>
            <p className="mt-4 text-navy/70 text-lg">
              Numbers that reflect our commitment to our clients.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 0.1}>
              <div className="bg-white rounded-xl p-6 md:p-8 text-center hover:shadow-lg transition-shadow">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-gold mb-3">
                  <AnimatedCounter
                    end={stat.value}
                    suffix={stat.suffix}
                  />
                </div>
                <h3 className="text-base md:text-lg font-semibold text-navy mb-2">
                  {stat.label}
                </h3>
                <p className="text-navy/60 text-xs md:text-sm">{stat.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
