"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const faqs = [
  {
    question: "What does a free consultation include?",
    answer:
      "During your free consultation, we'll review your current financial situation, discuss your goals and concerns, identify any gaps in protection or planning, and outline a preliminary strategy. There's no pressure and no obligation — it's simply a conversation to see how we can help.",
  },
  {
    question: "How is Doan Financial Services different from other advisors?",
    answer:
      "We're 100% independent, which means we work for you — not an insurance company. We have access to 50+ A-rated carriers through our affiliation with 3Mark Financial, so we can shop the entire market to find the best coverage and rates for your specific situation. Our approach combines analytical precision with genuine care for your outcomes.",
  },
  {
    question: "What types of insurance do you offer?",
    answer:
      "We provide comprehensive insurance solutions including Medicare (Supplement & Advantage), Life Insurance (Term, Whole, Universal), Property & Casualty (Home, Auto, Umbrella), Health Insurance (Individual & Family), and Long-Term Care coverage. We tailor recommendations to your specific needs and budget.",
  },
  {
    question: "Do I need to have a large portfolio to work with you?",
    answer:
      "Not at all. We work with individuals and families at every stage of their financial journey. Whether you're just starting to build wealth, planning for retirement, or looking to preserve and transfer assets, we have solutions that fit your situation.",
  },
  {
    question: "How do you charge for your services?",
    answer:
      "Our compensation varies by service. For insurance products, we're typically compensated by the carriers — meaning there's no direct cost to you. For financial planning and advisory services, we'll discuss our fee structure during your consultation so there are no surprises.",
  },
  {
    question: "Can you work with my existing CPA or attorney?",
    answer:
      "Absolutely. We believe in a collaborative approach and regularly work alongside CPAs, estate planning attorneys, and other professionals to ensure your financial strategy is comprehensive and coordinated. We're happy to be part of your existing team.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 id="faq-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-navy/70 text-lg">
              Common questions about our services and approach.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <ScrollReveal key={index} delay={index * 0.05}>
              <div className="border border-navy/10 rounded-xl overflow-hidden">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-light-gray/50 transition-colors"
                  aria-expanded={openIndex === index}
                >
                  <span className="text-navy font-semibold text-sm md:text-base pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gold flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="text-navy/60 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
