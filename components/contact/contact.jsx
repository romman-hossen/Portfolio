import { contact } from "@/content/microcopy";
import { person } from "@/content/site";
import { t } from "@/lib/i18n";
import { SectionLabel } from "@/components/shared/section-label";
import { ContactLinks } from "@/components/contact/contact-links";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactMotion } from "@/components/contact/contact-motion";

/** Splits a line's segments into word spans so each word can light up on scroll. */
function Words({ segs }) {
  return segs.flatMap((s, i) => {
    if (s.em) return [<em key={i} data-emph="" data-word="">{s.em}</em>];
    return s.t.split(/(\s+)/).map((w, j) =>
      w.trim() ? <span key={`${i}-${j}`} data-word="">{w}</span> : w
    );
  });
}

/** Contact: a statement that bleeds across the grid, then links on one side, the form on the other. */
export function Contact({ lang }) {
  const f = contact.form;
  const formCopy = {
    ...Object.fromEntries(Object.entries(f).filter(([k]) => k !== "errors").map(([k, v]) => [k, t(v, lang)])),
    errors: Object.fromEntries(Object.entries(f.errors).map(([k, v]) => [k, t(v, lang)])),
  };

  return (
    <ContactMotion id="contact" aria-labelledby="contact-title" className="relative scroll-mt-8">
      <div className="mx-auto max-w-page px-gutter pt-section pb-24 md:pb-40">
        <SectionLabel>{t(contact.label, lang)}</SectionLabel>

        <h2 id="contact-title" className="mt-10 max-w-[18ch] text-statement font-extrabold md:max-w-none">
          {contact.statement[lang].map((segs, i) => (
            <span key={i}>
              {i > 0 && " "}
              <span className="block">
                <Words segs={segs} />
              </span>
            </span>
          ))}
        </h2>

        <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-12 md:gap-x-6">
          <div className="md:col-span-5">
            <ContactLinks lang={lang} />
          </div>
          <div className="relative md:col-span-5 md:col-start-8">
            <ContactForm copy={formCopy} email={person.email} />
          </div>
        </div>
      </div>
    </ContactMotion>
  );
}
