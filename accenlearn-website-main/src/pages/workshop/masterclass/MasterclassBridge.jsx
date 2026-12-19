import React, { useState } from "react";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import { COMPANY_IMAGES } from "../../../shared/ImageHelper";

const MasterclassBridge = ({ data, onEnroll }) => {
  const [activeTabId, setActiveTabId] = useState(data.stackTabs[0]?.id || "frontend");
  const activeTab = data.stackTabs.find((t) => t.id === activeTabId) || data.stackTabs[0];

  const logos = COMPANY_IMAGES.slice(0, 18);

  return (
    <>
      {/* Hiring Partners Logo Marquee Bar (matches Think School SEC 3) */}
      <section className="bg-white py-8 sm:py-12">
        <div className="mc-container">
          <p className="mb-5 text-center text-[13px] font-bold uppercase tracking-[0.16em] text-[#4D4D4D]">
            Students &amp; Hiring Network at Top Companies
          </p>
          <div className="mc-halo-card overflow-hidden rounded-[16px] bg-white py-5">
            <div className="mc-fade-edges overflow-hidden">
              <div className="mc-logo-track flex items-center gap-10 pr-10 sm:gap-14 sm:pr-14">
                {[...logos, ...logos].map((company, idx) => (
                  <img
                    key={`${company.id}-${idx}`}
                    src={company.img}
                    alt={`Hiring partner ${company.id}`}
                    loading="lazy"
                    className="h-8 w-auto max-w-[120px] shrink-0 object-contain opacity-75 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:h-10"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Clarity Section (matches Think School SEC 4) */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mc-container">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-[22px] font-bold tracking-[-0.01em] text-[#707070] sm:text-[28px]">
              {data.struggleEyebrow}
            </p>
            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#000000] sm:text-[46px] lg:text-[54px]">
              {data.struggleHeadline}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.struggles.map((item) => (
              <div
                key={item.number}
                className="mc-soft-card group flex flex-col rounded-[24px] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#B8CFE7]"
              >
                <div
                  className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-[14px] text-[15px] font-extrabold text-[#11395B] transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: item.tone }}
                >
                  {item.number}
                </div>
                <h3 className="text-[19px] font-bold leading-snug text-[#070808]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#535353]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Midnight Contrast Bridge + Overlapping Interactive Stack Explorer (matches Think School SEC 5 + SEC 6) */}
      <section className="relative bg-white pb-16 sm:pb-24">
        {/* Top Midnight Half with architectural dark grid */}
        <div className="mc-grid-dark relative overflow-hidden pt-16 pb-48 text-white sm:pt-24 sm:pb-56">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="text-[20px] font-medium leading-relaxed text-[#D6DCEE] sm:text-[26px]">
              {data.bridgeLead}
            </p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-[42px] lg:text-[46px]">
              {data.bridgeHighlight}
            </h2>
          </div>
        </div>

        {/* Overlapping White-Framed Interactive Card */}
        <div className="mc-container-wide relative z-10 -mt-36 sm:-mt-44">
          <div className="mc-halo-card overflow-hidden rounded-[26px] bg-white p-6 sm:rounded-[34px] sm:p-10 xl:p-12">
            {/* Layer Selector Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 border-b border-[#EEF2F9] pb-5">
              {data.stackTabs.map((tab) => {
                const isActive = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`cursor-pointer rounded-full px-5 py-2.5 text-[14px] font-bold transition-all ${
                      isActive
                        ? "bg-[#000F1B] text-white shadow-md"
                        : "bg-[#F4F7FF] text-[#325E75] hover:bg-[#E7EEFA]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Layer Content */}
            <div className="mt-7 grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-[#FFF3F0] px-3.5 py-1 text-[12px] font-bold uppercase tracking-wider text-[#FF3838]">
                  Layer · {activeTab.label}
                </span>
                <h3 className="mt-3 text-[24px] font-extrabold tracking-[-0.02em] text-[#11395B] sm:text-[28px]">
                  {activeTab.headline}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#535353]">
                  {activeTab.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeTab.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-[#EEF5FF] px-3.5 py-1.5 text-[13px] font-semibold text-[#11395B]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-start gap-2.5 rounded-[14px] border border-[#E6ECF6] bg-[#F8FAFE] px-4 py-3 text-[14px] font-medium text-[#23201B]">
                  <FaCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4045]" />
                  <span>
                    <strong className="text-[#0B4045]">You build:</strong> {activeTab.outcome}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[18px] border border-[#1B3042] bg-[#000F1B] p-5 text-white shadow-inner">
                  <div className="mb-3 flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                    <span className="mc-mono ml-2 text-[11px] text-[#B8CFE7]/70">
                      production-{activeTab.id}
                    </span>
                  </div>
                  <pre className="mc-mono overflow-x-auto whitespace-pre-wrap text-[12px] leading-relaxed text-[#DCE8F3]">
                    <code>{activeTab.snippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Centered CTA button below card (matching Think School SEC 6) */}
          <div className="mt-9 text-center">
            <button
              type="button"
              onClick={onEnroll}
              className="mc-btn-primary inline-flex cursor-pointer items-center gap-2.5 px-10 py-4 text-[16px]"
            >
              Enroll Now
              <FaArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default MasterclassBridge;
