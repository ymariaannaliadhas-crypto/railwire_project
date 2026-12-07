import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { ChevronRight } from "lucide-react";
import { img } from "./assets";

const getImg = (path: string, fallback: string) => {
  const local = img(path);
  return local && local.length > 0 ? local : fallback;
};

export function BusinessAchieverSlide() {
  const { t } = useTranslation();
  const p = "businessPage.hero.slide3";

  const bg = getImg(
    "2026/06/background3-e1782174394105.png",
    "https://railwire.infocuz.in/wp-content/uploads/2026/06/background3-e1782174394105.png",
  );
  const layerImg = getImg(
    "2026/06/ach-kumar-1-e1782174096422.png",
    "https://railwire.infocuz.in/wp-content/uploads/2026/06/ach-kumar-1-e1782174096422.png",
  );

  return (
    <>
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
                {t(`${p}.tag`, { defaultValue: "🏆 ACHIEVER OF THE MONTH" })}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="font-display text-3xl font-extrabold leading-[1.18] text-white md:text-5xl lg:text-6xl"
            >
              <span className="text-white">
                {t(`${p}.title`, { defaultValue: "Rajesh Kumar" })}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
            >
              {t(`${p}.desc`, {
                defaultValue:
                  "Connected 150+ new customers and delivered exceptional service this month.",
              })}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="mt-8"
            >
              <a
                href="#achiever"
                className="inline-flex items-center gap-2 rounded-md bg-[#005baa] px-8 py-3.5 font-display text-sm font-semibold text-white shadow-lg shadow-[#005baa]/30 transition-all duration-300 hover:bg-[#01b4f8] hover:shadow-xl hover:-translate-y-0.5"
              >
                <span>{t(`${p}.btn`, { defaultValue: "Know More" })}</span>
                <ChevronRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Visual Column */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
              className="absolute -top-10 right-4 z-20 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-white/20 bg-gradient-to-br from-[#01b4f8] to-[#005baa] text-center font-display text-white shadow-2xl md:h-32 md:w-32 lg:-top-16 lg:right-8"
            >
              <div className="leading-tight text-white">
                <span className="font-semibold">{t(`${p}.badge1`, { defaultValue: "Our" })}</span>{" "}
                <br />
                <span className="text-sm font-normal opacity-90">
                  {t(`${p}.badge2`, { defaultValue: "Achiever" })}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="relative h-[360px] w-full max-w-[340px] md:h-[440px]"
            >
              <img
                src={layerImg}
                alt="Achiever of the Month"
                className="h-full w-full object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
