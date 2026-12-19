import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { HiBadgeCheck } from "react-icons/hi";
import { IMAGE_HELPER } from "../../../shared/ImageHelper";
import AdvancedApplyPopup from "../../../components/AdvancedApplyPopup";
import { MarkerText } from "../../workshop/masterclass/MarkerText";

const WHY_BETTER = [
  {
    num: "01",
    title: "Industry-Relevant Curriculum",
    desc: "Programs designed with practicing engineers & domain specialists so every module matches real hiring expectations.",
    bg: "#ECF3F7",
    pill: "#DCE8F3",
    pillText: "#1D4463",
  },
  {
    num: "02",
    title: "Career-Oriented Projects",
    desc: "Skip toy exercises — build production capstones, audit packs, dashboards, and case studies worth presenting live.",
    bg: "#F7F4EC",
    pill: "#EAE4D3",
    pillText: "#4A3F25",
  },
  {
    num: "03",
    title: "Proven Placement Support",
    desc: "300+ alumni successfully placed across leading organizations with ATS resumes, mock rounds, and referral access.",
    bg: "#ECF7F5",
    pill: "#D4EAE6",
    pillText: "#0B4045",
  },
  {
    num: "04",
    title: "Flexible Live + Recorded",
    desc: "Join interactive weekly sessions and revisit every recorded class, lab, and template with lifetime access.",
    bg: "#F7ECF4",
    pill: "#EBD6E6",
    pillText: "#5B274F",
  },
  {
    num: "05",
    title: "1:1 Mentor Guidance",
    desc: "Direct doubt clearing, honest code & portfolio reviews, and practical advice from mentors who do the job daily.",
    bg: "#F2F7EC",
    pill: "#DCE8CE",
    pillText: "#2F4A1E",
  },
  {
    num: "06",
    title: "Future-Ready Credentials",
    desc: "Earn AccenLearn course completion plus ISO-certified and official IBM-certified workshop pathway credentials.",
    bg: "#FFEADB",
    pill: "#FFD8BD",
    pillText: "#6E3514",
  },
];

const ENROLL_STEPS = [
  { step: "Step 1", title: "Explore Programs", desc: "Pick your domain across Tech, Management, or Healthcare.", tag: "24 Tracks" },
  { step: "Step 2", title: "Register Profile", desc: "Lock your interest and preferred batch timing in seconds.", tag: "Free" },
  { step: "Step 3", title: "Advisor Call", desc: "Align goals, syllabus depth, and placement track clearly.", tag: "1:1 Call" },
  { step: "Step 4", title: "Confirm Seat", desc: "Choose Self-Guided, Instructor-Led, or Career Advancement.", tag: "Secure" },
  { step: "Step 5", title: "Start Building", desc: "Join live classes, ship projects, and prep for interviews.", tag: "Go Live" },
];

const HomeWhyEnrollSection = () => {
  const [showApply, setShowApply] = useState(false);

  return (
    <>
      {/* 6 Pastel Cards: Why AccenLearn is 10X Better */}
      <section className="bg-gradient-to-b from-white to-[#F8FAFE] py-16 sm:py-24">
        <div className="mc-container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[32px] font-extrabold leading-[1.14] tracking-[-0.03em] text-[#000000] sm:text-[44px] lg:text-[48px]">
              Why AccenLearn is{" "}
              <MarkerText variant="circle" color="#FF3838">
                10X Better
              </MarkerText>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#535353] sm:text-[17px]">
              Everything designed for clarity, hands-on output, and measurable career progress — no fluff or hidden clutter.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHY_BETTER.map((card) => (
              <div
                key={card.num}
                className="flex flex-col rounded-[28px] border-2 border-white p-7 shadow-[0_14px_34px_-22px_rgba(17,57,91,0.22)] transition duration-300 hover:-translate-y-1 sm:p-8"
                style={{ backgroundColor: card.bg }}
              >
                <span
                  className="inline-flex w-fit items-center rounded-full px-3.5 py-1 text-[12px] font-extrabold tracking-wider"
                  style={{ backgroundColor: card.pill, color: card.pillText }}
                >
                  {card.num}
                </span>
                <h3 className="mt-5 text-[22px] font-extrabold leading-snug text-[#11395B]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#23201B]/85">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Warm Peach Band: How to Enroll */}
      <section className="bg-[#FFF7F0] py-16 sm:py-24">
        <div className="mc-container">
          <div className="text-center">
            <h2 className="text-[32px] font-extrabold leading-[1.14] tracking-[-0.03em] text-[#000000] sm:text-[44px]">
              How to{" "}
              <MarkerText variant="underline" color="#FF3838">
                Enroll
              </MarkerText>{" "}
              in 5 simple steps
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] text-[#754632] sm:text-[16px]">
              Getting started with AccenLearn is transparent, guided, and hassle-free.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ENROLL_STEPS.map((s) => (
              <div
                key={s.step}
                className="flex flex-col overflow-hidden rounded-[18px] border-2 border-white bg-white shadow-[0_10px_28px_-18px_rgba(124,62,36,0.2)] transition duration-300 hover:-translate-y-1"
              >
                <div className="bg-[#FF3838] px-4 py-2.5 text-center text-[14px] font-bold text-white">
                  {s.step}
                </div>
                <div className="flex-grow p-5 text-center">
                  <h3 className="text-[18px] font-extrabold text-[#070808]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#535353]">
                    {s.desc}
                  </p>
                </div>
                <div className="bg-[#FFEFE3] px-4 py-2.5 text-center text-[12px] font-extrabold uppercase tracking-wider text-[#FF3838]">
                  {s.tag}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowApply(true)}
              className="mc-btn-primary inline-flex cursor-pointer items-center gap-2.5 px-10 py-4 text-[16px]"
            >
              Book Free Counseling
              <FaArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Certify Your Success (AccenLearn + Workshop + IBM Pathway) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mc-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#000000] sm:text-[44px]">
                Certify your{" "}
                <MarkerText variant="circle" color="#FF3838">
                  Success
                </MarkerText>
              </h2>
              <p className="mt-4 text-[16px] font-semibold text-[#11395B]">
                Earn verified industry credentials designed to stand out on LinkedIn &amp; resumes.
              </p>

              <ul className="mt-6 space-y-4">
                {[
                  "AccenLearn Solutions course & internship completion certificates",
                  "Workshop participation credential validating hands-on labs",
                  "Official IBM-certified pathway (qualify via 1-hour online exam)",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-[15px] font-medium text-[#242424]">
                    <HiBadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF3838]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded-full bg-[#EEF5FF] px-4 py-2 text-[13px] font-bold text-[#11395B]">
                  IBM Exam: 1 Hour
                </span>
                <span className="rounded-full bg-[#ECF7F5] px-4 py-2 text-[13px] font-bold text-[#0B4045]">
                  Mode: Online
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[28px] border-2 border-[#EEF5FF] bg-gradient-to-br from-[#F4F7FF] to-[#FFF7F0] p-6 sm:p-9">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div className="overflow-hidden rounded-[14px] border-4 border-white bg-white shadow-lg transition hover:-translate-y-1">
                    <img
                      src={IMAGE_HELPER.WORKSHOP}
                      alt="Workshop Certificate"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden rounded-[14px] border-4 border-white bg-white shadow-lg transition hover:-translate-y-1">
                    <img
                      src={IMAGE_HELPER.TRAINING}
                      alt="Training Certificate"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                  <div className="relative overflow-hidden rounded-[14px] border-4 border-white bg-white shadow-lg transition hover:-translate-y-1">
                    <span className="absolute right-2 top-2 rounded-full bg-[#000F1B] px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      IBM
                    </span>
                    <img
                      src="/image.png"
                      alt="IBM Demo Certificate"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showApply && <AdvancedApplyPopup onClose={() => setShowApply(false)} />}
    </>
  );
};

export default HomeWhyEnrollSection;
