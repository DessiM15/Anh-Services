"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import ScrollReveal from "./ScrollReveal";

const testimonials = [
  {
    quote:
      "Anh helped us find Medicare coverage that saved us over $200 a month compared to what we were paying. His patience in explaining every option made all the difference.",
    name: "Robert & Linda M.",
    role: "Retired Couple, Sugar Land",
  },
  {
    quote:
      "After 20 years at my company, I had no idea what to do with my 401(k). Anh walked me through every option and built a retirement income plan I actually understand and trust.",
    name: "Patricia K.",
    role: "Recent Retiree",
  },
  {
    quote:
      "As a small business owner, I needed life insurance and a succession plan. Anh handled both and coordinated with my CPA to make sure everything was tax-efficient.",
    name: "David T.",
    role: "Business Owner, Houston",
  },
  {
    quote:
      "I was overwhelmed trying to pick health insurance after leaving my job. Anh compared plans from dozens of carriers and found coverage that fit my budget and my family's needs.",
    name: "Maria S.",
    role: "Self-Employed Professional",
  },
  {
    quote:
      "Anh doesn't just sell policies — he builds relationships. He's been our family's advisor for years and always puts our interests first. That's rare in this industry.",
    name: "James & Carol W.",
    role: "Long-Term Clients",
  },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section aria-labelledby="testimonials-heading" className="py-20 md:py-28 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 id="testimonials-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
              What Our Clients Say
            </h2>
            <p className="mt-4 text-navy/70 text-lg">
              Real stories from real families we&apos;ve helped protect and grow.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] px-3"
                  >
                    <div className="bg-white rounded-xl p-8 h-full flex flex-col shadow-sm">
                      {/* Stars */}
                      <div className="flex gap-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-5 h-5 text-gold"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>

                      <blockquote className="text-navy/70 text-sm leading-relaxed flex-1 italic">
                        &ldquo;{testimonial.quote}&rdquo;
                      </blockquote>

                      <div className="mt-6 pt-4 border-t border-navy/10">
                        <p className="font-semibold text-navy text-sm">
                          {testimonial.name}
                        </p>
                        <p className="text-navy/50 text-xs mt-0.5">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={scrollPrev}
              className="absolute top-1/2 -translate-y-1/2 -left-2 md:-left-4 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-navy hover:text-gold transition-colors"
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={scrollNext}
              className="absolute top-1/2 -translate-y-1/2 -right-2 md:-right-4 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-navy hover:text-gold transition-colors"
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
