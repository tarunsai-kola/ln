import React, { useState } from "react";
import { FaBookOpen, FaCheck, FaChevronDown, FaClock, FaHammer, FaRocket } from "react-icons/fa";
import { MarkerText } from "./MarkerText";

/**
 * Signature Think School pastel sticky-stacking module deck (SEC 12):
 * #ECF3F7 -> #F7F4EC -> #ECF7F5 -> #F7ECF4 -> #F2F7EC -> #FFEADB
 * followed by a crisp Production Capstones showcase.
 */
const MasterclassCurriculum = ({ data }) => {
  const [expandedIdx, setExpandedIdx] = useState(0);

  return (
    <>
      <section
        id="curriculum"
        className="relative bg-gradient-to-b from-white via-[#F9FBFE] to-white py-20 sm:py-28"
      >
        <div className="mc-container-wide">
          <div className="mb-14 text-center">
            <h2 className="text-[34px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#000000] sm:text-[48px] lg:text-[52px]">
              What will you{" "}
              <MarkerText variant="circle" color="#FF3838">
                learn?
              </MarkerText>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#535353] sm:text-[17px]">
              {data.curriculumSubtitle ||
                "Six structured modules designed to take you from core foundations to production-grade capstone systems."}
            </p>
          </div>

          {/* Sticky stacking pastel deck */}
          <div className="relative space-y-6 lg:space-y-8">
            {data.modules.map((mod, idx) => {
              const isOpen = expandedIdx === idx;
              const stickyTop = 86 + idx * 18;

              return (
                <article
                  key={mod.number}
                  className="mc-module-card mc-sticky-stack p-6 sm:p-9 lg:p-10"
                  style={{
                    backgroundColor: mod.bg,
                    top: `${stickyTop}px`,
                    zIndex: idx + 1,
                  }}
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="max-w-4xl">
                      <p className="text-[14px] font-bold uppercase tracking-[0.12em] text-[#23201B]">
                        {mod.number}
                      </p>
                      <h3 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#11395B] sm:text-[30px] lg:text-[32px]">
                        {mod.title}
                      </h3>

                      {/* Signature Think School rounded metadata pills */}
                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        <span
                          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold"
                          style={{ backgroundColor: mod.pillBg, color: mod.pillText }}
                        >
                          <FaBookOpen className="h-3 w-3" />
                          {mod.topicCount}
                        </span>
                        <span
                          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold"
                          style={{ backgroundColor: mod.pillBg, color: mod.pillText }}
                        >
                          <FaClock className="h-3 w-3" />
                          {mod.duration}
                        </span>
                        <span
                          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold"
                          style={{ backgroundColor: "rgba(255,255,255,0.72)", color: "#11395B" }}
                        >
                          <FaHammer className="h-3 w-3 text-[#FF3838]" />
                          {mod.buildLabel}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full border border-white bg-white/80 px-4 py-2 text-[13px] font-bold text-[#11395B] shadow-sm transition hover:bg-white"
                    >
                      <span>{isOpen ? "Hide syllabus" : "View syllabus"}</span>
                      <FaChevronDown
                        className={`h-3 w-3 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>

                  <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[#23201B]/85">
                    {mod.summary}
                  </p>

                  {/* Smooth expand/collapse syllabus breakdown */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "mt-6 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-1 gap-3 border-t border-black/10 pt-5 sm:grid-cols-2">
                        {mod.topics.map((topic) => (
                          <div
                            key={topic}
                            className="flex items-start gap-2.5 rounded-[14px] bg-white/75 px-3.5 py-2.5 text-[14px] font-medium text-[#23201B]"
                          >
                            <FaCheck className="mt-1 h-3 w-3 shrink-0 text-[#0B4045]" />
                            <span>{topic}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex items-start gap-3 rounded-[16px] border border-white bg-white/90 px-4 py-3.5">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF3F0] text-[#FF3838]">
                          <FaRocket className="h-3.5 w-3.5" />
                        </span>
                        <p className="text-[14px] font-medium leading-relaxed text-[#11395B]">
                          <strong className="font-bold text-[#000000]">Hands-on Deliverable: </strong>
                          {mod.deliverable}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Production Capstones Showcase (tailored for tech courses) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mc-container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-[#D6DCEE] bg-[#EEF5FF] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#11395B]">
              Portfolio-Ready Capstones
            </span>
            <h2 className="mt-4 text-[32px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#000000] sm:text-[44px] lg:text-[48px]">
              5 real-world systems you will build
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#535353] sm:text-[16px]">
              No toy todo lists. Every project demonstrates production architecture you can walk interviewers through live.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.projects.map((proj) => (
              <div
                key={proj.title}
                className={`mc-soft-card flex flex-col rounded-[26px] bg-white p-7 transition duration-300 hover:-translate-y-1 ${
                  proj.featured ? "md:col-span-2 lg:flex-row lg:items-center lg:gap-10" : ""
                }`}
              >
                <div className={proj.featured ? "flex-1" : ""}>
                  <span
                    className="inline-block rounded-full px-3.5 py-1 text-[12px] font-bold text-[#11395B]"
                    style={{ backgroundColor: proj.accentBg }}
                  >
                    {proj.category}
                  </span>
                  <h3 className="mt-3.5 text-[21px] font-extrabold leading-snug tracking-[-0.015em] text-[#070808] sm:text-[23px]">
                    {proj.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#535353]">
                    {proj.desc}
                  </p>
                </div>

                <div className={proj.featured ? "mt-6 lg:mt-0 lg:w-[340px] lg:shrink-0" : "mt-5 pt-5 border-t border-[#F1F4FA]"}>
                  <p className="text-[12px] font-bold uppercase tracking-wider text-[#0B4045]">
                    Deliverable
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-[#23201B]">
                    {proj.deliverable}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="mc-mono rounded-full border border-[#E6ECF6] bg-[#F8FAFE] px-3 py-1 text-[11px] font-semibold text-[#325E75]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default MasterclassCurriculum;
