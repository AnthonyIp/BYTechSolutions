"use client";

import { useMemo } from "react";
import Image from "next/image";
import type { Locale, Ui } from "@/types/content";
import { cn } from "@/lib/utils";
import { useActiveSection, useScrolled } from "@/hooks/useScrollState";
import { SectionLink } from "./SectionLink";
import { ThemeToggle } from "./ThemeToggle";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileNav } from "./MobileNav";

export function Header({ ui, locale }: { ui: Ui; locale: Locale }) {
  const scrolled = useScrolled(10);
  const navIds = useMemo(() => ui.nav.map((n) => n.id), [ui.nav]);
  const active = useActiveSection(navIds);

  return (
    <header
      data-scrolled={scrolled}
      className="site-header sticky top-0 z-[60] border-b border-transparent"
    >
      <div className="mx-auto flex h-[72px] max-w-site items-center gap-5 px-6">
        <SectionLink
          locale={locale}
          hash="#top"
          aria-label="BYTech Solutions — accueil"
          className="mr-auto flex flex-shrink-0 items-center gap-2.5"
        >
          <Image
            src="/images/logo/bytech-icon.png"
            alt="Logo BYTech Solutions"
            width={40}
            height={31}
            priority
            className="h-[31px] w-auto"
          />
          <span className="whitespace-nowrap font-display text-lg font-bold tracking-tight">
            BYTech<span className="text-accent"> Solutions</span>
          </span>
        </SectionLink>

        <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 md:flex">
          {ui.nav.map((n) => (
            <SectionLink
              key={n.id}
              locale={locale}
              hash={n.href}
              data-active={active === n.id}
              className={cn(
                "relative rounded-lg px-3 py-2.5 text-[14.5px] font-medium transition-colors",
                "after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-sm after:bg-accent after:transition-transform after:duration-300",
                active === n.id
                  ? "text-text after:scale-x-100"
                  : "text-text-2 hover:text-text"
              )}
            >
              {n.label}
            </SectionLink>
          ))}
        </nav>

        <div className="flex flex-shrink-0 items-center gap-2">
          <LocaleSwitcher locale={locale} ariaLabel={ui.langAria} />
          <ThemeToggle ariaLabel={ui.themeAria} />
          <SectionLink
            locale={locale}
            hash="#contact"
            className="hidden h-10 items-center gap-2 rounded-xl bg-accent px-[18px] text-[14.5px] font-semibold text-on-accent shadow-ds-sm transition-all hover:-translate-y-0.5 hover:bg-accent-strong hover:shadow-ds md:inline-flex"
          >
            {ui.headerCta}
          </SectionLink>
          <MobileNav ui={ui} locale={locale} />
        </div>
      </div>
    </header>
  );
}
