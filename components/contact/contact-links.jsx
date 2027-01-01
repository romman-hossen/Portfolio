import { person } from "@/content/site";
import { contact } from "@/content/microcopy";
import { a11y } from "@/content/site";
import { t } from "@/lib/i18n";
import { CopyEmail } from "@/components/contact/copy-email";

/** Email, LinkedIn, GitHub as big text rows. No icons: the words are the links. */
export function ContactLinks({ lang }) {
  const rowClass = "flex items-center justify-between gap-4 border-b border-line py-5";
  const linkClass =
    "min-w-0 break-words text-lead font-medium underline decoration-line-strong underline-offset-[6px] transition-colors duration-(--dur-hover) hover:decoration-accent";

  return (
    <div>
      <h3 className="mono-label border-b border-line pb-3">{t(contact.channels, lang)}</h3>
      <ul>
        <li className={rowClass}>
          <div className="min-w-0">
            <p className="mono-label mb-1">{t(contact.emailLabel, lang)}</p>
            <a href={`mailto:${person.email}`} className={linkClass}>
              {person.email}
            </a>
          </div>
          <CopyEmail
            email={person.email}
            labels={{ copy: t(contact.copy, lang), copied: t(contact.copied, lang), failed: t(contact.copyFailed, lang) }}
          />
        </li>
        {person.links.map((link) => (
          <li key={link.id} className={rowClass}>
            <div className="min-w-0">
              <p className="mono-label mb-1">{link.label}</p>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {link.handle}
                <span className="sr-only"> {t(a11y.external, lang)}</span>
              </a>
            </div>
            <span aria-hidden="true" className="font-mono text-mono text-quiet">↗</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-[36ch] text-small text-muted">{t(contact.note, lang)}</p>
    </div>
  );
}
