"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { AnchorHTMLAttributes } from "react";
import type { Locale } from "@/types/content";
import { scrollToHash } from "@/lib/scroll";

type SectionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  locale: Locale;
  /** Section hash, e.g. "#services" or "#top". */
  hash: string;
  onNavigate?: () => void;
};

/**
 * Links to an on-page section. If already on the locale home, it smoothly scrolls
 * (with header offset); otherwise it navigates home and lets the hash drive scroll.
 */
export function SectionLink({ locale, hash, onNavigate, children, ...props }: SectionLinkProps) {
  const pathname = usePathname();
  const router = useRouter();
  const home = `/${locale}`;
  const isHome = pathname === home || pathname === `${home}/`;
  const href = hash === "#top" ? home : `${home}${hash}`;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    if (isHome) {
      e.preventDefault();
      scrollToHash(hash);
      history.replaceState(null, "", hash === "#top" ? home : hash);
    } else {
      // Different route: navigate home, then scroll once mounted.
      e.preventDefault();
      router.push(href);
      window.setTimeout(() => scrollToHash(hash), 120);
    }
  };

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
