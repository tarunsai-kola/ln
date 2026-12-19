import React from "react";
import { FaStar, FaCheck, FaArrowRight, FaPlay, FaTerminal } from "react-icons/fa";
import { HiShieldCheck } from "react-icons/hi2";
import { MarkerText } from "./MarkerText";

const MasterclassHero = ({ data, onEnroll, onScrollToCurriculum }) => {
  const { architecturePreview, leadMentorTag } = data;

  return (
    <section className="mc-grid-light mc-grain relative overflow-hidden pt-[108px] pb-14 md:pt-[126px] md:pb-20">
      {/* Subtle bottom fade to seamless pure white */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-white" />

      <div className="mc-container relative z-10">
        {/* Signature Think School soft-halo framed hero card */}
        <div className="mc-halo-card rounded-[28px] bg-white/95 p-6 backdrop-blur-sm sm:p-10 lg:rounded-[36px] lg:p-12 xl:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* Left Copy Column */}
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D6DCEE] bg-[#EEF5FF] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#11395B] xl:text-[13px]">
                <span className="mc-live-dot h-2 w-2 rounded-full bg-[#FF3838]" />
                {data.eyebrow}
              </div>

              <h1 className="text-[36px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#000000] sm:text-[48px] lg:text-[56px] xl:text-[64px]">
                {data.heroTitleTop}
                <br className="hidden sm:block" /> {data.heroTitleMain}{" "}
                <MarkerText variant="underline" color="#FF3838">
                  {data.heroTitleHighlight}
                </MarkerText>{" "}
                {data.heroTitleEnd}
              </h1>

              {/* Mentor strip */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2.5 rounded-full border border-[#E6ECF6] bg-[#F8FAFE] py-1 pl-1 pr-3.5">
                  {leadMentorTag.image ? (
                    <img
                      src={leadMentorTag.image}
                      alt={leadMentorTag.name}
                      className="h-8 w-8 rounded-full object-cover object-top ring-2 ring-white"
                    />
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#000F1B] text-[11px] font-extrabold text-white ring-2 ring-white">
                      {leadMentorTag.name
                        .split(" ")
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join("")
                        .toUpperCase()}
                    </span>
                  )}
                  <span className="text-[13px] font-semibold text-[#242424]">
                    with <strong className="text-[#000000]">{leadMentorTag.name}</strong>
                    <span className="mx-1.5 text-[#C9C9C9]">|</span>
                    <span className="font-medium text-[#535353]">{leadMentorTag.role}</span>
                  </span>
                </div>
              </div>

              {/* 3 crisp clarity bullets */}
              <ul className="mt-8 space-y-4">
                {data.heroBullets.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 text-[15px] font-medium leading-snug text-[#23201B] sm:text-[17px] xl:text-[18px]">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEF5FF] text-[#11395B] ring-1 ring-[#D6DCEE]">
                      <FaCheck className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Row */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={onEnroll}
                  className="mc-btn-primary inline-flex cursor-pointer items-center justify-center gap-2.5 px-8 py-4 text-[16px] sm:px-9"
                >
                  Enroll Now
                  <FaArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onScrollToCurriculum}
                  className="mc-btn-secondary inline-flex cursor-pointer items-center justify-center gap-2 px-7 py-4 text-[15px]"
                >
                  <FaPlay className="h-2.5 w-2.5 text-[#FF3838]" />
                  Explore Curriculum
                </button>
              </div>

              {/* Social proof bar */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-semibold text-[#242424]">
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5 text-[#FF9F1C]">
                    {[...Array(5)].map((_, idx) => (
                      <FaStar key={idx} className="h-3.5 w-3.5" />
                    ))}
                  </div>
                  <span className="font-bold text-[#000000]">{data.rating}/5</span>
                  <span className="font-medium text-[#707070]">· {data.reviewsLabel}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[#0B4045]">
                  <HiShieldCheck className="h-4 w-4 text-[#34727D]" />
                  <span>{data.durationBadge}</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Architecture Preview Card (elevated tech twist) */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[26px] border border-[#1E3346] bg-[#000F1B] p-6 text-white shadow-[0_24px_60px_-20px_rgba(0,15,27,0.45)] sm:p-7 xl:p-8">
                {/* Soft internal top tint */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#34727D]/30 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-[#FF3838]/15 blur-3xl" />

                <div className="relative z-10">
                  {/* Minimal IDE window chrome */}
                  <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                      <span className="mc-mono ml-2 text-[11px] text-[#B8CFE7]/80">
                        {architecturePreview.fileLabel}
                      </span>
                    </div>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B8CFE7]">
                      {architecturePreview.badge}
                    </span>
                  </div>

                  {/* Clean 4-layer stack pipeline */}
                  <div className="space-y-2.5">
                    {architecturePreview.nodes.map((node, idx) => (
                      <div key={node.layer} className="relative">
                        <div className="flex items-center justify-between rounded-[14px] border border-white/10 bg-white/[0.05] px-4 py-3 transition hover:border-white/25 hover:bg-white/[0.08]">
                          <div className="flex items-center gap-3">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: node.accent, boxShadow: `0 0 12px ${node.accent}` }}
                            />
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#B8CFE7]/80">
                                {node.layer}
                              </p>
                              <p className="text-[14px] font-bold text-white">{node.tech}</p>
                            </div>
                          </div>
                          <span className="mc-mono hidden text-right text-[11px] text-white/60 sm:block">
                            {node.detail}
                          </span>
                        </div>
                        {idx < architecturePreview.nodes.length - 1 && (
                          <div className="ml-[21px] h-2 w-[1.5px] bg-gradient-to-b from-white/30 to-white/10" />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Terminal deploy strip */}
                  <div className="mc-mono mt-4 flex items-center gap-2 rounded-[12px] border border-emerald-400/20 bg-emerald-500/10 px-3.5 py-2.5 text-[12px] text-emerald-200">
                    <FaTerminal className="h-3 w-3 shrink-0 text-emerald-400" />
                    <span className="truncate">$ {architecturePreview.command}</span>
                    <span className="mc-cursor inline-block h-3.5 w-1.5 bg-emerald-300" />
                    <span className="ml-auto shrink-0 rounded bg-emerald-400/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-200">
                      LIVE
                    </span>
                  </div>

                  {/* Bottom compact metrics */}
                  <div className="mt-5 grid grid-cols-3 divide-x divide-white/10 rounded-[14px] border border-white/10 bg-white/[0.04] py-3 text-center">
                    {architecturePreview.stats.map((st) => (
                      <div key={st.label} className="px-2">
                        <p className="text-[18px] font-extrabold text-white">{st.value}</p>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#B8CFE7]/75">
                          {st.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MasterclassHero;
