"use client";

import { useEffect, useState } from "react";
import VeloxTokyoLogo from "./veloxTokyo";
import CarLifeJapanLogo from "./carLifeJapan";
import TokyoJDMExperienceLogo from "./tokyoJdmExperience";

type Props = {
  size: number;
  className?: string;
};

export default function Logo({ size, className }: Props) {
  const [domain, setDomain] = useState("");

  useEffect(() => {
    setDomain(window.location.hostname);
  }, []);

  if (domain === "veloxtokyo.com")
    return <VeloxTokyoLogo size={size} className={className} />;
  else if (domain === "carlifejapan.com")
    return <CarLifeJapanLogo size={size} className={className} />;

  return <TokyoJDMExperienceLogo size={size} className={className} />;
}
