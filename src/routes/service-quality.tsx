import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { FileText, Download, ExternalLink } from "lucide-react";
import { img } from "../components/railwire/assets";

export const Route = createFileRoute("/service-quality")({
  component: ServiceQualityPage,
});

interface ReportCard {
  id: string;
  number: string;
  titleKey: string;
  defaultTitle: string;
  pdfUrl: string;
  accentGradient: string;
  iconBg: string;
}

const REPORTS: ReportCard[] = [
  {
    id: "qos",
    number: "01",
    titleKey: "serviceQualityPage.qosReport",
    defaultTitle: "Quality of Service Report",
    pdfUrl: "/guides/QoS_QE_Sep2026.pdf",
    accentGradient: "from-[#0ea5e9] to-[#0284c7]",
    iconBg: "bg-sky-50 text-[#0ea5e9] group-hover:bg-[#0ea5e9] group-hover:text-white",
  },
  {
    id: "pir",
    number: "02",
    titleKey: "serviceQualityPage.performanceIndicatorReport",
    defaultTitle: "Performance Indicators Report",
    pdfUrl: "/guides/Telecom_Performance_Indicators_Apr_Jun_2026.pdf",
    accentGradient: "from-blue-600 to-indigo-600",
    iconBg: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
  },
  {
    id: "sub",
    number: "03",
    titleKey: "serviceQualityPage.subscriptionReport",
    defaultTitle: "Telecom Subscription Report",
    pdfUrl: "/guides/Telecom_Subscription_Data_Sep2026.pdf",
    accentGradient: "from-cyan-500 to-blue-500",
    iconBg: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white",
  },
];

const BROADBAND_WIRELINE_REPORTS: ReportCard[] = [
  {
    id: "pmr-oct-dec-25",
    number: "01",
    titleKey: "serviceQualityPage.pmrOctDec25",
    defaultTitle: "PMR Report (OCT26-NOV26)",
    pdfUrl: "/guides/PMR_Report_OCT25_DEC25.pdf",
    accentGradient: "from-[#0ea5e9] to-blue-600",
    iconBg: "bg-sky-50 text-[#0ea5e9] group-hover:bg-[#0ea5e9] group-hover:text-white",
  },
  {
    id: "pmr-jul-sep-25",
    number: "02",
    titleKey: "serviceQualityPage.pmrJulSep25",
    defaultTitle: "PMR Report (JUL26-SEP26)",
    pdfUrl: "/guides/PMR_Report_JUL25_SEP25.pdf",
    accentGradient: "from-blue-600 to-indigo-600",
    iconBg: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
  },
];

function ServiceQualityPage() {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      {/* Hero Section — Full Width with Constellation Network Background */}
      <section className="relative flex h-[175px] items-center justify-center overflow-hidden bg-[#1a0b2e] text-center text-white">
        <img
          src={img("2024/08/slider-1-layer-2.jpg")}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-luminosity"
        />
        <div className="relative z-10 px-6">
          <h1 className="whitespace-nowrap font-display text-2xl font-bold sm:text-3xl md:text-4xl">
            {t("serviceQualityPage.heroTitle", {
              defaultValue: "Service Quality",
            })}
          </h1>
        </div>
      </section>

      {/* Reports Grid Section */}
      <section className="mx-auto max-w-[1240px] px-5 py-14 md:py-20">
        {/* TRAI Regulatory Reports */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {REPORTS.map((report) => (
            <div
              key={report.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1db8fa]/40 hover:shadow-xl md:p-8"
            >
              {/* Top Accent Gradient Bar */}
              <div
                className={`absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r ${report.accentGradient}`}
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-black text-slate-200 transition-colors group-hover:text-[#0ea5e9]">
                    {report.number}
                  </span>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 ${report.iconBg}`}
                  >
                    <FileText className="h-6 w-6" />
                  </div>
                </div>

                <h2 className="mt-8 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#0ea5e9] md:text-2xl">
                  {t(report.titleKey, { defaultValue: report.defaultTitle })}
                </h2>
              </div>

              <div className="mt-10 flex items-center gap-3 border-t border-slate-100 pt-6">
                <a
                  href={report.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#0ea5e9] hover:shadow-md"
                >
                  <Download className="h-4 w-4" />
                  {t("serviceQualityPage.downloadPdf", { defaultValue: "Download PDF" })}
                </a>
                <a
                  href={report.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open PDF"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-[#0ea5e9] hover:bg-[#0ea5e9]/10 hover:text-[#0ea5e9]"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Broadband (Wireline) Section */}
        <div className="mt-16 border-t border-slate-200/80 pt-12 md:mt-20 md:pt-14">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-7 w-1.5 rounded-full bg-gradient-to-b from-[#0ea5e9] to-blue-600" />
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              {t("serviceQualityPage.broadbandWireline", { defaultValue: "Broadband (Wireline)" })}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {BROADBAND_WIRELINE_REPORTS.map((report) => (
              <div
                key={report.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1db8fa]/40 hover:shadow-xl md:p-8"
              >
                {/* Top Accent Gradient Bar */}
                <div
                  className={`absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r ${report.accentGradient}`}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-black text-slate-200 transition-colors group-hover:text-[#0ea5e9]">
                      {report.number}
                    </span>
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 ${report.iconBg}`}
                    >
                      <FileText className="h-6 w-6" />
                    </div>
                  </div>

                  <h3 className="mt-8 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#0ea5e9] md:text-2xl">
                    {t(report.titleKey, { defaultValue: report.defaultTitle })}
                  </h3>
                </div>

                <div className="mt-10 flex items-center gap-3 border-t border-slate-100 pt-6">
                  <a
                    href={report.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#0ea5e9] hover:shadow-md"
                  >
                    <Download className="h-4 w-4" />
                    {t("serviceQualityPage.downloadPdf", { defaultValue: "Download PDF" })}
                  </a>
                  <a
                    href={report.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open PDF"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-[#0ea5e9] hover:bg-[#0ea5e9]/10 hover:text-[#0ea5e9]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
