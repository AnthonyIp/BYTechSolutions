"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { defaultLocale } from "@/lib/i18n";

// Bare root: French is the default locale, so "/" always sends to "/fr".
// In production netlify.toml also redirects "/" → "/fr/" at the edge; this
// covers local/static navigation with a branded splash (no English flash).
export default function RootRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace(`/${defaultLocale}`);
  }, [router]);

  return (
    <div
      lang="fr"
      style={{
        display: "flex",
        minHeight: "100vh",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        background: "#f7faf8",
        color: "#1f2a24",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=/${defaultLocale}`} />
      </noscript>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          border: "3px solid #d7ece0",
          borderTopColor: "#16a34a",
          borderRightColor: "#16a34a",
          animation: "spin 0.9s linear infinite",
        }}
      />
      <a href={`/${defaultLocale}`} style={{ color: "#0f7a39", fontWeight: 600 }}>
        BYTech Solutions — Aller au site
      </a>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
