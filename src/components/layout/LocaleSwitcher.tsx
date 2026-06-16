"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/types/content";
import { locales } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LocaleSwitcher({
  locale,
  ariaLabel,
}: {
  locale: Locale;
  ariaLabel: string;
}) {
  const pathname = usePathname();

  /** Swap the leading locale segment, keep the rest of the path. */
  const hrefFor = (target: Locale) => {
    const segments = (pathname || `/${locale}`).split("/");
    if (locales.includes(segments[1] as Locale)) {
      segments[1] = target;
    } else {
      segments.splice(1, 0, target);
    }
    const next = segments.join("/");
    return next.startsWith("/") ? next : `/${next}`;
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="flex h-[38px] items-center gap-1.5 rounded-[10px] border border-border bg-surface px-3 font-mono text-[12.5px] font-semibold tracking-wide transition-colors hover:border-accent"
    >
      <Link
        href={hrefFor("fr")}
        aria-current={locale === "fr"}
        className={cn(locale === "fr" ? "text-accent-strong" : "text-text-3")}
      >
        FR
      </Link>
      <span className="text-text-3">/</span>
      <Link
        href={hrefFor("en")}
        aria-current={locale === "en"}
        className={cn(locale === "en" ? "text-accent-strong" : "text-text-3")}
      >
        EN
      </Link>
    </div>
  );
}
