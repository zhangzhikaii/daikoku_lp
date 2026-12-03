import { PropsWithChildren } from "react";
import LocaleShell, { shellMetadata } from "@/components/LocaleShell";

export const metadata = shellMetadata;

export default function Layout({ children }: PropsWithChildren) {
  return (
    <LocaleShell locale="en" detectLocale>
      {children}
    </LocaleShell>
  );
}
