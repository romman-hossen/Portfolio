import { entries } from "@/content/projects";
import { siteUrl } from "@/lib/site-url";
import { localePath } from "@/lib/i18n";

// Each page is listed once per language, with hreflang alternates.
function page(path) {
  return {
    url: `${siteUrl}${localePath("en", path)}`,
    alternates: {
      languages: {
        en: `${siteUrl}${localePath("en", path)}`,
        bn: `${siteUrl}${localePath("bn", path)}`,
      },
    },
  };
}

export default function sitemap() {
  return [page("/"), ...entries.map((e) => page(`/projects/${e.slug}`))];
}
