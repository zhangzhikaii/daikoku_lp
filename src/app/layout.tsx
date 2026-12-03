import { PropsWithChildren } from "react";

// Each locale has its own root layout that renders <html lang="…">:
// see src/app/(en)/layout.tsx and src/app/es/layout.tsx.
export default function RootLayout({ children }: PropsWithChildren) {
  return children;
}
