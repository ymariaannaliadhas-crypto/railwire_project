// src/components/railwire/BusinessHero.tsx
import { useCarousel } from "./useCarousel";
import { CarouselShell } from "./CarouselShell";
import { BusinessSpeedSlide } from "./BusinessSpeedSlide";
import { BusinessAchieverSlide } from "./BusinessAchieverSlide";

const BUSINESS_SLIDES = [
  { kind: "speed", key: "slide1", bg: "2026/10/broadband-for-business.jpg" },
  { kind: "speed", key: "slide2", bg: "2026/10/broadband-for-shops.jpg" },
  { kind: "achiever" },
] as const;

export function BusinessHero() {
  const c = useCarousel(BUSINESS_SLIDES.length, 7000);
  const s = BUSINESS_SLIDES[c.index]!;

  return (
    <CarouselShell
      index={c.index}
      dir={c.dir}
      count={BUSINESS_SLIDES.length}
      go={c.go}
      goTo={c.goTo}
      handlers={c.handlers}
      className="bg-[#07132d]"
      minHeight="min-h-[580px] md:min-h-[640px] lg:min-h-[680px]"
      arrowClass="border-white/20 bg-black/30 text-white backdrop-blur-sm hover:border-[#01b4f8] hover:bg-[#005baa]"
      dotActiveClass="w-8 bg-[#01b4f8] shadow-md shadow-[#01b4f8]/50"
      dotIdleClass="w-2.5 bg-white/40 hover:bg-white/70"
    >
      {s.kind === "achiever" ? (
        <BusinessAchieverSlide />
      ) : (
        <BusinessSpeedSlide s={s} idx={c.index} />
      )}
    </CarouselShell>
  );
}
