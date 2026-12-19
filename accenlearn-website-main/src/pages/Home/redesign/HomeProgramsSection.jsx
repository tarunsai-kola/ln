import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaBookOpen, FaCheckCircle, FaDownload, FaRocket, FaStar } from "react-icons/fa";
import { MASTERCLASS_COURSES } from "../../../shared/masterclassCourseData";
import AdvancedApplyPopup from "../../../components/AdvancedApplyPopup";

const CATEGORIES = [
  {
    id: "tech",
    label: "Tech / IT Programs",
    prefix: "/programs/tech",
    titles: [
      "Full Stack Software Development",
      "Artificial Intelligence",
      "Data Structures and Algorithms",
      "Machine Learning",
      "Data Science",
      "Cloud Computing",
      "Cyber Security",
      "Data Analytics",
      "DevOps",
      "SQL",
      "UI/UX Design",
      "Embedded Systems",
      "VLSI Design",
      "Android App Development",
      "IoT & Robotics",
      "AutoCAD",
    ],
  },
  {
    id: "management",
    label: "Management Programs",
    prefix: "/programs/management",
    titles: [
      "Digital Marketing",
      "Human Resource",
      "Finance",
      "Business Analytics",
      "Stock Market",
      "Graphics Designing",
    ],
  },
  {
    id: "medical",
    label: "Healthcare Programs",
    prefix: "/programs/medical",
    titles: ["Medical Coding", "Psychology"],
  },
];

const HomeProgramsSection = () => {
  const navigate = useNavigate();
  const [activeCatId, setActiveCatId] = useState("tech");
  const [activeCourseTitle, setActiveCourseTitle] = useState("Full Stack Software Development");
  const [showBrochure, setShowBrochure] = useState(false);

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCatId) || CATEGORIES[0],
    [activeCatId]
  );

  const activeCourse =
    MASTERCLASS_COURSES[activeCourseTitle] ||
    MASTERCLASS_COURSES[activeCategory.titles[0]];

  const handleSwitchCategory = (cat) => {
    setActiveCatId(cat.id);
    setActiveCourseTitle(cat.titles[0]);
  };

  const courseUrl = `${activeCategory.prefix}/${activeCourse.slug}`;
  const featuredProject = activeCourse.projects?.[0];

  return (
    <section id="programs" className="relative bg-white pb-16 sm:pb-24">
      {/* Midnight Contrast Bridge */}
      <div className="mc-grid-dark relative overflow-hidden pt-16 pb-48 text-white sm:pt-24 sm:pb-52">
        <div className="mc-container text-center">
          <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#B8CFE7]">
            All 24 Career Programs
          </span>
          <h2 className="mx-auto mt-4 max-w-4xl text-[32px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[44px] lg:text-[50px]">
            Choose your track and launch with clarity
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] text-[#D6DCEE] sm:text-[17px]">
            Select any program below to preview its live learning flow, syllabus modules, mentor, and featured capstone.
          </p>
        </div>
      </div>

      {/* Overlapping White Halo Explorer */}
      <div className="mc-container relative z-10 -mt-36 sm:-mt-40">
        <div className="mc-halo-card overflow-hidden rounded-[28px] bg-white p-5 sm:rounded-[34px] sm:p-8 lg:p-10">
          {/* Category Pill Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 border-b border-[#EEF2F9] pb-6">
            {CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCatId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSwitchCategory(cat)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-[14px] font-bold transition ${
                    isActive
                      ? "bg-[#000F1B] text-white shadow-md"
                      : "bg-[#F4F7FF] text-[#11395B] hover:bg-[#E6EEFB]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                      isActive ? "bg-white/20 text-white" : "bg-white text-[#325E75]"
                    }`}
                  >
                    {cat.titles.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Balanced Two-Column Master–Detail Layout (zero dead space) */}
          <div className="mt-7 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
            {/* Left: Compact 2-Column Program Selector + Quick Tier Strip */}
            <div className="space-y-5 lg:col-span-5">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {activeCategory.titles.map((title, idx) => {
                  const isActive = title === activeCourse.title;
                  return (
                    <button
                      key={title}
                      type="button"
                      onClick={() => setActiveCourseTitle(title)}
                      className={`group flex min-h-[62px] cursor-pointer items-center gap-3 rounded-[14px] px-3.5 py-2.5 text-left transition ${
                        isActive
                          ? "border-2 border-[#FF3838] bg-[#FFF3F0] text-[#000000] shadow-[0_8px_20px_-14px_rgba(255,56,56,0.45)]"
                          : "border border-[#E6ECF6] bg-[#F8FAFE] text-[#11395B] hover:border-[#B8CFE7] hover:bg-white"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold ${
                          isActive
                            ? "bg-[#FF3838] text-white"
                            : "bg-white text-[#325E75] shadow-xs group-hover:bg-[#EEF5FF]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="line-clamp-2 text-[13px] font-bold leading-snug">
                        {title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Compact Pricing Tiers Reference Card (balances visual density neatly) */}
              <div className="rounded-[20px] border border-[#E6ECF6] bg-gradient-to-br from-[#F8FAFE] to-[#FFF7F0] p-5">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#325E75]">
                  Flexible Enrollment Tiers · Every Program
                </p>
                <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {[
                    { name: "Self-Guided", price: "₹6,999", note: "Recorded" },
                    { name: "Instructor-Led", price: "₹9,999", note: "Live + Mentor", hot: true },
                    { name: "Career Track", price: "₹15,999", note: "Placement" },
                  ].map((tier) => (
                    <div
                      key={tier.name}
                      className={`flex min-w-0 items-center justify-between gap-3 rounded-[14px] px-4 py-3 sm:flex-col sm:justify-center sm:gap-1 sm:px-2.5 sm:py-3.5 sm:text-center ${
                        tier.hot
                          ? "bg-[#000F1B] text-white shadow-md"
                          : "border border-white bg-white text-[#070808] shadow-xs"
                      }`}
                    >
                      <div className="min-w-0 text-left sm:text-center">
                        <p className={`text-[11px] font-bold uppercase tracking-wide sm:text-[10px] ${tier.hot ? "text-[#B8CFE7]" : "text-[#707070]"}`}>
                          {tier.name}
                        </p>
                        <p className={`mt-0.5 text-[11px] font-semibold sm:mt-1 sm:text-[10px] ${tier.hot ? "text-[#FFBD2E]" : "text-[#325E75]"}`}>
                          {tier.note}
                        </p>
                      </div>
                      <p className="shrink-0 text-[18px] font-extrabold leading-none sm:mt-1 sm:text-[16px] xl:text-[18px]">
                        {tier.price}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Rich Midnight Preview Panel (filled cleanly edge-to-edge) */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-[26px] border border-[#1E3346] bg-[#000F1B] p-6 text-white shadow-[0_24px_55px_-22px_rgba(0,15,27,0.55)] sm:p-8">
                {/* Subtle ambient glow accents */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#34727D]/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#FF3838]/12 blur-3xl" />

                <div className="relative z-10">
                  {/* Top meta bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-white/10 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#B8CFE7]">
                      {activeCourse.eyebrow}
                    </span>
                    <div className="flex items-center gap-3 text-[13px] font-bold">
                      <span className="inline-flex items-center gap-1 text-[#FFBD2E]">
                        <FaStar className="h-3.5 w-3.5" />
                        {activeCourse.rating}/5
                      </span>
                      <span className="text-white/25">|</span>
                      <span className="text-[#D6DCEE]">{activeCourse.durationBadge}</span>
                    </div>
                  </div>

                  {/* Title & description */}
                  <h3 className="mt-4 text-[28px] font-extrabold leading-tight tracking-[-0.025em] text-white sm:text-[34px]">
                    {activeCourse.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#D6DCEE]">
                    {activeCourse.curriculumSubtitle}
                  </p>

                  {/* Mentor & highlight badges */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 py-1 pl-1 pr-3.5">
                      {activeCourse.mentor.image ? (
                        <img
                          src={activeCourse.mentor.image}
                          alt={activeCourse.mentor.name}
                          className="h-7 w-7 rounded-full object-cover object-top"
                        />
                      ) : (
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF3838] text-[10px] font-extrabold text-white">
                          {activeCourse.mentor.name
                            .split(" ")
                            .filter(Boolean)
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join("")
                            .toUpperCase()}
                        </span>
                      )}
                      <span className="text-[12px] font-semibold text-white">
                        Mentor: {activeCourse.mentor.name}
                      </span>
                    </div>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-1.5 text-[12px] font-bold text-emerald-300">
                      6 Modules · 5 Capstones
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-bold text-[#EEF5FF]">
                      IBM + ISO Pathway
                    </span>
                  </div>

                  {/* 4-Node Learning Flow Strip (from course architecturePreview) */}
                  {activeCourse.architecturePreview?.nodes?.length > 0 && (
                    <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {activeCourse.architecturePreview.nodes.map((node) => (
                        <div
                          key={node.layer}
                          className="rounded-[14px] border border-white/10 bg-white/[0.05] px-3.5 py-3"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: node.accent, boxShadow: `0 0 10px ${node.accent}` }}
                            />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8CFE7]/80">
                              {node.layer}
                            </span>
                          </div>
                          <p className="mt-1.5 truncate text-[12.5px] font-bold text-white">
                            {node.tech}
                          </p>
                          <p className="mt-0.5 truncate text-[10.5px] text-white/55">
                            {node.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* 6-Module Curriculum Snapshot */}
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8CFE7]">
                      <FaBookOpen className="h-3 w-3 text-[#FF3838]" />
                      Curriculum Snapshot
                    </p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {activeCourse.modules.map((mod, idx) => (
                        <div
                          key={mod.title}
                          className="flex items-center gap-2.5 rounded-[12px] border border-white/10 bg-white/[0.04] px-3 py-2.5 text-[12.5px] font-semibold text-[#EEF5FF]"
                        >
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-extrabold text-[#11395B]"
                            style={{ backgroundColor: mod.bg }}
                          >
                            0{idx + 1}
                          </span>
                          <span className="truncate">{mod.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Featured Capstone Highlight */}
                  {featuredProject && (
                    <div className="mt-5 flex items-start gap-3 rounded-[14px] border border-white/10 bg-white/[0.06] px-4 py-3.5">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF3838]/20 text-[#FF7B7B]">
                        <FaRocket className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#B8CFE7]">
                          Featured Capstone · {featuredProject.category}
                        </p>
                        <p className="mt-0.5 text-[13.5px] font-bold text-white">
                          {featuredProject.title}
                        </p>
                      </div>
                      <FaCheckCircle className="ml-auto mt-1 h-4 w-4 shrink-0 text-[#4ADE80]" />
                    </div>
                  )}

                  {/* CTA Buttons */}
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => navigate(courseUrl)}
                      className="mc-btn-primary inline-flex flex-1 cursor-pointer items-center justify-center gap-2 px-7 py-4 text-[15px]"
                    >
                      Open Program Page
                      <FaArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowBrochure(true)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-[15px] font-bold text-white transition hover:bg-white/20"
                    >
                      <FaDownload className="h-3.5 w-3.5" />
                      Download Brochure
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showBrochure && (
        <AdvancedApplyPopup
          onClose={() => setShowBrochure(false)}
          onSuccess={() => setShowBrochure(false)}
          popupType="brochure"
          initialDomain={activeCourse.title}
        />
      )}
    </section>
  );
};

export default HomeProgramsSection;
