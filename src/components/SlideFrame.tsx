import type { ReactNode } from "react";
import {
  client,
  company,
  formatSlideNumber,
  TOTAL_SLIDES,
} from "../data/proposal";
import { useIsFluidLayout } from "../context/LayoutContext";
import { ClientLogo } from "./brand/ClientLogo";
import { SlideBackdrop } from "./brand/SlideBackdrop";
import { ShevaLogo } from "./brand/ShevaLogo";

interface SlideFrameProps {
  children: ReactNode;
  slideNumber: number;
  title?: string;
  dark?: boolean;
  showFooter?: boolean;
  className?: string;
}

export function SlideFrame({
  children,
  slideNumber,
  title,
  dark = false,
  showFooter = slideNumber > 1,
  className = "",
}: SlideFrameProps) {
  const fluid = useIsFluidLayout();

  return (
    <section
      className={`relative flex w-full flex-col ${
        fluid ? "min-h-full overflow-visible" : "h-full overflow-hidden"
      } ${dark ? "bg-[#12263F] text-white" : "bg-white text-navy"} ${className}`}
      aria-label={
        title ? `Slide ${slideNumber}: ${title}` : `Slide ${slideNumber}`
      }
    >
      <SlideBackdrop variant={dark ? "navy" : "light"} />

      <div
        className={`relative z-10 flex min-h-0 flex-1 flex-col ${
          fluid ? "px-5 pb-28 pt-8 sm:px-8 sm:pt-10" : "px-24 pb-20 pt-14"
        }`}
      >
        {children}
      </div>

      {showFooter && (
        <footer
          className={`z-20 flex items-center justify-between gap-4 border-t ${
            fluid
              ? "relative mt-8 px-5 pb-24 pt-4 sm:px-8"
              : "absolute inset-x-0 bottom-0 px-24 pb-5 pt-3"
          } ${
            dark
              ? "border-white/10 text-white/45"
              : "border-border/80 text-muted"
          }`}
        >
          <div className="flex min-w-0 items-center gap-4">
            <ShevaLogo
              variant={dark ? "white" : "blue"}
              size={fluid ? 22 : 26}
              className="opacity-85"
            />
            <div className="min-w-0">
              {fluid ? (
                <p className="leading-relaxed">
                  <span className="block font-medium opacity-90">
                    {company.name}
                  </span>
                  <span className="mt-0.5 block text-base">
                    {company.email} · {company.phone}
                  </span>
                </p>
              ) : (
                <p className="truncate text-[18px]">
                  {company.name} · {company.email} · {company.phone} ·{" "}
                  {company.website}
                </p>
              )}
            </div>
            {!fluid && !dark && (
              <>
                <span className="h-5 w-px shrink-0 bg-border" aria-hidden />
                <div className="flex items-center gap-2.5 opacity-90">
                  <span className="text-[16px] font-semibold uppercase tracking-[0.14em] text-muted">
                    For
                  </span>
                  <ClientLogo height={32} maxWidth={120} />
                </div>
              </>
            )}
            {!fluid && dark && (
              <p className="shrink-0 text-[18px] text-white/35">
                For {client.name}
              </p>
            )}
          </div>
          <p className="shrink-0 text-lg font-semibold tabular-nums tracking-wide">
            {formatSlideNumber(slideNumber, TOTAL_SLIDES)}
          </p>
        </footer>
      )}
    </section>
  );
}
