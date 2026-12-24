import { useState } from "react";
import { useTranslation } from "react-i18next";
import i18n from "../../i18n";
import { Facebook, Instagram, ChevronDown, Youtube, X } from "lucide-react";
import { STATES } from "./data";
import { img } from "./assets";
import { Link, useLocation } from "@tanstack/react-router";

const LOGO = img("2024/08/logo-railwire-1.png");

export function Header() {
  const { t } = useTranslation();
  const location = useLocation();
  const isBusiness = location?.pathname?.includes("/business");
  const isCustomerCare = location.pathname === "/customer-care";

  const isLoginPage = ["/anps", "/agnps", "/msp"].includes(location.pathname);
  const [showRecharge, setShowRecharge] = useState(false);
  const [selectedState, setSelectedState] = useState("");

  const [showSubscriber, setShowSubscriber] = useState(false);
  const [subscriberState, setSubscriberState] = useState("");

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("railwire-language", lang);
    }
  };

  return (
    <header className="relative z-50 w-full bg-white font-sans shadow-sm">
      {/* ================= TOP BAR ================= */}
      <div className="hidden bg-[#0f172a] px-6 py-3 text-white md:block">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between">
          {/* RailTel Identification */}
          <p className="font-display text-[14px] font-extrabold tracking-wide text-white lg:text-[16px]">
            {t("topBar")}
          </p>

          {/* Social Media & Language Selector */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              {[
                {
                  Icon: Facebook,
                  href: "https://www.facebook.com/RailWireOfficial",
                  label: "Facebook",
                },
                { Icon: X, href: "https://x.com/railwireindia", label: "X" },
                {
                  Icon: Instagram,
                  href: "https://www.instagram.com/RailWireOfficial/",
                  label: "Instagram",
                },
                {
                  Icon: Youtube,
                  href: "https://www.youtube.com/channel/UCWmV8i6HLoRTm_TU1Q-8u_g",
                  label: "YouTube",
                },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-white/80 transition hover:scale-110 hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>

            {/* Divider */}
            <div className="h-5 w-[1px] bg-white/40" />

            {/* Language Selector */}
            <select
              id="language-select-desktop"
              name="language"
              value={i18n.language.startsWith("hi") ? "hi" : "en"}
              onChange={(e) => handleLanguageChange(e.target.value)}
              aria-label="Select language"
              className="cursor-pointer bg-transparent text-[15px] font-bold text-white outline-none transition hover:text-[#1db8fa]"
            >
              <option value="en" className="bg-[#0f172a] text-white">
                English
              </option>
              <option value="hi" className="bg-[#0f172a] text-white">
                हिन्दी
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* ================= PRIMARY HEADER & NAVIGATION ================= */}
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-6 px-6 lg:px-12">
        <Link to="/" className="relative z-10 flex shrink-0 items-center justify-center py-2">
          <img
            src={LOGO}
            alt="Railwire"
            className="h-24 w-auto md:h-[110px] max-w-none object-contain"
          />
        </Link>

        {/* Mobile phone & language switch */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href="tel:18001039139"
            aria-label="Call support"
            className="grid h-8 w-8 place-items-center rounded-full bg-[#f4f7f9] text-[#1db8fa] transition hover:bg-[#1db8fa] hover:text-white"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
              <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.56 3.5a1 1 0 0 1-.25 1z" />
            </svg>
          </a>
          <select
            id="language-select-mobile"
            name="language"
            value={i18n.language.startsWith("hi") ? "hi" : "en"}
            onChange={(e) => handleLanguageChange(e.target.value)}
            aria-label="Select language"
            className="rounded border border-gray-200 bg-gray-50 px-2 py-1 text-xs font-semibold text-gray-800 outline-none"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>
        </div>

        {/* Desktop 2-Row Nav Container: Aligns Row 2 [New Connection] directly below Row 1 [Home] */}
        <div className="hidden lg:flex flex-col ml-auto">
          {/* ROW 1: PRIMARY HEADER */}
          <div className="flex h-[64px] items-center justify-between gap-8">
            <nav className="flex items-center gap-8 text-[15px] font-semibold text-gray-700">
              {/* 1. HOME LINK */}
              <div className={`relative flex items-center ${!isBusiness ? "text-[#0b1c4d]" : ""}`}>
                <Link
                  to="/"
                  className={`relative py-1 transition hover:text-black ${!isBusiness ? "font-semibold" : ""}`}
                >
                  {t("home")}
                  {!isBusiness && (
                    <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#1db8fa]" />
                  )}
                </Link>
              </div>

              {/* 2. BUSINESS LINK */}
              <div className={`relative flex items-center ${isBusiness ? "text-[#0b1c4d]" : ""}`}>
                <Link
                  to="/business"
                  className={`relative py-1 transition hover:text-black ${isBusiness ? "font-semibold" : ""}`}
                >
                  {t("business")}
                  {isBusiness && (
                    <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#1db8fa]" />
                  )}
                </Link>
              </div>

              {/* 3. JOIN PARTNER LINK */}
              <a
                href="https://crm.railwire.co.in/Portalcntl/rlwr_apply_online_partner"
                className="py-1 transition hover:text-black"
              >
                {t("joinPartner")}
              </a>
            </nav>

            <div className="flex ml-auto pl-6">
              <a href="tel:18001039139" className="group flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f4f7f9] text-[#1db8fa] transition group-hover:bg-[#1db8fa] group-hover:text-white">
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
                    <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.56 3.5a1 1 0 0 1-.25 1z" />
                  </svg>
                </span>
                <span className="flex flex-col text-left">
                  <span className="text-xs font-medium text-gray-500">
                    {t("newConnectionSupport")}
                  </span>
                  <span className="font-display text-lg font-bold text-[#1db8fa] leading-tight">
                    1800 1039 139
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* DIVIDER */}
          <div className="w-full border-t border-gray-100" />

          {/* ROW 2: SUB-NAVBAR (Desktop) */}
          <div className="flex py-2.5">
            <nav className="flex items-center gap-8 text-[15px] font-normal text-gray-700">
              {isBusiness ? (
                <>
                  <a
                    href="https://crm.railwire.co.in/Portalcntl/rlwr_apply_online_customer"
                    className="py-1 transition hover:text-black"
                  >
                    {t("newConnection")}
                  </a>
                  <Link to="/customer-care" className="relative py-1 transition hover:text-black">
                    {t("customerCare")}
                  </Link>
                </>
              ) : (
                <>
                  <div className="relative flex items-center">
                    <a
                      href="https://crm.railwire.co.in/Portalcntl/rlwr_apply_online_customer"
                      className="py-1 transition hover:text-black"
                    >
                      {t("newConnection")}
                    </a>
                  </div>

                  <button
                    onClick={() => setShowRecharge(true)}
                    className="py-1 transition hover:text-black"
                  >
                    {t("recharge")}
                  </button>
                  <a href="/#plans" className="py-1 transition hover:text-black">
                    {t("tariff")}
                  </a>

                  <div
                    className={`group relative flex cursor-pointer items-center gap-1 py-1 transition hover:text-black ${
                      isLoginPage ? "font-semibold text-[#0b1c4d]" : ""
                    }`}
                  >
                    <span>{t("login")}</span>
                    <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />

                    {/* Active Login Underline */}
                    {isLoginPage && (
                      <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#1db8fa]" />
                    )}

                    <div className="invisible absolute left-0 top-full z-50 mt-2 w-48 rounded-md bg-white p-2 opacity-0 shadow-lg ring-1 ring-black/5 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      {[
                        ["subscriber", "#"],
                        ["ANPs", "/anps"],
                        ["AGNPs", "/agnps"],
                        ["MSPs", "/msp"],
                      ].map(([l, h]) =>
                        l === "subscriber" ? (
                          <button
                            key={l}
                            type="button"
                            onClick={() => {
                              setShowSubscriber(true);
                              setSubscriberState("");
                            }}
                            className="block w-full rounded-md px-4 py-2 text-left text-sm text-gray-700 transition hover:bg-gray-100 hover:text-[#1db8fa]"
                          >
                            {t("subscriber")}
                          </button>
                        ) : (
                          <Link
                            key={l}
                            to={h as "/anps" | "/agnps" | "/msp"}
                            className="block rounded-md px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-100 hover:text-[#1db8fa]"
                          >
                            {l}
                          </Link>
                        ),
                      )}
                    </div>
                  </div>

                  <div className="relative flex items-center">
                    <Link
                      to="/customer-care"
                      className={`relative py-1 transition hover:text-black ${
                        isCustomerCare ? "font-semibold text-[#0b1c4d]" : ""
                      }`}
                    >
                      {t("customerCare")}
                      {isCustomerCare && (
                        <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#1db8fa]" />
                      )}
                    </Link>
                  </div>
                </>
              )}
            </nav>
          </div>
        </div>
      </div>

      {/* ================= MOBILE & TABLET NAVIGATION (Screens < lg) ================= */}
      <div className="w-full border-t border-gray-100 bg-white lg:hidden">
        {/* Mobile Row 1: Primary Links (Home, Business, Join Partner) */}
        <div className="border-b border-gray-100 bg-gray-50/70 px-4 py-2">
          <nav className="flex items-center justify-center gap-6 text-[14px] font-semibold text-gray-700">
            {/* 1. HOME LINK */}
            <div className={`relative flex items-center ${!isBusiness ? "text-[#0b1c4d]" : ""}`}>
              <Link
                to="/"
                className={`relative py-1 transition hover:text-black ${!isBusiness ? "font-semibold" : ""}`}
              >
                {t("home")}
                {!isBusiness && (
                  <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#1db8fa]" />
                )}
              </Link>
            </div>

            {/* 2. BUSINESS LINK */}
            <div className={`relative flex items-center ${isBusiness ? "text-[#0b1c4d]" : ""}`}>
              <Link
                to="/business"
                className={`relative py-1 transition hover:text-black ${isBusiness ? "font-semibold" : ""}`}
              >
                {t("business")}
                {isBusiness && (
                  <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#1db8fa]" />
                )}
              </Link>
            </div>

            {/* 3. JOIN PARTNER LINK */}
            <a
              href="https://crm.railwire.co.in/Portalcntl/rlwr_apply_online_partner"
              className="py-1 transition hover:text-black"
            >
              {t("joinPartner")}
            </a>
          </nav>
        </div>

        {/* Mobile Row 2: Sub-Nav Links */}
        <div className="mx-auto flex max-w-[1500px] justify-center px-4 py-2.5">
          <nav className="flex flex-wrap items-center justify-center gap-4 text-[13px] font-normal text-gray-700">
            {isBusiness ? (
              <>
                <a
                  href="https://crm.railwire.co.in/Portalcntl/rlwr_apply_online_customer"
                  className="py-1 transition hover:text-black"
                >
                  {t("newConnection")}
                </a>
                <Link to="/customer-care" className="relative py-1 transition hover:text-black">
                  {t("customerCare")}
                  {isCustomerCare && (
                    <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#1db8fa]" />
                  )}
                </Link>
              </>
            ) : (
              <>
                <div className="relative flex items-center">
                  <a
                    href="https://crm.railwire.co.in/Portalcntl/rlwr_apply_online_customer"
                    className="py-1 transition hover:text-black"
                  >
                    {t("newConnection")}
                  </a>
                </div>

                <button
                  onClick={() => setShowRecharge(true)}
                  className="py-1 transition hover:text-black"
                >
                  {t("recharge")}
                </button>
                <a href="/#plans" className="py-1 transition hover:text-black">
                  {t("tariff")}
                </a>

                <div
                  className={`group relative flex cursor-pointer items-center gap-1 py-1 transition hover:text-black ${
                    isLoginPage ? "font-semibold text-[#0b1c4d]" : ""
                  }`}
                >
                  <span>{t("login")}</span>
                  <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />

                  {isLoginPage && (
                    <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#1db8fa]" />
                  )}

                  <div className="invisible absolute left-0 top-full z-50 mt-2 w-48 rounded-md bg-white p-2 opacity-0 shadow-lg ring-1 ring-black/5 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {[
                      ["subscriber", "#"],
                      ["ANPs", "/anps"],
                      ["AGNPs", "/agnps"],
                      ["MSPs", "/msp"],
                    ].map(([l, h]) =>
                      l === "subscriber" ? (
                        <button
                          key={l}
                          type="button"
                          onClick={() => {
                            setShowSubscriber(true);
                            setSubscriberState("");
                          }}
                          className="block w-full rounded-md px-4 py-2 text-left text-sm text-gray-700 transition hover:bg-gray-100 hover:text-[#1db8fa]"
                        >
                          {t("subscriber")}
                        </button>
                      ) : (
                        <Link
                          key={l}
                          to={h as "/anps" | "/agnps" | "/msp"}
                          className="block rounded-md px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-100 hover:text-[#1db8fa]"
                        >
                          {l}
                        </Link>
                      ),
                    )}
                  </div>
                </div>

                <div className="relative flex items-center">
                  <Link
                    to="/customer-care"
                    className={`relative py-1 transition hover:text-black ${
                      isCustomerCare ? "font-semibold text-[#0b1c4d]" : ""
                    }`}
                  >
                    {t("customerCare")}
                    {isCustomerCare && (
                      <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#1db8fa]" />
                    )}
                  </Link>
                </div>
              </>
            )}
          </nav>
        </div>
      </div>

      {/* ================= RECHARGE MODAL ================= */}
      {showRecharge && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4">
          <div className="relative w-full max-w-2xl rounded-lg bg-white px-8 py-6 shadow-2xl">
            <button
              onClick={() => setShowRecharge(false)}
              className="absolute right-4 top-4 rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-black"
            >
              <X className="h-6 w-6" />
            </button>

            <h3 className="mb-4 text-lg font-medium text-gray-800">{t("selectState")}</h3>
            <select
              id="new-connection-state"
              name="state"
              aria-label={t("selectState")}
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-gray-700 outline-none focus:border-[#1db8fa] focus:ring-1 focus:ring-[#1db8fa]"
            >
              <option value="">{t("chooseState")}</option>
              {STATES.map((s) => (
                <option key={s} value={s}>
                  {t(`states.${s}`, { defaultValue: s })}
                </option>
              ))}
            </select>

            {selectedState && (
              <button
                onClick={() => {
                  const stateLinks: Record<string, string> = {
                    "Andhra Pradesh": "https://ap.railwire.co.in/Websitebsscntl",
                    Assam: "https://as.railwire.co.in/Websitebsscntl",
                    Bihar: "https://bh.railwire.co.in/Websitebsscntl",
                    Chhattisgarh: "https://ch.railwire.co.in/Websitebsscntl",
                    Delhi: "https://dl.railwire.co.in/Websitebsscntl",
                    Gujarat: "https://gj.railwire.co.in/Websitebsscntl",
                    Haryana: "https://hr.railwire.co.in/Websitebsscntl",
                    "Himachal Pradesh": "https://hp.railwire.co.in/Websitebsscntl",
                    "Jammu & Kashmir": "https://jk.railwire.co.in/Websitebsscntl",
                    Jharkhand: "https://jh.railwire.co.in/Websitebsscntl",
                    Karnataka: "https://ka.railwire.co.in/Websitebsscntl",
                    Kerala: "https://kl.railwire.co.in/Websitebsscntl",
                    Lakshadweep: "https://ld.railwire.co.in/Websitebsscntl",
                    "Madhya Pradesh": "https://mp.railwire.co.in/Websitebsscntl",
                    "Maharashtra & Goa": "https://mh.railwire.co.in/Websitebsscntl",
                    "Mizoram, Meghalaya & Tripura": "https://ne1.railwire.co.in/Websitebsscntl",
                    "Manipur, Nagaland & Arunachal Pradesh":
                      "https://ne2.railwire.co.in/Websitebsscntl",
                    Odisha: "https://od.railwire.co.in/Websitebsscntl",
                    Punjab: "https://pb.railwire.co.in/Websitebsscntl",
                    Rajasthan: "https://rj.railwire.co.in/Websitebsscntl",
                    "Tamil Nadu": "https://tn.railwire.co.in/Websitebsscntl",
                    Telangana: "https://ts.railwire.co.in/Websitebsscntl",
                    "UP East": "https://upeast.railwire.co.in/Websitebsscntl",
                    "UP West": "https://up.railwire.co.in/Websitebsscntl",
                    "West Bengal": "https://wb.railwire.co.in/Websitebsscntl",
                  };

                  const redirectUrl =
                    stateLinks[selectedState] || "https://crm.railwire.co.in/subrcntl";

                  window.location.href = redirectUrl;
                }}
                className="mt-4 w-full rounded-md bg-[#1db8fa] py-3 font-semibold text-white hover:bg-blue-600 transition"
              >
                {t("continue")}
              </button>
            )}
          </div>
        </div>
      )}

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

            <h3 className="mb-4 text-lg font-medium text-gray-800">{t("selectState")}</h3>

            <select
              id="header-subscriber-state"
              name="subscriberState"
              aria-label={t("selectState")}
              value={subscriberState}
              onChange={(e) => setSubscriberState(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-gray-700 outline-none focus:border-[#1db8fa] focus:ring-1 focus:ring-[#1db8fa]"
            >
              <option value="">{t("chooseState")}</option>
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
                const subscriberStateLinks: Record<string, string> = {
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

                const redirectUrl = subscriberStateLinks[subscriberState];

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
              {t("continue")}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
