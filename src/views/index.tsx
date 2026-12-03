/**
 * Page bodies shared by every locale. The route files under `src/app/(en)` and
 * `src/app/es` only pick the locale and render these.
 */
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { AboutSection } from "@/components/AboutSection";
import { ActivityPageTemplate } from "@/components/ActivityPageTemplate";
import SharedLayout from "@/components/SharedLayout";
import { SpotSection } from "@/components/SpotSection";
import { TitleSection } from "@/components/TitleSection";
import { activityData, getActivity } from "@/db/activities";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function HomeView() {
  return (
    <div className="font-sans items-center justify-items-center min-h-screen bg-white">
      <main className="flex flex-col">
        <TitleSection />
        <AboutSection />
        <SpotSection />
      </main>
    </div>
  );
}

export const activityStaticParams = () =>
  activityData.map((activity) => ({ id: activity.id }));

export const activityMetadata = (id: string, locale: Locale): Metadata => ({
  title: getActivity(id, locale)?.title ?? "Product",
});

export function ActivityView({ id, locale }: { id: string; locale: Locale }) {
  const product = getActivity(id, locale);

  if (!product) notFound();

  if (product.id === "hakone") redirect(localePath(locale, "/coming-soon"));

  return <ActivityPageTemplate product={product} />;
}

export const comingSoonMetadata = (locale: Locale): Metadata => ({
  title: getDictionary(locale).meta.comingSoon,
});

export function ComingSoonView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).comingSoon;
  return (
    <SharedLayout>
      <div className="my-20">
        <h1 className="text-4xl font-bold mb-2">{t.title}</h1>
        <h2 className="text-2xl font-semibold text-gray-600">{t.message}</h2>
      </div>
    </SharedLayout>
  );
}

export function NotFoundView({ locale }: { locale: Locale }) {
  return (
    <SharedLayout>
      <div className="my-20">
        <h1 className="text-4xl font-bold mb-2">404</h1>
        <h2 className="text-2xl font-semibold text-gray-600">
          {getDictionary(locale).notFound.message}
        </h2>
      </div>
    </SharedLayout>
  );
}

/** For pages that aren't built yet. */
export function redirectToComingSoon(locale: Locale): never {
  redirect(localePath(locale, "/coming-soon"));
}
