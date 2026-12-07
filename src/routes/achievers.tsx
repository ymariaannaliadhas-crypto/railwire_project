import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { img } from "../components/railwire/assets";

export const Route = createFileRoute("/achievers")({
  component: AchieversPage,
});

function AchieversPage() {
  const { t } = useTranslation();

  const partners = [
    ["Andhra Pradesh", "NIHARIKA CABLE VISION NETWORK - KAVALI, NELLORE"],
    ["Assam", "GLOBAL KONNEKT"],
    ["Bihar", "Mohammad Azhar Jamal"],
    ["Chhattisgarh", "GLOBAL SALES & SERVICES"],
    ["Delhi", "M/s DDC CATV Network Private Limited"],
    ["Gujarat", "Chandra Mauli Electronics"],
    ["Haryana", "Vijay Networking"],
    ["Jharkhand", "Aditya Enterprises"],
    ["Karnataka", "DWARAKA CABLE & INTERNET SERVICES"],
    ["Kerala", "KOLLAM-HI TECH CABLE VISION"],
    ["Maharashtra", "M/s Lakhdatar Digital Network"],
    ["Madhya Pradesh", "SANSKRITI IT CONSULTANCY SERVICE AND SOLUTION COMPANY/ Patharia, Damoh"],
    ["Odisha", "M/S SAHOO ENTERPRISES"],
    ["Punjab", "M/s Sambyal Electronics, Unchi Bassi"],
    ["Puducherry", "Kalaivani Sat Vision and Internet Services - Kuchipalayam"],
    ["Rajasthan", "GIGA T CYBER NET"],
    ["Tamil Nadu", "DIGITAL MAGIC TECHNOLOGIES PRIVATE LIMITED"],
    ["Uttar Pradesh", "Anshi Enterprises"],
    ["Uttar Pradesh East", "M/s Digital Fibernet (Shakti Nagar/SKTN)"],
    ["West Bengal", "BASAK TELECOM PRIVATE LIMITED"],
    ["Telangana", "SAI CITI CABLE NETWORK - CHOULAMADDI"],
    ["Manipur, Nagaland and Arunachal Pradesh", "BLOOM INFRASTRUCTURE"],
    ["Himachal Pradesh", "A.K. Cable Wifi Network"],
    ["Jammu and Kashmir", "Jasrotia Cable Network"],
    ["Mizoram, Meghalaya and Tripura", "TERABAND NETWORK PVT LTD"],
    ["Lakshadweep", "Seanet Communication"],
  ];

  return (
    <main className="min-h-screen bg-white text-[#292939]">
      {/* Hero Section */}
      <section className="relative flex h-[218px] w-full items-center justify-center overflow-hidden bg-[#1B0B2D]">
        <h1 className="text-3xl font-bold text-white md:text-4xl">
          {t("achieversPage.title", { defaultValue: "Achievers of the Month" })}
        </h1>
      </section>

      {/* Main Content */}
      <div className="mx-auto mt-14 grid w-full max-w-[1400px] grid-cols-1 items-start gap-8 px-5 pb-16 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* Partners Table */}
        <div className="w-full overflow-hidden rounded-t-xl border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#009DE2] text-white">
                  <th className="w-[75px] px-5 py-4 text-sm font-bold">
                    {t("achieversPage.tableNo", { defaultValue: "No." })}
                  </th>
                  <th className="w-[32%] px-5 py-4 text-sm font-bold">
                    {t("achieversPage.tableCircle", { defaultValue: "Circle/State" })}
                  </th>
                  <th className="px-5 py-4 text-sm font-bold">
                    {t("achieversPage.tablePartner", { defaultValue: "Partner Company Name" })}
                  </th>
                </tr>
              </thead>

              <tbody>
                {partners.map(([circle, company], index) => (
                  <tr
                    key={`${circle}-${index}`}
                    className="border-b border-gray-200 bg-[#f7f8fa] transition-colors hover:bg-sky-50"
                  >
                    <td className="px-5 py-4 text-[#526071]">{index + 1}</td>

                    <td className="px-5 py-4 text-[#293548]">
                      {t(`states.${circle}`, { defaultValue: circle })}
                    </td>

                    <td className="px-5 py-4 text-[#293548]">{company}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Achiever of the Month Card */}
        <div>
          <div className="relative overflow-hidden rounded-[15px] border-[3px] border-[#009DE2] bg-white px-6 pb-6 pt-20 text-center">
            {/* Blue Heading */}
            <div className="absolute left-0 top-0 flex items-center gap-3 rounded-br-[20px] bg-[#009DE2] px-5 py-4 text-white">
              <span className="text-3xl">🏆</span>
              <h2 className="whitespace-nowrap text-xl font-bold sm:text-2xl">
                {t("achieversPage.badge", { defaultValue: "Achiever of the Month" })}
              </h2>
            </div>

            {/* Trophy Image */}
            <img
              src={img("trophy.png")}
              alt="Achiever Trophy"
              className="mx-auto h-[145px] w-[145px] object-contain"
            />

            {/* Achiever Name */}
            <h3 className="mt-5 text-3xl font-bold leading-tight text-[#07519A]">
              {t("hero.achiever.name", {
                defaultValue: "Digital Magic Technologies Private Limited",
              })}
            </h3>

            {/* Circle */}
            <p className="mt-4 text-xl font-semibold text-[#009DE2]">
              {t("hero.achiever.circle", { defaultValue: "Tamil Nadu (TN)" })}
            </p>

            <hr className="mx-auto my-4 w-full border-gray-400" />

            {/* Description */}
            <p className="text-lg leading-relaxed text-[#526071]">
              {t("hero.achiever.text", {
                defaultValue:
                  "Connected 360+ new customers and delivered exceptional service this month.",
              })}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
