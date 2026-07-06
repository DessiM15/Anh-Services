"use client";

import ScrollReveal from "./ScrollReveal";

export default function BookConsultation() {
  return (
    <section id="book" aria-label="Book a consultation" className="py-20 md:py-28 bg-navy relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,white_1px,transparent_1px)] bg-[length:40px_40px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <p className="text-gold text-sm font-semibold uppercase tracking-widest mb-4">
            Take the First Step
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Secure Your{" "}
            <span className="text-gold">Financial Future?</span>
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Book a free, no-obligation consultation today. We&apos;ll listen to your
            goals, review your current situation, and show you exactly how we can
            help — with no pressure.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:9726071442"
              className="bg-gold hover:bg-gold/90 text-dark-navy font-semibold px-10 py-4 rounded-md text-sm transition-all hover:scale-105 inline-block"
            >
              Book a Free Consultation
            </a>
            <a
              href="tel:9726071442"
              className="border-2 border-white text-white hover:bg-white/10 font-semibold px-10 py-4 rounded-md text-sm transition-all inline-block"
            >
              Call (972) 607-1442
            </a>
          </div>

          <p className="mt-8 text-white/50 text-sm">
            Or email us at{" "}
            <a
              href="mailto:anh@doanfs.com"
              className="text-gold hover:text-gold/80 transition-colors underline"
            >
              anh@doanfs.com
            </a>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
