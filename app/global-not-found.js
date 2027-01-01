import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { notFound } from "@/content/microcopy";
import { NotFoundView } from "@/components/shared/not-found-view";

export const metadata = {
  title: `404 — ${notFound.title.en}`,
  description: notFound.body.en,
};

// URLs that match no route at all. Rendered outside the [lang] layout, so it brings its own <html>.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <NotFoundView lang="en" />
      </body>
    </html>
  );
}
