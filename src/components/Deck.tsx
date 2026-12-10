import {
  AnimatePresence,
  motion,
  useReducedMotion as useFmReducedMotion,
} from "framer-motion";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaQrcode,
  FaTh,
} from "react-icons/fa";
import { ShevaLogo } from "./brand/ShevaLogo";
import { ShareQrPanel } from "./ShareQrPanel";
import { LayoutProvider } from "../context/LayoutContext";
import {
  formatSlideNumber,
  getSlide,
  shareUrlForSlide,
  slides,
  TOTAL_SLIDES,
} from "../data/proposal";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useViewportMode } from "../hooks/useViewportMode";
import { resolveSlide } from "../slides";

function parseHash(): number {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const n = Number.parseInt(raw, 10);
  if (Number.isFinite(n) && n >= 1 && n <= TOTAL_SLIDES) return n - 1;
  return 0;
}

function writeHash(index: number) {
  const next = `#/${index + 1}`;
  if (window.location.hash !== next) {
    window.history.replaceState(null, "", next);
  }
}

export function Deck() {
  const { layout, scale, stageW, stageH, isTouch } = useViewportMode();
  const fluid = layout === "fluid";
  const prefersReduced = usePrefersReducedMotion();
  const fmReduced = useFmReducedMotion();
  const reduceMotion = prefersReduced || !!fmReduced;

  const [index, setIndex] = useState(() =>
    typeof window === "undefined" ? 0 : parseHash(),
  );
  const [direction, setDirection] = useState(1);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [jumpBuffer, setJumpBuffer] = useState("");
  const hideTimer = useRef<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const slideScrollRef = useRef<HTMLDivElement | null>(null);

  const goTo = useCallback(
    (next: number, dir?: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, next));
      setDirection(dir ?? (clamped >= index ? 1 : -1));
      setIndex(clamped);
      writeHash(clamped);
      setOverviewOpen(false);
      if (slideScrollRef.current) slideScrollRef.current.scrollTop = 0;
    },
    [index],
  );

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  const bumpControls = useCallback(() => {
    setControlsVisible(true);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    // Keep chrome visible while share/overview panels are open
    if (shareOpen || overviewOpen) return;
    // Keep controls longer on touch / fluid layouts
    const delay = fluid || isTouch ? 4500 : 2500;
    hideTimer.current = window.setTimeout(
      () => setControlsVisible(false),
      delay,
    );
  }, [fluid, isTouch, overviewOpen, shareOpen]);

  useEffect(() => {
    writeHash(index);
  }, [index]);

  useEffect(() => {
    document.documentElement.dataset.deckLayout = layout;
    document.body.style.overflow = fluid ? "hidden" : "hidden";
    return () => {
      delete document.documentElement.dataset.deckLayout;
    };
  }, [layout, fluid]);

  useEffect(() => {
    const onHash = () => {
      const fromHash = parseHash();
      setIndex((current) => (fromHash !== current ? fromHash : current));
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    bumpControls();
    return () => {
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
  }, [bumpControls]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      bumpControls();

      if (e.key === "Escape") {
        if (shareOpen) {
          setShareOpen(false);
          return;
        }
        if (overviewOpen) {
          setOverviewOpen(false);
          return;
        }
        if (document.fullscreenElement) {
          void document.exitFullscreen();
        }
        return;
      }

      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        if (!document.fullscreenElement) {
          void document.documentElement.requestFullscreen?.();
        } else {
          void document.exitFullscreen?.();
        }
        return;
      }

      if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setShareOpen(false);
        setOverviewOpen((v) => !v);
        return;
      }

      if (e.key === "q" || e.key === "Q") {
        e.preventDefault();
        setOverviewOpen(false);
        setShareOpen((v) => !v);
        return;
      }

      if (overviewOpen || shareOpen) return;

      if (
        e.key === "ArrowRight" ||
        e.key === "ArrowDown" ||
        e.key === " " ||
        e.key === "PageDown"
      ) {
        e.preventDefault();
        next();
        return;
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        prev();
        return;
      }
      if (e.key === "Home") {
        e.preventDefault();
        goTo(0, -1);
        return;
      }
      if (e.key === "End") {
        e.preventDefault();
        goTo(TOTAL_SLIDES - 1, 1);
        return;
      }

      if (/^[0-9]$/.test(e.key)) {
        setJumpBuffer((buf) => `${buf}${e.key}`.slice(-2));
        return;
      }

      if (e.key === "Enter" && jumpBuffer) {
        const n = Number.parseInt(jumpBuffer, 10);
        setJumpBuffer("");
        if (Number.isFinite(n)) goTo(n - 1);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bumpControls, goTo, jumpBuffer, next, overviewOpen, prev, shareOpen]);

  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.pointerType === "touch") {
      touchStart.current = { x: e.clientX, y: e.clientY };
    }
  };

  const onPointerUp = (e: ReactPointerEvent) => {
    if (!touchStart.current) return;
    const dx = e.clientX - touchStart.current.x;
    const dy = e.clientY - touchStart.current.y;
    touchStart.current = null;
    // Prefer horizontal swipes; ignore if the gesture was mostly vertical scrolling
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    if (dx < 0) next();
    else prev();
  };

  const slide = getSlide(index);
  const SlideComp = resolveSlide(slide.id);

  const variants = reduceMotion
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (dir: number) => ({
          x: dir > 0 ? (fluid ? 40 : 80) : fluid ? -40 : -80,
          opacity: 0,
        }),
        center: { x: 0, opacity: 1 },
        exit: (dir: number) => ({
          x: dir > 0 ? (fluid ? -40 : -80) : fluid ? 40 : 80,
          opacity: 0,
        }),
      };

  const frameW = stageW * scale;
  const frameH = stageH * scale;

  return (
    <LayoutProvider layout={layout}>
      <div
        className={`relative bg-navy-deep ${
          fluid
            ? "flex h-[100dvh] w-screen flex-col"
            : "flex h-[100dvh] w-screen items-center justify-center overflow-hidden"
        }`}
        onMouseMove={bumpControls}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {/* Outer frame owns the real 16:9 layout box; inner stage is design-size + scale */}
        <div
          ref={slideScrollRef}
          className={
            fluid
              ? "relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain bg-white"
              : "relative shrink-0 overflow-hidden shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_24px_80px_rgba(0,0,0,0.45)]"
          }
          style={
            fluid
              ? undefined
              : {
                  width: frameW,
                  height: frameH,
                  aspectRatio: "16 / 9",
                }
          }
        >
          <div
            className={
              fluid
                ? "relative min-h-full w-full"
                : "absolute left-0 top-0 origin-top-left overflow-hidden bg-white"
            }
            style={
              fluid
                ? undefined
                : {
                    width: stageW,
                    height: stageH,
                    transform: `scale(${scale})`,
                  }
            }
          >
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={slide.id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: reduceMotion ? 0.01 : 0.35,
                  ease: "easeOut",
                }}
                className={
                  fluid ? "relative min-h-full w-full" : "absolute inset-0"
                }
              >
                <SlideComp />
              </motion.div>
            </AnimatePresence>

            {/* Edge click zones — desktop stage only */}
            {!fluid && (
              <>
                <button
                  type="button"
                  aria-label="Previous slide"
                  className="absolute inset-y-0 left-0 z-30 w-[8%] cursor-w-resize bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-gold"
                  onClick={prev}
                />
                <button
                  type="button"
                  aria-label="Next slide"
                  className="absolute inset-y-0 right-0 z-30 w-[8%] cursor-e-resize bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-gold"
                  onClick={next}
                />
              </>
            )}

            {/* Progress bar (stage mode — pinned to stage) */}
            {!fluid && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-1.5 bg-navy/10">
                <div
                  className="h-full bg-gold transition-[width] duration-300 ease-out"
                  style={{ width: `${((index + 1) / TOTAL_SLIDES) * 100}%` }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Progress bar (fluid — pinned to viewport) */}
        {fluid && (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-40 h-1 bg-white/10">
            <div
              className="h-full bg-gold transition-[width] duration-300 ease-out"
              style={{ width: `${((index + 1) / TOTAL_SLIDES) * 100}%` }}
            />
          </div>
        )}

        {/* On-screen controls */}
        <div
          className={`pointer-events-none absolute inset-x-0 z-50 flex items-center justify-center gap-3 px-3 transition-opacity duration-300 ${
            fluid
              ? "bottom-[max(1rem,env(safe-area-inset-bottom))]"
              : "bottom-6"
          } ${controlsVisible ? "opacity-100" : "opacity-0"}`}
        >
          <div
            className={`pointer-events-auto flex items-center gap-1 rounded-full border border-white/10 bg-navy-deep/95 text-white shadow-elevated backdrop-blur ${
              fluid ? "px-2 py-2" : "gap-2 px-3 py-2"
            }`}
          >
            <ShevaLogo
              variant="white"
              size={fluid ? 22 : 26}
              className="ml-1 mr-1 opacity-90"
            />
            <ControlButton label="Previous slide" onClick={prev} large={fluid}>
              <FaChevronLeft />
            </ControlButton>
            <span
              className={`text-center font-medium tabular-nums ${
                fluid ? "min-w-[4.5rem] text-xs" : "min-w-[5.5rem] text-sm"
              }`}
            >
              {formatSlideNumber(index + 1)}
            </span>
            <ControlButton label="Next slide" onClick={next} large={fluid}>
              <FaChevronRight />
            </ControlButton>
            <span className="mx-1 h-5 w-px bg-white/20" aria-hidden />
            <ControlButton
              label="Slide overview"
              onClick={() => {
                setShareOpen(false);
                setOverviewOpen(true);
              }}
              large={fluid}
            >
              <FaTh />
            </ControlButton>
            <ControlButton
              label="Show QR code for phone viewing"
              onClick={() => {
                setOverviewOpen(false);
                setShareOpen(true);
                bumpControls();
              }}
              large={fluid}
            >
              <FaQrcode />
            </ControlButton>
            <ControlButton
              label="Toggle fullscreen"
              onClick={() => {
                if (!document.fullscreenElement) {
                  void document.documentElement.requestFullscreen?.();
                } else {
                  void document.exitFullscreen?.();
                }
              }}
              large={fluid}
            >
              <FaExpand />
            </ControlButton>
          </div>
          {jumpBuffer && (
            <div className="pointer-events-none rounded-md bg-gold px-3 py-1 text-sm font-bold text-navy">
              Go to {jumpBuffer}_
            </div>
          )}
        </div>

        {shareOpen && (
          <ShareQrPanel
            url={shareUrlForSlide(index + 1)}
            slideLabel={formatSlideNumber(index + 1)}
            fluid={fluid}
            onClose={() => setShareOpen(false)}
          />
        )}

        {overviewOpen && (
          <div
            className={`absolute inset-0 z-[60] flex flex-col bg-navy/95 ${
              fluid ? "p-4 pt-[max(1rem,env(safe-area-inset-top))]" : "p-10"
            }`}
            role="dialog"
            aria-label="Slide overview"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold uppercase tracking-eyebrow text-gold">
                Overview
              </p>
              <button
                type="button"
                className="rounded-full border border-white/20 px-4 py-2 text-sm text-white"
                onClick={() => setOverviewOpen(false)}
              >
                Close
              </button>
            </div>
            <div
              className={`grid min-h-0 flex-1 gap-3 overflow-auto pb-6 ${
                fluid ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-3 gap-6"
              }`}
            >
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(i)}
                  className={`rounded-card border p-4 text-left transition hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:p-6 ${
                    i === index
                      ? "border-gold bg-white/10"
                      : "border-white/15 bg-white/5"
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
                    {formatSlideNumber(s.number)}
                  </p>
                  <p className="mt-2 text-base font-semibold text-white sm:mt-3 sm:text-lg">
                    {s.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </LayoutProvider>
  );
}

function ControlButton({
  label,
  onClick,
  children,
  large = false,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  large?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
        large ? "h-11 w-11 text-base" : "h-9 w-9"
      }`}
    >
      {children}
    </button>
  );
}
