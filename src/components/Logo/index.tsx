"use client";

import { useEffect, useState } from "react";
import VeloxTokyoLogo from "./veloxTokyo";
import CarLifeJapanLogo from "./carLifeJapan";
import TokyoJDMExperienceLogo from "./tokyoJdmExperience";
import { localePath } from "@/i18n/config";
import { useLocale } from "@/i18n/I18nProvider";

type Props = {
  size: number;
  className?: string;
};

export default function Logo({ size, className }: Props) {
  const [domain, setDomain] = useState("");
  const href = localePath(useLocale(), "/#top");

  useEffect(() => {
    setDomain(window.location.hostname);
  }, []);

  if (domain === "veloxtokyo.com")
    return <VeloxTokyoLogo size={size} className={className} href={href} />;
  else if (domain === "carlifejapan.com")
    return <CarLifeJapanLogo size={size} className={className} href={href} />;

  return (
    <TokyoJDMExperienceLogo size={size} className={className} href={href} />
  );
}
