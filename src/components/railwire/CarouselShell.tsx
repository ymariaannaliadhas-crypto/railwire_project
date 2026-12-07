import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type Props = {
  index: number;
  dir: number;
  count: number;
  go: (d: number) => void;
  goTo: (n: number) => void;
  handlers: React.HTMLAttributes<HTMLElement>;
  children: ReactNode;
  className?: string;
  minHeight?: string;
  arrowClass?: string;
  dotActiveClass?: string;
  dotIdleClass?: string;
};

export function CarouselShell({
  index,
  dir,
  count,
  go,
  goTo,
  handlers,
  children,
  className = "",
  minHeight = "min-h-[640px] lg:h-[720px]",
  arrowClass = "border-primary-foreground/30 text-primary-foreground hover:bg-primary",
  dotActiveClass = "w-8 bg-primary",
  dotIdleClass = "w-3 bg-primary-foreground/50",
}: Props) {
  return (
    <section className={`relative overflow-hidden ${className}`} {...handlers}>
      <div className={`relative ${minHeight}`}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            className="absolute inset-0"
            initial={{ opacity: 0, x: dir * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -80 }}
            transition={{ duration: 0.8, ease }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        aria-label="Previous slide"
        onClick={() => go(-1)}
        className={`absolute left-4 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border transition ${arrowClass}`}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        aria-label="Next slide"
        onClick={() => go(1)}
        className={`absolute right-4 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border transition ${arrowClass}`}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {Array.from({ length: count }).map((_, n) => (
          <button
            key={n}
            aria-label={`Go to slide ${n + 1}`}
            onClick={() => goTo(n)}
            className={`h-3 rounded-full transition-all ${n === index ? dotActiveClass : dotIdleClass}`}
          />
        ))}
      </div>
    </section>
  );
}
