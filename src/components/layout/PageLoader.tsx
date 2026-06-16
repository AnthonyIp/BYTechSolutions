import Image from "next/image";

/**
 * Initial page loader, ported from the maquette. It auto-dismisses through a
 * CSS animation (see `.page-loader` in globals.css), so it fades out reliably
 * even before/without JS hydration and never traps the page.
 */
export function PageLoader() {
  return (
    <div className="page-loader fixed inset-0 z-[200] grid place-items-center bg-bg">
      <div className="flex animate-popin flex-col items-center gap-[22px]">
        <div className="relative grid h-[84px] w-[84px] place-items-center">
          <span className="absolute inset-0 rounded-[24px] border-2 border-border" />
          <span className="absolute inset-0 animate-spin-slow rounded-[24px] border-2 border-transparent border-r-accent border-t-accent" />
          <Image
            src="/images/logo/bytech-icon.png"
            alt=""
            width={44}
            height={34}
            priority
            className="h-[34px] w-auto"
          />
        </div>
        <div className="font-display text-lg font-bold tracking-tight">
          BYTech<span className="text-accent"> Solutions</span>
        </div>
        <div className="relative h-1 w-[170px] overflow-hidden rounded bg-surface-2">
          <span className="absolute inset-y-0 w-[45%] animate-loaderbar rounded bg-gradient-to-r from-accent to-mint" />
        </div>
      </div>
    </div>
  );
}
