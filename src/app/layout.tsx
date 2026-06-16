import type { ReactNode } from "react";

// Root layout is a pass-through: the real <html>/<body> live in app/[locale]/layout.tsx
// so the `lang` attribute is correct per-locale in the static export.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
