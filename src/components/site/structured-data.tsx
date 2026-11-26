import { FOUNDER } from "@/content/founder";
import { WORRIES } from "@/content/levels";
import { PATH_ORDER, PATHS } from "@/content/paths";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Schema.org JSON-LD for search engines and AI answer engines (GEO). Only facts already on the page:
 * no price, schedule, address or opening date, because none of them is decided yet.
 */
export function StructuredData() {
  const organization = {
    "@type": "EducationalOrganization",
    "@id": `${SITE_URL}/#organizatie`,
    name: SITE_NAME,
    alternateName: "LVL 0 Esports Academy",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon-512.png`,
    image: `${SITE_URL}/og.png`,
    description: SITE_DESCRIPTION,
    areaServed: { "@type": "City", name: "Iași", containedInPlace: { "@type": "Country", name: "România" } },
    address: { "@type": "PostalAddress", addressLocality: "Iași", addressCountry: "RO" },
    audience: { "@type": "PeopleAudience", suggestedMinAge: 7, suggestedMaxAge: 17 },
    knowsAbout: ["esports", "educație prin jocuri video", ...PATH_ORDER.map((key) => PATHS[key].name)],
    ...(FOUNDER.email ? { email: FOUNDER.email } : {}),
    founder: {
      "@type": "Person",
      name: FOUNDER.name,
      jobTitle: FOUNDER.role,
      description: FOUNDER.facts.join(" "),
      alumniOf: { "@type": "CollegeOrUniversity", name: "University of Twente" },
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: "ro-RO",
    publisher: { "@id": `${SITE_URL}/#organizatie` },
  };

  const faq = {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#intrebari`,
    inLanguage: "ro-RO",
    mainEntity: WORRIES.map((item) => ({
      "@type": "Question",
      name: item.title,
      acceptedAnswer: { "@type": "Answer", text: item.body },
    })),
  };

  const graph = { "@context": "https://schema.org", "@graph": [organization, website, faq] };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot break out of the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
