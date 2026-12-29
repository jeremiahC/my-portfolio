import { about, faq, services, site } from "@/content/site";

/** JSON-LD for search engines and AI answers: the business, its services and its FAQ. */
export function structuredData(url: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${url}#business`,
        name: site.name,
        url,
        description: site.description,
        founder: { "@type": "Person", name: site.owner, jobTitle: "Full-stack developer" },
        areaServed: ["AU", "US", "GB", "CA", "NZ"],
        image: new URL(about.portrait, url).toString(),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: site.tagline,
          itemListElement: services.items.map((s) => ({
            "@type": "Offer",
            name: s.name,
            // Price text only: the plan doesn't name a currency yet.
            description: `${s.summary} ${s.price}. ${s.time}.`,
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
