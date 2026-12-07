import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Briefcase,
  Store,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Minus,
  Plus,
  ChevronRight,
  ChevronLeft,
  Check,
  Play,
  X,
  Gauge,
  Wifi,
  BarChart3,
  Banknote,
  ArrowUpRight,
  Users,
} from "lucide-react";
import { img } from "../components/railwire/assets";
import { Eyebrow, Heading, Pill, BtnLink } from "../components/railwire/ui";
import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";

export const Route = createFileRoute("/business")({
  component: BusinessPage,
});

const getImg = (path: string, fallback: string) => {
  const local = img(path);
  return local && local.length > 0 ? local : fallback;
};

function BusinessPage() {
  const { t } = useTranslation();

  // Carousel state matching Home page Hero
  const [currentSlide, setCurrentSlide] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const touch = useRef<number | null>(null);

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Video modal state
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const go = useCallback((delta: number) => {
    setCurrentSlide((prev) => (prev + delta + 3) % 3);
  }, []);

  // Auto-advance carousel matching Home page
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => go(1), 6500);
    return () => clearInterval(timer);
  }, [isPaused, go]);

  const faqs = [
    {
      q: t("businessPage.faqs.0.q", {
        defaultValue: "How can I get a new RailWire connection?",
      }),
      a: t("businessPage.faqs.0.a", {
        defaultValue:
          "You can apply for a new connection through our website or contact your nearest local partner. Our team will assist you with quick installation and activation based on your location.",
      }),
    },
    {
      q: t("businessPage.faqs.1.q", {
        defaultValue: "What documents are required for installation?",
      }),
      a: t("businessPage.faqs.1.a", {
        defaultValue:
          "To get a new connection, you need a valid ID proof (such as Aadhar card), a passport-size photograph, and an active mobile number for registration.",
      }),
    },
    {
      q: t("businessPage.faqs.2.q", {
        defaultValue: "Are there any installation charges?",
      }),
      a: t("businessPage.faqs.2.a", {
        defaultValue:
          "Yes, installation charges may apply depending on your location and plan. Our team will inform you about the exact cost before proceeding.",
      }),
    },
    {
      q: t("businessPage.faqs.3.q", {
        defaultValue: "Is the internet plan unlimited?",
      }),
      a: t("businessPage.faqs.3.a", {
        defaultValue:
          "Yes, RailWire offers unlimited broadband plans. However, speeds may be adjusted as per Fair Usage Policy (FUP) after a certain limit.",
      }),
    },
  ];

  return (
    <main className="min-h-screen overflow-x-hidden bg-background pb-20">
      {/* 1. HERO SLIDER SECTION           */}
      <section
        className="relative mx-2 overflow-hidden rounded-[40px] bg-hero md:mx-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={(e) => (touch.current = e.touches[0]!.clientX)}
        onTouchEnd={(e) => {
          if (touch.current === null) return;
          const dx = e.changedTouches[0]!.clientX - touch.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <div className="relative min-h-[640px] lg:h-[720px]">
          {/* SLIDE 0: BUSINESS BROADBAND */}
          <div
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentSlide === 0
                ? "pointer-events-auto z-10 opacity-100"
                : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <div className="relative h-full w-full overflow-hidden">
              {/* 1. FULL BACKGROUND IMAGE */}
              <img
                src={img("broadband-for-business.jpg")} // <-- Your image from assets/rw
                alt="Business Broadband"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#07132d]/95 via-[#07132d]/85 to-[#07132d]/50" />
              <div className="relative z-10 mx-auto flex h-full max-w-[1400px] items-center px-6 py-14 md:px-12">
                <div className="max-w-3xl">
                  {/* Tagline - Slide Up Animation */}
                  <div
                    className={`mb-6 flex items-center gap-4 font-display text-sm font-medium uppercase tracking-[0.3em] text-white transition-all duration-700 delay-100 md:text-base ${
                      currentSlide === 0 ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                    }`}
                  >
                    <span className="inline-block h-3 w-6 rounded-full border-2 border-[#01b4f8] bg-[#01b4f8]" />
                    {t("businessPage.hero.slide0Tag", "BUSINESS BROADBAND")}
                  </div>

                  {/* Title - Slide Up Animation */}
                  <h1
                    className={`font-display text-4xl font-bold leading-[1.25] text-white transition-all duration-700 delay-200 md:text-5xl lg:text-6xl ${
                      currentSlide === 0 ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                    }`}
                  >
                    <span className="block">
                      {t("businessPage.hero.slide0Title1", "Business Broadband")}
                    </span>
                    <span className="block">
                      {t("businessPage.hero.slide0Title2", "Built for Your Business")}
                    </span>
                  </h1>

                  {/* Description - Slide Up Animation */}
                  <p
                    className={`mt-8 max-w-2xl text-lg leading-relaxed text-white/90 transition-all duration-700 delay-300 md:text-xl ${
                      currentSlide === 0 ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                    }`}
                  >
                    {t(
                      "businessPage.hero.slide0Desc",
                      "Reliable, scalable and cost-effective connectivity solutions for Corporate, SME and MSME customers.",
                    )}
                  </p>
                </div>
              </div>

              {/* 4. FLOATING BLUE BADGE - Fade In Animation */}
              <div
                className={`absolute right-[15%] top-[20%] hidden h-32 w-44 items-center justify-center rounded-[50%_50%_50%_20%] bg-[#01b4f8] text-center font-display text-white shadow-xl transition-all duration-700 delay-500 md:flex ${
                  currentSlide === 0 ? "scale-100 opacity-100" : "scale-90 opacity-0"
                }`}
              >
                <div>
                  <div className="text-xl font-semibold">
                    {t("businessPage.hero.slide0Badge1", "Connectivity")}
                  </div>
                  <div className="text-sm font-medium">
                    {t("businessPage.hero.slide0Badge2", "Solutions")}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SLIDE 1: SMART SHOP CONNECTIVITY */}
          <div
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentSlide === 1
                ? "pointer-events-auto z-10 opacity-100"
                : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <div className="relative h-full w-full overflow-hidden">
              {/* 1. FULL BACKGROUND IMAGE */}
              <img
                src={img("broadband-for-business.jpg")} // <-- Your requested filename
                alt="Smart Shop Connectivity"
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* 2. DARK NAVY OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#07132d]/95 via-[#07132d]/85 to-[#07132d]/50" />

              {/* 3. CONTENT WRAPPER */}
              <div className="relative z-10 mx-auto flex h-full max-w-[1400px] items-center px-6 py-14 md:px-12">
                <div className="max-w-3xl">
                  {/* Tagline - Slide Up Animation */}
                  <div
                    className={`mb-6 flex items-center gap-4 font-display text-sm font-medium uppercase tracking-[0.3em] text-white transition-all duration-700 delay-100 md:text-base ${
                      currentSlide === 1 ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                    }`}
                  >
                    <span className="inline-block h-3 w-6 rounded-full border-2 border-[#01b4f8] bg-[#01b4f8]" />
                    {t("businessPage.hero.tag", "SMART SHOP CONNECTIVITY")}
                  </div>

                  {/* Title - Slide Up Animation */}
                  <h1
                    className={`font-display text-4xl font-bold leading-[1.25] text-white transition-all duration-700 delay-200 md:text-5xl lg:text-6xl ${
                      currentSlide === 1 ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                    }`}
                  >
                    <span className="block">
                      {t("businessPage.hero.title1", "Uninterrupted Connectivity")}
                    </span>
                    <span className="block">
                      {t("businessPage.hero.title2", "Built to Drive Your Store Sales")}
                    </span>
                  </h1>

                  {/* Description - Slide Up Animation */}
                  <p
                    className={`mt-8 max-w-2xl text-lg leading-relaxed text-white/90 transition-all duration-700 delay-300 md:text-xl ${
                      currentSlide === 1 ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                    }`}
                  >
                    {t(
                      "businessPage.hero.desc",
                      "Power your daily shop operations with zero downtime from instant digital payments and live CCTV monitoring to cloud POS and seamless customer Wi-Fi.",
                    )}
                  </p>
                </div>
              </div>

              {/* 4. FLOATING BLUE BADGE - Fade In Animation */}
              <div
                className={`absolute right-[25%] top-[15%] hidden h-32 w-44 items-center justify-center rounded-[50%_50%_50%_20%] bg-[#01b4f8] text-center font-display text-white shadow-xl transition-all duration-700 delay-500 md:flex ${
                  currentSlide === 1 ? "scale-100 opacity-100" : "scale-90 opacity-0"
                }`}
              >
                <div>
                  <div className="text-xl font-semibold">
                    {t("businessPage.hero.slide1Badge1", "Reliable")}
                  </div>
                  <div className="text-sm font-medium">
                    {t("businessPage.hero.slide1Badge2", "Broadband")}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SLIDE 2: ACHIEVER OF THE MONTH */}
          <div
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentSlide === 2
                ? "pointer-events-auto z-10 opacity-100"
                : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <div className="relative h-full w-full overflow-hidden">
              {/* Background Image for Achiever */}
              <img
                src={img("2026/06/background3-e1782174394105.png")} // <-- Keep your Achiever background
                alt="Background"
                className="absolute inset-0 h-full w-full object-cover opacity-100"
              />

              {/* Overlay to ensure text readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#07132d]/95 via-[#07132d]/85 to-[#07132d]/50" />

              {/* Content Wrapper */}
              <div className="relative z-10 mx-auto flex h-full max-w-[1400px] items-center px-6 py-14 md:px-12">
                <div className="max-w-2xl relative z-20">
                  {/* Tagline */}
                  <h5
                    className={`mb-4 font-display text-lg font-semibold tracking-widest text-[#01b4f8] transition-all duration-700 delay-100 ${
                      currentSlide === 2 ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                    }`}
                  >
                    {t("businessPage.hero.achieverTag", "🏆 ACHIEVER OF THE MONTH")}
                  </h5>

                  {/* Title */}
                  <h2
                    className={`font-display text-4xl font-bold text-white transition-all duration-700 delay-200 md:text-5xl lg:text-6xl ${
                      currentSlide === 2 ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                    }`}
                  >
                    {t("businessPage.hero.achieverName", "Rajesh Kumar")}
                  </h2>

                  {/* Description */}
                  <p
                    className={`mt-6 max-w-lg text-lg text-white/90 transition-all duration-700 delay-300 ${
                      currentSlide === 2 ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                    }`}
                  >
                    {t(
                      "businessPage.hero.achieverDesc",
                      "Connected 150+ new customers and delivered exceptional service this month.",
                    )}
                  </p>

                  {/* Button */}
                  <div
                    className={`mt-8 transition-all duration-700 delay-400 ${
                      currentSlide === 2 ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                    }`}
                  >
                    <a
                      href="#achiever"
                      className="inline-block rounded-md bg-white px-8 py-3.5 font-display font-semibold text-[#005baa] transition hover:bg-gray-100 shadow-lg"
                    >
                      {t("businessPage.hero.achieverBtn", "Know More")}
                    </a>
                  </div>
                </div>

                {/* Right Side: Rajesh Image & Badge */}
                <div
                  className={`absolute right-[10%] bottom-0 hidden h-[90%] lg:flex items-end justify-center transition-all duration-700 delay-300 ${
                    currentSlide === 2 ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
                  }`}
                >
                  {/* The blue blob badge */}
                  <div className="absolute right-0 top-10 z-20 flex h-32 w-44 translate-x-1/2 items-center justify-center rounded-[50%_50%_50%_20%] bg-[#01b4f8] text-center font-display text-white shadow-xl">
                    <div>
                      <div className="text-xl font-semibold">
                        {t("businessPage.hero.achieverBadge1", "Our")}
                      </div>
                      <div className="text-sm font-medium">
                        {t("businessPage.hero.achieverBadge2", "Achiever")}
                      </div>
                    </div>
                  </div>

                  {/* Rajesh Image */}
                  <img
                    src={img("2026_06_ach-kumar-1-e1782174096422.png")} // <-- Your exact filename
                    alt="Rajesh Kumar"
                    className="relative z-10 h-full w-auto object-contain object-bottom"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Navigation Arrows matching Home page */}
          <button
            aria-label="Previous slide"
            onClick={() => go(-1)}
            className="absolute left-4 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-primary-foreground/30 text-primary-foreground transition hover:bg-primary"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            aria-label="Next slide"
            onClick={() => go(1)}
            className="absolute right-4 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-primary-foreground/30 text-primary-foreground transition hover:bg-primary"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Carousel Dots matching Home page */}
          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-3">
            {[0, 1, 2].map((n) => (
              <button
                key={n}
                aria-label={`Go to slide ${n + 1}`}
                onClick={() => setCurrentSlide(n)}
                className={`h-3 rounded-full transition-all ${
                  n === currentSlide ? "w-8 bg-primary" : "w-3 bg-primary-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. CONNECTIVITY SOLUTIONS FOR EVERY BUSINESS              */}
      {/* ========================================================= */}
      <section className="mx-auto max-w-[1200px] px-4 py-20">
        <div className="text-center">
          {/* Custom Heading matching the screenshot */}
          <h2 className="font-display text-2xl font-bold text-[#47a8d8] md:text-3xl">
            {t("businessPage.solutions.heading", "Connectivity Solutions for Every Business")}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base font-medium leading-relaxed text-[#334155]">
            {t(
              "businessPage.solutions.subheading",
              "Choose the right solution for your business needs. We serve Corporate, SME and MSME customers with tailored broadband and enterprise connectivity solutions.",
            )}
          </p>
        </div>

        {/* The continuous beige/grey background container with overlapping icons */}
        <div className="relative mt-24 rounded-3xl bg-[#f5f4ef] px-4 pb-12 pt-16 sm:px-8 md:px-12">
          <div className="grid gap-8 md:grid-cols-3 md:gap-0">
            {[
              {
                icon: Building2,
                title: t("businessPage.solutions.corporate.title", "Corporate"),
                desc: t(
                  "businessPage.solutions.corporate.desc",
                  "Enterprise-grade connectivity and networking solutions for organizations with demanding connectivity requirements.",
                ),
              },
              {
                icon: Briefcase,
                title: t("businessPage.solutions.sme.title", "SME"),
                desc: t(
                  "businessPage.solutions.sme.desc",
                  "Reliable and economical broadband solutions designed to support growing businesses.",
                ),
              },
              {
                icon: Store,
                title: t("businessPage.solutions.msme.title", "MSME"),
                desc: t(
                  "businessPage.solutions.msme.desc",
                  "Flexible and scalable connectivity solutions designed around the needs of small and medium businesses.",
                ),
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col px-2 text-left sm:px-6 lg:px-8 ${
                  // Add divider lines between columns (except the last one) on desktop
                  idx !== 2 ? "md:border-r md:border-gray-300/60" : ""
                }`}
              >
                {/* Overlapping Icon */}
                <div className="absolute -top-24 left-1/2 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-md md:left-8 md:translate-x-0 lg:left-8">
                  <item.icon className="h-10 w-10 text-[#008cd3]" />
                </div>

                {/* Text Content */}
                <div className="mt-6 md:mt-2">
                  <h3 className="font-display text-2xl font-bold text-[#0f172a]">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. WHY CHOOSE RAILWIRE FOR BUSINESS? (EXACT MATCH)        */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden py-20">
        <img
          src={img("2025/04/feature-bg.png")}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="relative mx-auto max-w-[1200px] px-4">
          <div className="text-center">
            <Eyebrow center both>
              {t("businessPage.whyChoose.eyebrow", "Why Choose RailWire?")}
            </Eyebrow>
            <Heading
              pre={t("businessPage.whyChoose.headingPre", "Comprehensive")}
              hl={t("businessPage.whyChoose.headingHl", "Business Coverage")}
              className="mt-4"
            />
          </div>

          <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_360px_1fr]">
            {/* Left 3 features */}
            <div className="space-y-4">
              {[
                {
                  icon: Briefcase,
                  title: t("businessPage.whyChoose.f1Title", "Competitive Business Tariffs"),
                  desc: t(
                    "businessPage.whyChoose.f1Desc",
                    "Flexible and cost-effective commercial tariffs designed for all enterprise budgets.",
                  ),
                },
                {
                  icon: ShieldCheck,
                  title: t("businessPage.whyChoose.f2Title", "Reliable Connectivity"),
                  desc: t(
                    "businessPage.whyChoose.f2Desc",
                    "Unmatched network reliability backed by RailTel's nationwide fiber backbone.",
                  ),
                },
                {
                  icon: Banknote,
                  title: t("businessPage.whyChoose.f3Title", "Economical & Scalable Solutions"),
                  desc: t(
                    "businessPage.whyChoose.f3Desc",
                    "Cost-effective plans with straightforward bandwidth scalability options.",
                  ),
                },
              ].map((f, i) => (
                <div key={i} className="group flex gap-5 border-b border-border py-6">
                  <span className="grid h-[64px] w-[64px] shrink-0 place-items-center rounded-full bg-secondary text-primary transition duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <f.icon className="h-7 w-7" />
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-semibold text-ink group-hover:text-primary transition-colors">
                      {f.title}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Graphic */}
            <div className="relative mx-auto flex items-center justify-center">
              <img
                src={img("2025/04/feature-1-shape-1.png")}
                alt=""
                className="absolute bottom-0 left-1/2 w-full -translate-x-1/2 opacity-80"
              />
              <img
                src={
                  img("business-e1791873022443.png") || img("2026/10/business-e1791873022443.png")
                }
                alt="Business connectivity"
                className="relative z-10 w-[320px] transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Right 3 features */}
            <div className="space-y-4">
              {[
                {
                  icon: Store,
                  title: t("businessPage.whyChoose.f4Title", "Solutions for Corporate, SME & MSME"),
                  desc: t(
                    "businessPage.whyChoose.f4Desc",
                    "Tailored internet bundles crafted specifically for shops, small offices, and corporations.",
                  ),
                },
                {
                  icon: TrendingUp,
                  title: t("businessPage.whyChoose.f5Title", "Scalable Solutions"),
                  desc: t(
                    "businessPage.whyChoose.f5Desc",
                    "Upgrade bandwidth seamlessly whenever your operations and team grow.",
                  ),
                },
                {
                  icon: ArrowUpRight,
                  title: t("businessPage.whyChoose.f6Title", "Grow Seamlessly with Your Business"),
                  desc: t(
                    "businessPage.whyChoose.f6Desc",
                    "High uptime network ensuring zero disruption to your daily transactions.",
                  ),
                },
              ].map((f, i) => (
                <div
                  key={i}
                  className="group flex flex-row-reverse text-right gap-5 border-b border-border py-6"
                >
                  <span className="grid h-[64px] w-[64px] shrink-0 place-items-center rounded-full bg-secondary text-primary transition duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <f.icon className="h-7 w-7" />
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-semibold text-ink group-hover:text-primary transition-colors">
                      {f.title}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. KEY BUSINESS BROADBAND BENEFITS                        */}
      {/* ========================================================= */}
      {/* Added 'relative' to the section and removed the solid bg-[#F4F8FC] */}
      <section className="relative py-20">
        {/* BACKGROUND IMAGE */}
        <img
          src={img("broadband-benefits-bg.png")} // <-- Update with your exact file name/path
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* CONTENT WRAPPER - Added 'relative z-10' so it sits above the image */}
        <div className="relative z-10 mx-auto max-w-[1100px] px-4">
          <div className="text-center">
            <Eyebrow center both>
              {t("businessPage.benefits.eyebrow", "Broadband Features")}
            </Eyebrow>
            <Heading
              pre={t("businessPage.benefits.headingPre", "Key Business Broadband")}
              hl={t("businessPage.benefits.headingHl", "Benefits")}
              className="mt-4"
            />
          </div>

          <div className="mt-12 flex flex-col gap-6">
            {/* Benefit 1 */}
            <div className="group flex flex-col gap-6 rounded-3xl bg-card p-8 shadow-soft border border-border md:flex-row md:items-start transition duration-300 hover:shadow-xl">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-md transition-transform group-hover:scale-105">
                <Gauge className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold text-ink group-hover:text-primary transition-colors">
                  {t("businessPage.benefits.b1.title", "Competitive Business Broadband Tariffs")}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(
                    "businessPage.benefits.b1.desc",
                    "Flexible and cost-effective broadband plans tailored to SME and MSME connectivity needs, with options to support business growth and changing bandwidth requirements.",
                  )}
                </p>
              </div>
            </div>

            {/* Benefit 2: Static IP Facility */}
            <div className="group flex flex-col gap-6 rounded-3xl bg-card p-8 shadow-soft border border-border md:flex-row md:items-start transition duration-300 hover:shadow-xl">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-md transition-transform group-hover:scale-105">
                <Wifi className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold text-ink group-hover:text-primary transition-colors">
                  {t("businessPage.benefits.b2.title", "Static IP Facility")}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(
                    "businessPage.benefits.b2.desc",
                    "Support remote access, CCTV surveillance, VPN connectivity, hosting and other business applications with a dedicated static IP facility.",
                  )}
                </p>

                <div className="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-2xl bg-secondary p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div className="text-sm">
                      <span className="font-bold text-ink">
                        {t("businessPage.benefits.b2.sme", "SME Customers")}
                      </span>
                      <p className="text-xs text-muted-foreground">
                        {t("businessPage.benefits.b2.smeFree", "Static IP provided free of cost.")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl bg-secondary p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div className="text-sm">
                      <span className="font-bold text-ink">
                        {t("businessPage.benefits.b2.msme", "MSME Customers")}
                      </span>
                      <p className="text-xs text-muted-foreground">
                        {t(
                          "businessPage.benefits.b2.msmePaid",
                          "Static IP facility available on a paid basis.",
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="group flex flex-col gap-6 rounded-3xl bg-card p-8 shadow-soft border border-border md:flex-row md:items-start transition duration-300 hover:shadow-xl">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-md transition-transform group-hover:scale-105">
                <BarChart3 className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold text-ink group-hover:text-primary transition-colors">
                  {t("businessPage.benefits.b3.title", "Scalable Connectivity")}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(
                    "businessPage.benefits.b3.desc",
                    "Choose connectivity solutions to suit your current business needs and expand as your operations, users and network requirements grow.",
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. CTA SECTION (STYLING MATCHING LIVE SITE)               */}
      {/* ========================================================= */}
      <section className="relative mx-2 my-16 overflow-hidden rounded-[40px] p-10 text-white md:mx-4 md:p-16">
        {/* BACKGROUND IMAGE - Removed mix-blend and heavy opacity */}
        <img
          src={img("business.jpg")}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Optional: A subtle dark overlay just to ensure the white text is readable 
            without washing out the image's natural colors */}
        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          <div className="grid items-center gap-12">
            {/* Added max-w-lg to force the title and paragraph to wrap exactly like the live site */}
            <div className="max-w-lg">
              <Eyebrow light>{t("businessPage.cta.eyebrow", "Enterprise Connectivity")}</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight text-white md:text-5xl">
                {t("businessPage.cta.title", "Tell us what your business needs")}
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-white/90 md:text-lg">
                {t(
                  "businessPage.cta.desc",
                  "Go beyond broadband with RailTel’s comprehensive portfolio of enterprise connectivity and managed network solutions.",
                )}
              </p>
              <div className="mt-8">
                <BtnLink
                  href="https://crm.railwire.co.in/Portalcntl/rlwr_apply_online_partner"
                  variant="primary"
                >
                  {t("businessPage.cta.btn", "Get A Business Connection")}
                </BtnLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. FAQ SECTION & OTT ACTIVATION                          */}
      {/* ========================================================= */}
      <section className="mx-auto max-w-[1200px] px-4 py-16">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Left Column: FAQ Accordion */}
          <div className="space-y-4 lg:col-span-6">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="overflow-hidden rounded-full bg-[#f8f9fa] px-6 py-2 transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex w-full items-center gap-6 py-4 text-left font-display text-lg font-bold text-[#1f2937]"
                  >
                    {/* Black Circle Icon */}
                    <span
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#1f2937] text-white transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <Plus className="h-5 w-5" />
                    </span>
                    <span>{faq.q}</span>
                  </button>
                  {isOpen && (
                    <div className="pl-[4.5rem] pr-4 pb-4 text-sm leading-relaxed text-gray-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: OTT Video Card */}
          <div className="flex flex-col lg:col-span-6">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 font-display text-sm font-bold uppercase tracking-widest text-[#01b4f8]">
                <span className="inline-block h-3 w-6 rounded-full border-2 border-[#01b4f8] bg-[#01b4f8]" />
                {t(
                  "businessPage.faqSection.tagline",
                  "FIND QUICK ANSWERS TO COMMON QUESTIONS ABOUT OUR SERVICES AND PARTNERSHIPS.",
                )}
              </div>
              <h2 className="mt-4 font-display text-6xl font-extrabold text-[#1f2937]">
                {t("businessPage.faqSection.title", "FAQ")}
              </h2>
            </div>

            {/* OTT Header Info */}
            <div className="mb-4 flex items-center gap-4">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#f0f7fc] text-[#01b4f8]">
                <Wifi className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-[#1f2937]">
                  {t("businessPage.ott.title", "OTT Activation")}
                </h3>
                <p className="text-gray-500">
                  {t("businessPage.ott.desc", "Watch this video to know how to activate your OTT")}
                </p>
              </div>
            </div>

            {/* Video Card with local image */}
            <div className="group relative mt-4 h-[250px] w-full overflow-hidden rounded-[2rem] bg-[#2c1a6b] shadow-soft">
              <img
                src={img("ott_banner.png")}
                alt="OTT Activation Tutorial"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Play Button */}
              <button
                onClick={() => setIsVideoOpen(true)}
                aria-label="Play video"
                className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-[#01b4f8] text-white shadow-2xl transition-transform hover:scale-110"
              >
                <Play className="ml-1 h-8 w-8 fill-current" />
              </button>
            </div>
          </div>
        </div>

        {/* View All Button - Placed outside grid to perfectly center across full width */}
        <div className="mt-12 flex justify-center">
          <a
            href="/faq"
            className="inline-flex items-center gap-2 rounded-md bg-[#3b1c4a] px-12 py-3.5 font-display text-base font-semibold text-white transition-all hover:bg-[#2a1336]"
          >
            {t("businessPage.ott.viewAll", "View All")} <ChevronRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 7. VIDEO POPUP MODAL                                      */}
      {/* ========================================================= */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-3xl bg-black shadow-2xl">
            <button
              onClick={() => setIsVideoOpen(false)}
              aria-label="Close Video"
              className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:bg-white hover:text-black"
            >
              <X className="h-5 w-5" />
            </button>
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/3eXkVE-ehxI?autoplay=1"
              title="How to activate your OTT"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </main>
  );
}
