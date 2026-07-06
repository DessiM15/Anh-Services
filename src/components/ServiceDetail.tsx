"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const serviceBlocks = [
  {
    title: "Insurance Protection",
    subtitle: "Medicare, Life, P&C & Health",
    description:
      "We help you navigate the complex world of insurance to find the right coverage at the right price. Whether you need Medicare guidance, life insurance to protect your family, property & casualty coverage for your home and auto, or comprehensive health insurance — we shop 50+ A-rated carriers to find your best fit.",
    points: [
      "Medicare Supplement & Advantage plans",
      "Term, Whole, and Universal Life insurance",
      "Homeowners, Auto, and Umbrella policies",
      "Individual and Family health coverage",
      "Long-term care protection",
    ],
    image: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=800&h=600&fit=crop",
    imageAlt: "Family reviewing insurance documents with financial advisor",
  },
  {
    title: "Retirement & Wealth",
    subtitle: "Planning, Preservation & Growth",
    description:
      "Your retirement should be a reward — not a worry. We build personalized strategies that account for your income needs, tax situation, risk tolerance, and legacy goals. From accumulation to distribution, we guide you through every phase.",
    points: [
      "IRA, 401(k) & pension rollovers",
      "Social Security optimization",
      "Income planning & distribution strategy",
      "Estate planning coordination",
      "Tax-efficient wealth transfer",
    ],
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop",
    imageAlt: "Couple planning their retirement with financial charts and documents",
  },
];

export default function ServiceDetail() {
  return (
    <section aria-label="Detailed service information">
      {serviceBlocks.map((block, index) => (
        <div
          key={block.title}
          className={index % 2 === 0 ? "bg-navy" : "bg-dark-navy"}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                index % 2 === 1 ? "lg:[direction:rtl]" : ""
              }`}
            >
              {/* Text */}
              <ScrollReveal direction={index % 2 === 0 ? "left" : "right"}>
                <div className={index % 2 === 1 ? "lg:[direction:ltr]" : ""}>
                  <p className="text-gold text-sm font-semibold uppercase tracking-wider mb-2">
                    {block.subtitle}
                  </p>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    {block.title}
                  </h2>
                  <p className="text-white/70 text-base leading-relaxed mb-8">
                    {block.description}
                  </p>

                  <ul className="space-y-3">
                    {block.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-white/80 text-sm"
                      >
                        <svg
                          className="w-5 h-5 text-gold flex-shrink-0 mt-0.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              {/* Image */}
              <ScrollReveal direction={index % 2 === 0 ? "right" : "left"}>
                <div className={`relative rounded-xl overflow-hidden ${index % 2 === 1 ? "lg:[direction:ltr]" : ""}`}>
                  <Image
                    src={block.image}
                    alt={block.imageAlt}
                    width={800}
                    height={600}
                    className="w-full h-72 md:h-96 object-cover rounded-xl"
                    loading="lazy"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/30 to-transparent rounded-xl" />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
