"use client";

import clsx from "clsx";
import Image from "next/image";
import { Fragment } from "react";
import { useInView } from "react-intersection-observer";
import { localePath } from "@/i18n/config";
import { useDictionary, useLocale } from "@/i18n/I18nProvider";

export const TitleSection: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });
  const locale = useLocale();
  const t = useDictionary().hero;
  return (
    <section className="relative w-full" id="top">
      <div ref={ref} className={clsx("grid grid-cols-1", "sm:grid-cols-3")}>
        <Image
          src={`/cover_1.jpeg`}
          alt={`cover 1`}
          width={1066}
          height={1600}
          className={clsx(
            "hidden w-full h-auto object-cover pointer-events-none",
            "sm:block",
          )}
          priority
        />
        <Image
          src={`/cover_2.jpeg`}
          alt={`cover 2`}
          width={1066}
          height={1600}
          className={clsx(
            "hidden w-full h-auto object-cover pointer-events-none",
            "sm:block",
          )}
          priority
        />
        <Image
          src={`/cover_3.jpeg`}
          alt={`cover 3`}
          width={1066}
          height={1600}
          className="w-full h-auto object-cover pointer-events-none"
          priority
        />
      </div>
      <div
        className={clsx(
          "absolute inset-0 flex items-center justify-center px-6",
          "md:px-12",
          "transition-all duration-2000 ease-out",
          inView
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-[-5rem]",
        )}
      >
        {/*
          The group shrinks to its longest line, so it is centered as a whole
          and the button sits at the title's bottom-left. Lines come from the
          dictionary and never wrap on their own: automatic wrapping would
          stretch the group to full width and break the centering.
        */}
        <div className="flex flex-col items-start">
          <h1
            className={clsx(
              "pointer-events-none text-white font-bold text-4xl drop-shadow whitespace-nowrap",
              "lg:text-5xl xl:text-6xl 2xl:text-7xl",
            )}
          >
            <TitleLines lines={t.titleLines.mobile} className="md:hidden" />
            <TitleLines
              lines={t.titleLines.desktop}
              className="hidden md:inline"
            />
          </h1>
          <a
            className={clsx(
              "text-md font-semibold text-black uppercase bg-white py-2 px-3 rounded-md mt-3 opacity-80 border-2 border-gray-100",
              "transition-all duration-300 ease-out",
              "hover:bg-transparent hover:text-white hover:opacity-100",
              "md:text-xl md:px-4 md:mt-5",
            )}
            href={localePath(locale, "/#spot")}
          >
            {t.bookNow}
          </a>
        </div>
      </div>
    </section>
  );
};

const TitleLines: React.FC<{ lines: string[]; className: string }> = ({
  lines,
  className,
}) => (
  <span className={className}>
    {lines.map((line, i) => (
      <Fragment key={i}>
        {i > 0 && <br />}
        {line}
      </Fragment>
    ))}
  </span>
);
