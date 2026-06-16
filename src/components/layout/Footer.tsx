import Image from "next/image";
import Link from "next/link";
import type { Locale, Ui } from "@/types/content";
import { SectionLink } from "./SectionLink";

export function Footer({ ui, locale }: { ui: Ui; locale: Locale }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg px-6 pb-8 pt-[clamp(48px,6vw,72px)]">
      <div className="mx-auto grid max-w-site gap-10 [grid-template-columns:repeat(2,1fr)] md:[grid-template-columns:1.6fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <div className="mb-4 flex items-center gap-2.5">
            <Image
              src="/images/logo/bytech-icon.png"
              alt="Logo BYTech Solutions"
              width={36}
              height={28}
              className="h-7 w-auto"
            />
            <span className="font-display text-[17px] font-bold tracking-tight">
              BYTech Solutions
            </span>
          </div>
          <p className="max-w-[320px] text-[14.5px] leading-relaxed text-text-2">
            {ui.footerTag}
          </p>
        </div>

        <div>
          <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.1em] text-text-3">
            {ui.footerNav}
          </div>
          <nav className="flex flex-col gap-2.5">
            {ui.nav.map((n) => (
              <SectionLink
                key={n.id}
                locale={locale}
                hash={n.href}
                className="text-sm text-text-2 transition-colors hover:text-accent-strong"
              >
                {n.label}
              </SectionLink>
            ))}
          </nav>
        </div>

        <div>
          <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.1em] text-text-3">
            {ui.footerContact}
          </div>
          <div className="flex flex-col gap-2.5">
            <a
              href={`mailto:${ui.contactEmail}`}
              className="text-sm text-text-2 transition-colors hover:text-accent-strong"
            >
              {ui.contactEmail}
            </a>
            <SectionLink
              locale={locale}
              hash="#contact"
              className="text-sm text-text-2 transition-colors hover:text-accent-strong"
            >
              {ui.headerCta}
            </SectionLink>
          </div>
        </div>

        <div>
          <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.1em] text-text-3">
            {ui.footerLegal}
          </div>
          <div className="flex flex-col gap-2.5">
            <Link
              href={`/${locale}/mentions-legales`}
              className="text-sm text-text-2 transition-colors hover:text-accent-strong"
            >
              {ui.legalNotice}
            </Link>
            <Link
              href={`/${locale}/confidentialite`}
              className="text-sm text-text-2 transition-colors hover:text-accent-strong"
            >
              {ui.privacy}
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-9 flex max-w-site flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
        <span className="font-mono text-[13px] text-text-3">
          © {year} BYTech Solutions. {ui.rights}
        </span>
        <span className="flex items-center gap-2 text-[12.5px] text-text-3">
          <kbd className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-[11px]">
            ⌘K
          </kbd>
          {ui.paletteHint}
        </span>
      </div>
    </footer>
  );
}
