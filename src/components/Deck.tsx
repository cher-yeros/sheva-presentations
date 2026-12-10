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
import { FaChevronLeft, FaChevronRight, FaExpand, FaTh } from "react-icons/fa";
import {
  formatSlideNumber,
  getSlide,
  slides,
  TOTAL_SLIDES,
} from "../data/proposal";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useStageScale } from "../hooks/useStageScale";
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
  const { scale, stageW, stageH } = useStageScale();
  const prefersReduced = usePrefersReducedMotion();
  const fmReduced = useFmReducedMotion();
  const reduceMotion = prefersReduced || !!fmReduced;

  const [index, setIndex] = useState(() =>
    typeof window === "undefined" ? 0 : parseHash(),
  );
  const [direction, setDirection] = useState(1);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [jumpBuffer, setJumpBuffer] = useState("");
  const hideTimer = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (next: number, dir?: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, next));
      setDirection(dir ?? (clamped >= index ? 1 : -1));
      setIndex(clamped);
      writeHash(clamped);
      setOverviewOpen(false);
    },
    [index],
  );

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  const bumpControls = useCallback(() => {
    setControlsVisible(true);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(
      () => setControlsVisible(false),
      2500,
    );
  }, []);

  useEffect(() => {
    writeHash(index);
  }, [index]);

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
          void document.documentElement.requestFullscreen();
        } else {
          void document.exitFullscreen();
        }
        return;
      }

      if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setOverviewOpen((v) => !v);
        return;
      }

      if (overviewOpen) return;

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
  }, [bumpControls, goTo, jumpBuffer, next, overviewOpen, prev]);

  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.pointerType === "touch") touchStartX.current = e.clientX;
  };

  const onPointerUp = (e: ReactPointerEvent) => {
    if (touchStartX.current == null) return;
    const dx = e.clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 60) return;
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
        enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
      };

  return (
    <div
      className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[#0b1624]"
      onMouseMove={bumpControls}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <div
        className="relative overflow-hidden bg-white shadow-2xl"
        style={{
          width: stageW,
          height: stageH,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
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
            className="absolute inset-0"
          >
            <SlideComp />
          </motion.div>
        </AnimatePresence>

        {/* Edge click zones */}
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

        {/* Progress bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-1.5 bg-navy/10">
          <div
            className="h-full bg-gold transition-[width] duration-300 ease-out"
            style={{ width: `${((index + 1) / TOTAL_SLIDES) * 100}%` }}
          />
        </div>
      </div>

      {/* On-screen controls */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-6 z-50 flex items-center justify-center gap-4 transition-opacity duration-300 ${
          controlsVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/10 bg-navy/90 px-3 py-2 text-white shadow-lg backdrop-blur">
          <ControlButton label="Previous slide" onClick={prev}>
            <FaChevronLeft />
          </ControlButton>
          <span className="min-w-[5.5rem] text-center text-sm font-medium tabular-nums">
            {formatSlideNumber(index + 1)}
          </span>
          <ControlButton label="Next slide" onClick={next}>
            <FaChevronRight />
          </ControlButton>
          <span className="mx-1 h-5 w-px bg-white/20" aria-hidden />
          <ControlButton
            label="Slide overview"
            onClick={() => setOverviewOpen(true)}
          >
            <FaTh />
          </ControlButton>
          <ControlButton
            label="Toggle fullscreen"
            onClick={() => {
              if (!document.fullscreenElement) {
                void document.documentElement.requestFullscreen();
              } else {
                void document.exitFullscreen();
              }
            }}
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

      {/* Minimal overview stub (full grid in step 3) */}
      {overviewOpen && (
        <div
          className="absolute inset-0 z-[60] flex items-center justify-center bg-navy/95 p-10"
          role="dialog"
          aria-label="Slide overview"
        >
          <div className="grid max-h-full w-full max-w-5xl grid-cols-3 gap-6 overflow-auto">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(i)}
                className={`rounded-card border p-6 text-left transition hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  i === index
                    ? "border-gold bg-white/10"
                    : "border-white/15 bg-white/5"
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
                  {formatSlideNumber(s.number)}
                </p>
                <p className="mt-3 text-lg font-semibold text-white">
                  {s.title}
                </p>
              </button>
            ))}
          </div>
          <p className="absolute bottom-6 text-sm text-white/50">
            Press Esc or G to close · full thumbnail grid in step 3
          </p>
        </div>
      )}
    </div>
  );
}

function ControlButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      {children}
    </button>
  );
}
