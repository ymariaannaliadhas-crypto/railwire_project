// src/components/railwire/BusinessSpeedSlide.tsx
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { img } from "./assets";

const getImg = (path: string, fallback: string) => {
  const local = img(path);
  return local && local.length > 0 ? local : fallback;
};

type BusinessSpeedSlideProps = {
  s: { kind: "speed"; key: "slide1" | "slide2" };
  idx: number;
};

export function BusinessSpeedSlide({ s }: BusinessSpeedSlideProps) {
  const { t } = useTranslation();
  const p = `businessPage.hero.${s.key}`;

  const bg =
    s.key === "slide1"
      ? getImg(
          "2026/10/broadband-for-business.jpg",
          "https://railwire.infocuz.in/wp-content/uploads/2026/10/broadband-for-business.jpg",
        )
      : getImg(
          "2026/10/broadband-for-shops.jpg",
          "https://railwire.infocuz.in/wp-content/uploads/2026/10/broadband-for-shops.jpg",
        );

  return (
    <>
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#001738]/95 via-[#00255c]/80 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1240px] items-center px-6 py-20 lg:px-12">
        <div className="grid w-full items-center gap-8 lg:grid-cols-12">
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="mb-4 inline-flex items-center gap-3"
            >
              <span className="h-1.5 w-6 rounded-full bg-[#01b4f8]" />
              <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-[#01b4f8] md:text-sm">
                {t(`${p}.tag`)}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="font-display text-3xl font-extrabold leading-[1.18] text-white md:text-5xl lg:text-6xl"
            >
              {t(`${p}.title1`)} <br />
              <span className="text-white">{t(`${p}.title2`)}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
            >
              {t(`${p}.desc`)}
            </motion.p>
          </div>

          {/* Right Badge Column */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
              className="absolute -top-10 right-4 z-20 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-white/20 bg-gradient-to-br from-[#01b4f8] to-[#005baa] text-center font-display text-white shadow-2xl md:h-32 md:w-32 lg:-top-16 lg:right-8"
            >
              <div className="leading-tight text-white">
                <span className="font-semibold">{t(`${p}.badge1`)}</span> <br />
                <span className="text-sm font-normal opacity-90">{t(`${p}.badge2`)}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
