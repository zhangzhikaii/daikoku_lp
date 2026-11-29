"use client";

import { useInView } from "react-intersection-observer";
import { Card } from "../Card";
import clsx from "clsx";
import { useMemo } from "react";
import { getActivities } from "@/db/activities";
import { useDictionary, useLocale } from "@/i18n/I18nProvider";

export const SpotSection: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });
  const locale = useLocale();
  const t = useDictionary().offerings;
  const activities = useMemo(() => getActivities(locale), [locale]);
  return (
    <section
      ref={ref}
      className={clsx(
        "flex flex-col p-10",
        "md:w-[45rem] md:mx-auto md:py-30",
        "lg:w-auto",
        "transition-all duration-2000 ease-out",
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[30px]",
      )}
      id="spot"
    >
      <h1 className="text-5xl text-black font-bold mb-5">{t.title}</h1>
      <div className={clsx("flex flex-col gap-5", "md:flex-row")}>
        {activities.map((activity, i) => {
          return <Card activity={activity} key={i} />;
        })}
      </div>
    </section>
  );
};
