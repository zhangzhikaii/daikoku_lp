"use client";

import clsx from "clsx";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { localePath } from "@/i18n/config";
import { useDictionary, useLocale } from "@/i18n/I18nProvider";

export const AboutSection: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  const locale = useLocale();
  const t = useDictionary().about;
  return (
    <section
      ref={ref}
      className={clsx(
        "flex flex-col p-10 gap-10",
        "md:flex-row md:py-30 md:justify-center",
        "lg:gap-10",
        "xl:gap-20",
      )}
      id="about"
    >
      <div
        className={clsx(
          "order-first flex flex-col justify-between gap-5",
          "md:order-last md:max-w-sm",
          "lg:max-w-xl lg:p-5",
          "xl:max-w-2xl",
          "transition-all duration-2000 ease-out",
          inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-[30px]",
        )}
      >
        <h1 className="text-5xl text-black font-bold">{t.title}</h1>
        <div>
          <h1 className="text-xl text-black">{t.intro}</h1>
          <a
            href={localePath(locale, "/daikoku/history")}
            className="text-gray-500 hover:underline"
          >
            {t.more}
          </a>
        </div>
        <h1 className="text-xl text-black">{t.outro}</h1>
      </div>
      <div
        className={clsx(
          "order-last shadow-2xl self-start",
          "md:order-first md:w-[300px]",
          "lg:w-sm",
          "transition-all duration-2000 ease-out",
          inView
            ? "opacity-100 translate-x-0"
            : "opacity-0 -translate-x-[30px]",
        )}
      >
        <Image
          src={`/intro.jpeg`}
          alt={`intro`}
          width={1566}
          height={1600}
          className="w-full h-auto object-cover pointer-events-none"
          priority
        />
      </div>
    </section>
  );
};
