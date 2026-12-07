import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { STATES } from "../components/railwire/data";

export const Route = createFileRoute("/pm-wani-plans")({
  component: PmWaniPage,
});

const SUBSCRIBER_STATE_LINKS: Record<string, string> = {
  "Andhra Pradesh": "https://ap.railwire.co.in/",
  Assam: "https://as.railwire.co.in/",
  Bihar: "https://bh.railwire.co.in/",
  Chhattisgarh: "https://ch.railwire.co.in/",
  Delhi: "https://dl.railwire.co.in/",
  Gujarat: "https://gj.railwire.co.in/",
  Haryana: "https://hr.railwire.co.in/",
  "Himachal Pradesh": "https://hp.railwire.co.in/",
  "Jammu & Kashmir": "https://jk.railwire.co.in/",
  Jharkhand: "https://jh.railwire.co.in/",
  Karnataka: "https://ka.railwire.co.in/",
  Kerala: "https://kl.railwire.co.in/",
  "Madhya Pradesh": "https://mp.railwire.co.in/",
  "Maharashtra & Goa": "https://mh.railwire.co.in/",
  "Mizoram, Meghalaya & Tripura": "https://ne1.railwire.co.in/",
  "Manipur, Nagaland & Arunachal Pradesh": "https://ne2.railwire.co.in/",
  Odisha: "https://od.railwire.co.in/",
  Punjab: "https://pb.railwire.co.in/",
  Rajasthan: "https://rj.railwire.co.in/",
  "Tamil Nadu": "https://tn.railwire.co.in/",
  Telangana: "https://ts.railwire.co.in/",
  "UP East": "https://upeast.railwire.co.in/",
  "UP West": "https://up.railwire.co.in/",
  "West Bengal": "https://wb.railwire.co.in/",
};

const PM_WANI_PLANS = [
  { id: "299", src: "/pm-wani/plan-299.jpg", alt: "PM-WANI 10 Mbps 500 GB ₹299" },
  { id: "499", src: "/pm-wani/plan-499.jpg", alt: "PM-WANI 25 Mbps 1.5 TB ₹499" },
  { id: "999", src: "/pm-wani/plan-999.jpg", alt: "PM-WANI Basic Plan 50 Mbps 2 TB ₹999" },
  { id: "1299", src: "/pm-wani/plan-1299.jpg", alt: "PM-WANI Premium Plan 100 Mbps 2.5 TB ₹1299" },
  { id: "1499", src: "/pm-wani/plan-1499.jpg", alt: "PM-WANI 150 Mbps 3 TB ₹1499" },
  { id: "1799", src: "/pm-wani/plan-1799.jpg", alt: "PM-WANI 175 Mbps 3 TB ₹1799" },
  { id: "1999", src: "/pm-wani/plan-1999.jpg", alt: "PM-WANI 200 Mbps 5 TB ₹1999" },
];

function PmWaniPage() {
  const { t } = useTranslation();
  const [showSubscriber, setShowSubscriber] = useState(false);
  const [subscriberState, setSubscriberState] = useState("");

  const openSubscriberModal = () => {
    setShowSubscriber(true);
    setSubscriberState("");
  };

  return (
    <main className="bg-white pb-16 md:pb-24">
      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-[#006bdc]">
        <div className="mx-auto w-full max-w-[1920px]">
          <img
            src="/pm-wani/pm-wani-hero.png"
            alt="PM-WANI Scheme"
            className="block h-auto w-full object-contain"
          />
        </div>
      </section>

      {/* PM-WANI Special Plans Section */}
      <section className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 md:mt-14">
        <h1 className="mb-10 text-center text-3xl font-bold text-slate-900 md:text-4xl">
          {t("pmWaniPage.title", { defaultValue: "PM-WANI Special Plans" })}
        </h1>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {PM_WANI_PLANS.slice(0, 6).map((plan) => (
            <div
              key={plan.id}
              onClick={openSubscriberModal}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  openSubscriberModal();
                }
              }}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={plan.src}
                alt={plan.alt}
                className="h-auto w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                loading="lazy"
              />
            </div>
          ))}

          {/* 7th Plan Card centered in the 2-column layout */}
          <div className="flex justify-center md:col-span-2">
            <div
              onClick={openSubscriberModal}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  openSubscriberModal();
                }
              }}
              className="group w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-xl md:w-[calc(50%-1rem)]"
            >
              <img
                src={PM_WANI_PLANS[6].src}
                alt={PM_WANI_PLANS[6].alt}
                className="h-auto w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Bottom Call to Action */}
        <p className="mt-12 text-center text-base font-semibold text-slate-800 md:text-lg">
          {t("pmWaniPage.callToAvail", {
            defaultValue: "To avail for this plan call to toll free numbers",
          })}{" "}
          (
          <a href="tel:18001039139" className="text-[#0ea5e9] transition-colors hover:underline">
            1800 1039 139
          </a>
          ) {t("pmWaniPage.or", { defaultValue: "or" })}{" "}
          <a
            href="https://crm.railwire.co.in/Portalcntl/rlwr_apply_online_customer"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0ea5e9] transition-colors hover:underline"
          >
            {t("pmWaniPage.clickHere", { defaultValue: "click here" })}
          </a>
        </p>
      </section>

      {/* ================= SUBSCRIBER STATE MODAL ================= */}
      {showSubscriber && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 px-4">
          <div className="relative w-full max-w-2xl rounded-lg bg-white px-8 py-6 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setShowSubscriber(false);
                setSubscriberState("");
              }}
              className="absolute right-4 top-4 rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-black"
              aria-label="Close subscriber modal"
            >
              <X className="h-6 w-6" />
            </button>

            <h3 className="mb-4 text-lg font-medium text-gray-800">
              {t("selectState", { defaultValue: "Select Your State" })}
            </h3>

            <select
              value={subscriberState}
              onChange={(e) => setSubscriberState(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-gray-700 outline-none focus:border-[#1db8fa] focus:ring-1 focus:ring-[#1db8fa]"
            >
              <option value="">{t("chooseState", { defaultValue: "Choose Your State" })}</option>
              {STATES.filter((state) => state !== "Lakshadweep").map((state) => (
                <option key={state} value={state}>
                  {t(`states.${state}`, { defaultValue: state })}
                </option>
              ))}
            </select>

            <button
              type="button"
              disabled={!subscriberState}
              onClick={() => {
                const redirectUrl = SUBSCRIBER_STATE_LINKS[subscriberState];

                if (redirectUrl) {
                  window.location.href = redirectUrl;
                } else {
                  alert(
                    `The subscriber portal link for ${subscriberState} has not been added yet.`,
                  );
                }
              }}
              className="mt-4 w-full rounded-md bg-[#1db8fa] py-3 font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t("continue", { defaultValue: "Continue" })}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
