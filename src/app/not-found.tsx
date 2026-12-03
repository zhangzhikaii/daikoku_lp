import LocaleShell, { withSiteName } from "@/components/LocaleShell";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { NotFoundView } from "@/views";

// Rendered as out/404.html for any unknown URL. GitHub Pages serves one
// 404 page for the whole site, so it uses the default locale.
export const metadata = {
  title: withSiteName(getDictionary(defaultLocale).meta.notFound),
};

export default function NotFound() {
  return (
    <LocaleShell locale={defaultLocale}>
      <NotFoundView locale={defaultLocale} />
    </LocaleShell>
  );
}
