export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: "Doan Financial Services",
    description:
      "Independent financial services firm providing insurance, retirement planning, wealth management, and tax strategy for individuals and families in Texas.",
    url: "https://anh-services.vercel.app",
    telephone: "+19726071442",
    email: "anh@doanfs.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sugar Land",
      addressRegion: "TX",
      addressCountry: "US",
    },
    founder: {
      "@type": "Person",
      name: "Anh Doan",
      jobTitle: "Founder & Principal Advisor",
      description:
        "BS Electrical Engineering from Kansas State University with 27 years of corporate experience in Engineering and Financial Services.",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Kansas State University",
      },
      knowsAbout: [
        "Insurance",
        "Financial Planning",
        "Retirement Planning",
        "Wealth Management",
        "Tax Strategy",
      ],
    },
    areaServed: {
      "@type": "State",
      name: "Texas",
    },
    serviceType: [
      "Medicare Insurance",
      "Life Insurance",
      "Property & Casualty Insurance",
      "Health Insurance",
      "Financial Planning",
      "Retirement Planning",
      "Wealth Management",
      "Tax Strategy",
      "Business Succession Planning",
    ],
    brand: {
      "@type": "Organization",
      name: "3Mark Financial",
      description: "Affiliated Advisors",
    },
    sameAs: [],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Doan Financial Services",
    url: "https://anh-services.vercel.app",
    description:
      "Comprehensive financial services for individuals and families — insurance, retirement planning, wealth management, and tax strategy.",
    publisher: {
      "@type": "Organization",
      name: "Doan Financial Services",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}
