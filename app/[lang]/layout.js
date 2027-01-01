import "../globals.css";
import { fontVariables } from "@/lib/fonts";
import { LOCALES, isLocale, t } from "@/lib/i18n";
import { meta, nav, a11y, person } from "@/content/site";
import { shortcuts } from "@/content/microcopy";
import { SiteNav } from "@/components/layout/site-nav";
import { Footer } from "@/components/layout/footer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { ShortcutSheet } from "@/components/shared/shortcut-sheet";
import { PersonJsonLd } from "@/components/shared/person-json-ld";
import { siteUrl } from "@/lib/site-url";
import { THEME_SCRIPT } from "@/lib/theme-script";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : "en";
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t(meta.title, lang), template: `%s — ${t(person.name, lang)}` },
    description: t(meta.description, lang),
    alternates: {
      canonical: lang === "en" ? "/" : "/bn",
      languages: { en: "/", bn: "/bn", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: t(person.name, lang),
      title: t(meta.title, lang),
      description: t(meta.description, lang),
      locale: lang === "en" ? "en_US" : "bn_BD",
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport = {
  themeColor: "#050505",
  colorScheme: "dark light",
};

export default async function RootLayout({ children, params }) {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : "en";

  const navLabels = {
    primary: t(nav.primaryLabel, lang),
    home: t(nav.home, lang),
    cta: t(nav.cta, lang),
    cvHref: person.cv,
    menu: t(nav.menu, lang),
    close: t(nav.close, lang),
    theme: t(nav.theme, lang),
    lang: { ...nav.lang, group: t(nav.lang.group, lang) },
  };

  return (
    <html lang={lang} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <div id="top" />
        <a
          href="#main"
          className="fixed top-3 left-gutter z-[60] -translate-y-24 rounded-pill bg-accent px-4 py-2 text-small font-medium text-accent-ink focus-visible:translate-y-0"
        >
          {t(a11y.skip, lang)}
        </a>
        <PersonJsonLd />
        <SmoothScroll />
        <SiteNav
          lang={lang}
          items={nav.items.map((i) => ({ id: i.id, label: t(i.label, lang) }))}
          labels={navLabels}
        />
        {children}
        <Footer lang={lang} />
        <ShortcutSheet
          lang={lang}
          email={person.email}
          items={shortcuts.items.map((i) => ({ ...i, label: t(i.label, lang) }))}
          copy={{
            title: t(shortcuts.title, lang),
            description: t(shortcuts.description, lang),
            note: t(shortcuts.note, lang),
            emailCopied: t(shortcuts.emailCopied, lang),
            close: "Esc",
          }}
        />
      </body>
    </html>
  );
}
