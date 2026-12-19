import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaCheck, FaStar } from "react-icons/fa";
import { HiShieldCheck } from "react-icons/hi2";
import studentImg from "../assets/classic_student.png";
import AdvancedApplyPopup from "../components/AdvancedApplyPopup";
import "../pages/workshop/masterclass/masterclassTheme.css";
import { MarkerText } from "../pages/workshop/masterclass/MarkerText";

const HERO_METRICS = [
  { value: "8k+", label: "Active Learners", bg: "#ECF3F7", text: "#11395B" },
  { value: "3", label: "Career Tracks", bg: "#F7F4EC", text: "#4A3F25" },
  { value: "24", label: "Live Programs", bg: "#ECF7F5", text: "#0B4045" },
  { value: "170+", label: "Global Mentors", bg: "#F7ECF4", text: "#5B274F" },
  { value: "300+", label: "Alumni Placed", bg: "#FFEADB", text: "#6E3514" },
];

const Hero = () => {
  const navigate = useNavigate();
  const [showApply, setShowApply] = useState(false);

  const scrollToPrograms = () => {
    const el = document.getElementById("programs");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/courses");
    }
  };

  return (
    <div className="mc-root">
      <section className="mc-grid-light mc-grain relative overflow-hidden pt-[108px] pb-12 md:pt-[126px] md:pb-16">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />

        <div className="mc-container relative z-10">
          {/* Signature Think School soft-halo framed hero card */}
          <div className="mc-halo-card rounded-[28px] bg-white/95 p-6 backdrop-blur-sm sm:p-10 lg:rounded-[36px] lg:p-12 xl:p-14">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
              {/* Left Copy */}
              <div className="lg:col-span-7">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D6DCEE] bg-[#EEF5FF] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#11395B] xl:text-[13px]">
                  <span className="mc-live-dot h-2 w-2 rounded-full bg-[#FF3838]" />
                  Tech · Management · Healthcare · 2026
                </div>

                <h1 className="text-[36px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#000000] sm:text-[48px] lg:text-[56px] xl:text-[64px]">
                  Join the Top 1% of{" "}
                  <MarkerText variant="underline" color="#FF3838">
                    Career-Ready
                  </MarkerText>{" "}
                  Talent with Industry Experts
                </h1>

                {/* Track filter jump pills */}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={scrollToPrograms}
                    className="cursor-pointer rounded-full bg-[#ECF3F7] px-4 py-1.5 text-[13px] font-bold text-[#11395B] transition hover:bg-[#DCE8F3]"
                  >
                    Tech / IT · 16
                  </button>
                  <button
                    type="button"
                    onClick={scrollToPrograms}
                    className="cursor-pointer rounded-full bg-[#FFF3F0] px-4 py-1.5 text-[13px] font-bold text-[#9E2A2A] transition hover:bg-[#FFE3DC]"
                  >
                    Management · 6
                  </button>
                  <button
                    type="button"
                    onClick={scrollToPrograms}
                    className="cursor-pointer rounded-full bg-[#ECF7F5] px-4 py-1.5 text-[13px] font-bold text-[#0B4045] transition hover:bg-[#D4EAE6]"
                  >
                    Healthcare · 2
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/internship-apply")}
                    className="cursor-pointer rounded-full bg-[#F7F4EC] px-4 py-1.5 text-[13px] font-bold text-[#4A3F25] transition hover:bg-[#EAE4D3]"
                  >
                    Internships
                  </button>
                </div>

                {/* 3 crisp clarity bullets */}
                <ul className="mt-7 space-y-3.5">
                  {[
                    "Live + Recorded Cohort Sessions with Lifetime Access",
                    "Hands-on Production Capstones & Weekly Mentor Reviews",
                    "AccenLearn, ISO & IBM Workshop Pathway + Placement Support",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] font-medium leading-snug text-[#23201B] sm:text-[17px]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEF5FF] text-[#11395B] ring-1 ring-[#D6DCEE]">
                        <FaCheck className="h-2.5 w-2.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* CTAs */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <button
                    type="button"
                    onClick={scrollToPrograms}
                    className="mc-btn-primary inline-flex cursor-pointer items-center justify-center gap-2.5 px-9 py-4 text-[16px]"
                  >
                    Explore Programs
                    <FaArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowApply(true)}
                    className="mc-btn-secondary inline-flex cursor-pointer items-center justify-center gap-2 px-7 py-4 text-[15px]"
                  >
                    Book Free Counseling
                  </button>
                </div>

                {/* Social Proof Strip */}
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-semibold text-[#242424]">
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-0.5 text-[#FF9F1C]">
                      {[...Array(5)].map((_, idx) => (
                        <FaStar key={idx} className="h-3.5 w-3.5" />
                      ))}
                    </div>
                    <span className="font-bold text-[#000000]">4.9/5</span>
                    <span className="font-medium text-[#707070]">
                      · Mentors from Google, Amazon &amp; top tech
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[#0B4045]">
                    <HiShieldCheck className="h-4 w-4 text-[#34727D]" />
                    <span>250+ Hiring Partners</span>
                  </div>
                </div>
              </div>

              {/* Right Framed Midnight Editorial Card */}
              <div className="lg:col-span-5">
                <div className="group relative flex min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-[28px] border-4 border-white bg-[#000F1B] p-5 shadow-[0_24px_60px_-20px_rgba(0,15,27,0.45)] sm:min-h-[420px] sm:p-7 lg:min-h-[480px]">
                  <img
                    src={studentImg}
                    alt="AccenLearn Career Training"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000F1B]/95 via-[#000F1B]/55 to-[#000F1B]/25" />

                  <div className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full bg-[#FF3838] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    Job-Ready Training
                  </div>

                  <div className="relative z-10 mt-20 sm:mt-28">
                    <p className="mc-serif text-[20px] font-semibold leading-snug text-white sm:text-[24px] lg:text-[26px]">
                      Bridging the gap between{" "}
                      <span className="underline decoration-[#FF3838] decoration-4 underline-offset-4">
                        college learning
                      </span>{" "}
                      and real job skills.
                    </p>
                    <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                      <div>
                        <p className="text-[13px] font-bold text-white">1:1 Mentorship</p>
                        <p className="text-[11px] text-[#D6DCEE]">
                          Personalized project &amp; interview guidance
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Pastel Metric Tiles (signature Think School color harmony) */}
          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {HERO_METRICS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center rounded-[22px] border-2 border-white px-5 py-6 text-center shadow-[0_12px_30px_-20px_rgba(17,57,91,0.2)] transition duration-300 hover:-translate-y-1"
                style={{ backgroundColor: item.bg }}
              >
                <p
                  className="text-[32px] font-extrabold leading-none tracking-[-0.03em] sm:text-[38px]"
                  style={{ color: item.text }}
                >
                  {item.value}
                </p>
                <p className="mt-2 text-[13px] font-bold text-[#242424] sm:text-[14px]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showApply && <AdvancedApplyPopup onClose={() => setShowApply(false)} />}
    </div>
  );
};

export default Hero;
