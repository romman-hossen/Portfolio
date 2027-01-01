import { lang as rootLang } from "next/root-params";
import { isLocale } from "@/lib/i18n";
import { NotFoundView } from "@/components/shared/not-found-view";

export default async function NotFound() {
  const value = await rootLang();
  return <NotFoundView lang={isLocale(value) ? value : "en"} />;
}
