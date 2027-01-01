import { person } from "@/content/site";
import { about } from "@/content/about";
import { skills } from "@/content/skills";
import { siteUrl } from "@/lib/site-url";

/** schema.org Person. Deliberately no phone number and no street address. */
export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name.en,
    jobTitle: person.role.en,
    email: `mailto:${person.email}`,
    url: siteUrl,
    sameAs: person.links.map((l) => l.href),
    address: { "@type": "PostalAddress", addressCountry: "BD" },
    alumniOf: { "@type": "EducationalOrganization", name: about.education.institution.en },
    knowsAbout: skills.groups.flatMap((g) => g.items),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
