"use client";

import React, { useEffect, useState } from "react";
import Logo from "../Logo";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  localeLabels,
  localePath,
  locales,
  stripLocale,
  switchLocalePath,
} from "@/i18n/config";
import { useDictionary, useLocale } from "@/i18n/I18nProvider";
import { savePreferredLocale } from "@/i18n/detectLocale";

const Header: React.FC = () => {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useDictionary().header;

  const variant = stripLocale(pathname) === "/" ? "home" : "default";

  const [visible, setVisible] = useState(variant === "default");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (variant !== "home") return;

    const handleScroll = () => {
      const scrollY = window.scrollY;

      if (scrollY > 10) {
        setVisible(true);
        setScrolled(true);
      } else {
        setVisible(false);
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [variant]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}
      `}
    >
      <div
        className={`mx-auto flex items-center justify-between px-12 py-6
          backdrop-blur-md
          bg-white/10
          ${scrolled ? "shadow-sm" : ""}
        `}
      >
        <Logo size={100} />

        {/* Nav */}
        <div className="flex items-center gap-6">
          <nav className="space-x-6 font-semibold text-md text-black hidden md:block">
            <Link
              href={localePath(locale, "/#about")}
              className="hover:opacity-70 transition"
            >
              {t.about}
            </Link>
            <Link
              href={localePath(locale, "/#spot")}
              className="hover:opacity-70 transition"
            >
              {t.offerings}
            </Link>
            <a
              href={localePath(locale, "/contact")}
              className="hover:opacity-70 transition"
            >
              {t.contact}
            </a>
          </nav>
          <LanguageSwitcher pathname={pathname} label={t.language} />
        </div>
      </div>
    </header>
  );
};

/** Links to the current page in each locale. Hidden on untranslated pages. */
const LanguageSwitcher: React.FC<{ pathname: string; label: string }> = ({
  pathname,
  label,
}) => {
  const locale = useLocale();

  if (switchLocalePath(pathname, locale) == null) return null;

  return (
    <div
      className="flex items-center gap-1 text-sm font-semibold text-black"
      aria-label={label}
    >
      {locales.map((target, i) => (
        <React.Fragment key={target}>
          {i > 0 && <span className="opacity-40">|</span>}
          {target === locale ? (
            <span aria-current="true">{localeLabels[target]}</span>
          ) : (
            // Plain <a>: each locale has its own root layout, so this is a full page load.
            <a
              href={switchLocalePath(pathname, target) ?? "/"}
              hrefLang={target}
              lang={target}
              onClick={() => savePreferredLocale(target)}
              className="opacity-50 hover:opacity-100 transition"
            >
              {localeLabels[target]}
            </a>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Header;

/**
 * 使用方式：
 *
 * 1. 首页（滚动才显示）
 * <Header variant="home" />
 *
 * 2. 普通页面（默认显示）
 * <Header variant="default" />
 */
