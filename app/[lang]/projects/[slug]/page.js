import { notFound } from "next/navigation";
import { entries } from "@/content/projects";
import { isLocale, t, localePath } from "@/lib/i18n";
import { getEntry } from "@/lib/content";
import { CaseStudy } from "@/components/case-study/case-study";

// Every valid slug is prerendered; the page reads params only to pick one. Navigations
// are made instant by per-link prefetching on the work rows instead of an App Shell.
export const instant = false;

export function generateStaticParams() {
  return entries.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const entry = getEntry(slug);
  if (!entry || !isLocale(lang)) return {};
  const path = `/projects/${slug}`;
  return {
    title: t(entry.title, lang),
    description: t(entry.summary, lang),
    alternates: {
      canonical: localePath(lang, path),
      languages: { en: localePath("en", path), bn: localePath("bn", path), "x-default": localePath("en", path) },
    },
    openGraph: { type: "article", title: t(entry.title, lang), description: t(entry.summary, lang) },
  };
}

export default async function ProjectPage({ params }) {
  const { lang, slug } = await params;
  const entry = getEntry(slug);
  if (!isLocale(lang) || !entry) notFound();
  return <CaseStudy entry={entry} lang={lang} />;
}
