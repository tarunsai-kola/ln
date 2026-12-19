import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaCheckCircle,
  FaPhone,
  FaUser,
  FaWhatsapp,
} from "react-icons/fa";
import "../workshop/masterclass/masterclassTheme.css";
import { MarkerText, SectionPill } from "../workshop/masterclass/MarkerText";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const DURATION_OPTIONS = ["15 Days", "30 Days", "2-3 Months"];

const DURATION_META = [
  {
    label: "15 Days",
    tag: "Short Sprint",
    desc: "Fast, focused exposure for students fitting an internship into a semester break.",
    bg: "#ECF3F7",
    pill: "#DCE8F3",
    pillText: "#1D4463",
  },
  {
    label: "30 Days",
    tag: "Most Popular",
    desc: "Balanced one-month schedule combining guided learning and practical tasks.",
    bg: "#FFF7F0",
    pill: "#FFE5D1",
    pillText: "#8C3D00",
  },
  {
    label: "2-3 Months",
    tag: "Extended Track",
    desc: "Longer timeline built for deeper hands-on practice and project continuity.",
    bg: "#ECF7F5",
    pill: "#D4EAE6",
    pillText: "#0B4045",
  },
];

const NEXT_STEPS = [
  {
    num: "01",
    title: "Submit Your Details",
    desc: "Share your name, phone number, and preferred duration — 15 Days, 30 Days, or 2-3 Months.",
  },
  {
    num: "02",
    title: "Team Callback",
    desc: "Our team reaches out on the phone number you provide to walk you through available options.",
  },
  {
    num: "03",
    title: "Choose Your Track",
    desc: "Pick the Tech, Management, or Healthcare internship pathway that fits your schedule and goals.",
  },
];

const InternshipApply = () => {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [durationIndex, setDurationIndex] = useState(1); // Default: "30 Days"
  const [loading, setLoading] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const selectedDuration = DURATION_OPTIONS[durationIndex];

  const handleNumberChange = (e) => {
    const val = e.target.value;
    if (val === "" || /^\d+$/.test(val)) {
      setNumber(val);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedNumber = number.trim();

    if (!trimmedName) {
      toast.error("Please enter your name");
      return;
    }
    if (!/^\d{10,15}$/.test(trimmedNumber)) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API}/api/internship/apply`, {
        name: trimmedName,
        number: trimmedNumber,
        days: selectedDuration,
      });

      if (response.data?.success) {
        toast.success("Internship inquiry submitted!");
        setSubmittedData({
          name: trimmedName,
          number: trimmedNumber,
          days: selectedDuration,
        });
        setName("");
        setNumber("");
        setDurationIndex(1);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to submit internship form"
      );
    } finally {
      setLoading(false);
    }
  };

  // Slider progress percentage across [0, 1, 2]
  const progressPercent = (durationIndex / (DURATION_OPTIONS.length - 1)) * 100;

  return (
    <div className="mc-root min-h-screen w-full antialiased selection:bg-[#FF3838]/15 selection:text-[#000F1B]">
      {/* Scoped range slider styling for consistent cross-browser polish */}
      <style>{`
        .mc-range {
          -webkit-appearance: none;
          appearance: none;
          height: 10px;
          border-radius: 9999px;
          outline: none;
        }
        .mc-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 9999px;
          background: #ff3838;
          border: 3px solid #ffffff;
          box-shadow: 0 4px 14px rgba(255, 56, 56, 0.42), 0 0 0 1px rgba(17, 57, 91, 0.1);
          cursor: pointer;
          transition: transform 160ms ease, box-shadow 160ms ease;
        }
        .mc-range::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 18px rgba(255, 56, 56, 0.55), 0 0 0 1px rgba(17, 57, 91, 0.14);
        }
        .mc-range::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 9999px;
          background: #ff3838;
          border: 3px solid #ffffff;
          box-shadow: 0 4px 14px rgba(255, 56, 56, 0.42), 0 0 0 1px rgba(17, 57, 91, 0.1);
          cursor: pointer;
          transition: transform 160ms ease, box-shadow 160ms ease;
        }
        .mc-range::-moz-range-thumb:hover {
          transform: scale(1.1);
        }
      `}</style>

      {/* Hero + Application Form Section */}
      <section className="mc-grid-light mc-grain relative overflow-hidden pt-[110px] pb-16 md:pt-[132px] md:pb-24">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />

        <div className="mc-container relative z-10">
          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-[13px] font-semibold text-[#707070]">
            <Link to="/" className="transition hover:text-[#000000]">
              Home
            </Link>
            <span>/</span>
            <span className="font-bold text-[#11395B]">Internship Apply</span>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Intro + Interactive Duration Guide */}
            <div className="lg:col-span-5">
              <SectionPill tone="blush">
                <span className="mc-live-dot h-2 w-2 rounded-full bg-[#FF3838]" />
                AccenLearn Internship Program
              </SectionPill>

              <h1 className="mt-5 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#000000] sm:text-[46px] lg:text-[52px]">
                Apply for your{" "}
                <MarkerText variant="underline" color="#FF3838">
                  internship
                </MarkerText>
              </h1>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#535353] sm:text-[17px]">
                Choose your preferred duration (15 days, 30 days, or 2-3 months) and submit your details. Our team will reach out directly to guide you through the next steps.
              </p>

              {/* Clickable Pastel Duration Cards synced with slider */}
              <div className="mt-8 space-y-3.5">
                {DURATION_META.map((item, idx) => {
                  const isActive = durationIndex === idx;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setDurationIndex(idx);
                        if (submittedData) setSubmittedData(null);
                      }}
                      className={`w-full cursor-pointer rounded-[22px] border-2 p-5 text-left transition duration-200 hover:-translate-y-0.5 ${
                        isActive
                          ? "border-[#000F1B] shadow-[0_14px_30px_-18px_rgba(0,15,27,0.35)]"
                          : "border-white shadow-[0_10px_26px_-20px_rgba(17,57,91,0.2)]"
                      }`}
                      style={{ backgroundColor: item.bg }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[19px] font-extrabold tracking-[-0.02em] text-[#11395B]">
                          {item.label}
                        </span>
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider"
                          style={{
                            backgroundColor: isActive ? "#000F1B" : item.pill,
                            color: isActive ? "#FFFFFF" : item.pillText,
                          }}
                        >
                          {isActive && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FF3838]" />
                          )}
                          {isActive ? "Selected" : item.tag}
                        </span>
                      </div>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#23201B]/85">
                        {item.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Framed Application Card */}
            <div className="lg:col-span-7">
              <div className="mc-halo-card rounded-[28px] bg-white p-6 sm:p-9 lg:rounded-[36px] lg:p-11">
                {submittedData ? (
                  <div className="py-6 text-center sm:py-10">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ECF7F5] text-[#0B4045] shadow-sm">
                      <FaCheckCircle size={30} />
                    </div>

                    <div className="mt-5">
                      <SectionPill tone="ice">Inquiry Received</SectionPill>
                      <h2 className="mt-4 text-[28px] font-extrabold tracking-[-0.025em] text-[#000000] sm:text-[34px]">
                        Thank You, {submittedData.name}!
                      </h2>
                      <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-[#535353] sm:text-[16px]">
                        Your inquiry for the{" "}
                        <strong className="font-bold text-[#11395B]">
                          {submittedData.days}
                        </strong>{" "}
                        internship has been received. Our team will reach out at{" "}
                        <strong className="font-bold text-[#11395B]">
                          {submittedData.number}
                        </strong>
                        .
                      </p>
                    </div>

                    {/* Submitted Summary */}
                    <div className="mx-auto mt-7 grid max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-[#D6DCEE] bg-[#F8FAFE] p-4 text-left">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#707070]">
                          Selected Duration
                        </div>
                        <div className="mt-1 text-[17px] font-extrabold text-[#11395B]">
                          {submittedData.days}
                        </div>
                      </div>
                      <div className="rounded-2xl border border-[#D6DCEE] bg-[#F8FAFE] p-4 text-left">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#707070]">
                          Phone Number
                        </div>
                        <div className="mc-mono mt-1 text-[16px] font-bold text-[#11395B]">
                          {submittedData.number}
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => setSubmittedData(null)}
                        className="mc-btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-2 px-8 py-3.5 text-[15px] sm:w-auto"
                      >
                        Submit Another Inquiry
                      </button>
                      <Link
                        to="/"
                        className="mc-btn-secondary inline-flex w-full items-center justify-center gap-2 px-8 py-3.5 text-[15px] sm:w-auto"
                      >
                        Back to Home
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Form Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF2F9] pb-5">
                      <div>
                        <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#FF3838]">
                          Quick Inquiry Form
                        </span>
                        <h2 className="mt-1 text-[24px] font-extrabold tracking-[-0.025em] text-[#000000] sm:text-[28px]">
                          Reserve your callback
                        </h2>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#000F1B] px-4 py-1.5 text-[12px] font-bold text-white">
                        <span className="h-2 w-2 rounded-full bg-[#FF3838]" />
                        {selectedDuration}
                      </span>
                    </div>

                    {/* Full Name */}
                    <div className="space-y-2">
                      <label
                        htmlFor="internship-name"
                        className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#11395B]"
                      >
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#EEF5FF] text-[#11395B]">
                          <FaUser size={11} />
                        </span>
                        Full Name
                      </label>
                      <input
                        id="internship-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-2xl border-[1.5px] border-[#D6DCEE] bg-[#F8FAFE] px-4 py-3.5 text-[15px] font-semibold text-[#070808] placeholder-[#707070]/70 outline-none transition focus:border-[#11395B] focus:bg-white focus:ring-4 focus:ring-[#11395B]/10"
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-2">
                      <label
                        htmlFor="internship-number"
                        className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#11395B]"
                      >
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#EEF5FF] text-[#11395B]">
                          <FaPhone size={11} />
                        </span>
                        Phone Number
                      </label>
                      <input
                        id="internship-number"
                        type="tel"
                        required
                        maxLength={15}
                        inputMode="numeric"
                        value={number}
                        onChange={handleNumberChange}
                        placeholder="Enter your 10-digit phone number"
                        className="w-full rounded-2xl border-[1.5px] border-[#D6DCEE] bg-[#F8FAFE] px-4 py-3.5 text-[15px] font-semibold text-[#070808] placeholder-[#707070]/70 outline-none transition focus:border-[#11395B] focus:bg-white focus:ring-4 focus:ring-[#11395B]/10"
                      />
                    </div>

                    {/* Internship Duration Slider + Quick Stops */}
                    <div className="space-y-4 rounded-[24px] border border-[#FFE5D1] bg-[#FFF7F0] p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor="internship-days-slider"
                          className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#11395B]"
                        >
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white text-[#FF3838] shadow-sm">
                            <FaCalendarAlt size={11} />
                          </span>
                          Internship Duration
                        </label>
                        <span className="rounded-full border border-[#FFD1B0] bg-white px-3.5 py-1 text-[12px] font-extrabold tracking-wide text-[#000F1B] shadow-sm">
                          {selectedDuration}
                        </span>
                      </div>

                      {/* Range Slider */}
                      <div className="pt-2 pb-1">
                        <input
                          id="internship-days-slider"
                          type="range"
                          min={0}
                          max={DURATION_OPTIONS.length - 1}
                          step={1}
                          value={durationIndex}
                          onChange={(e) =>
                            setDurationIndex(Number(e.target.value))
                          }
                          aria-label="Internship duration"
                          className="mc-range w-full cursor-pointer"
                          style={{
                            background: `linear-gradient(to right, #FF3838 0%, #FF3838 ${progressPercent}%, #FFE2CC ${progressPercent}%, #FFE2CC 100%)`,
                          }}
                        />
                      </div>

                      {/* Quick Clickable Stops (stacked cleanly on narrow phones) */}
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {DURATION_OPTIONS.map((opt, idx) => {
                          const isSelected = durationIndex === idx;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setDurationIndex(idx)}
                              className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-3 text-[14px] font-extrabold transition ${
                                isSelected
                                  ? "border-[#000F1B] bg-[#000F1B] text-white shadow-md"
                                  : "border-[#F1D8C5] bg-white text-[#23201B] hover:border-[#FF3838]/60 hover:text-[#11395B]"
                              }`}
                            >
                              {isSelected && (
                                <span className="h-1.5 w-1.5 rounded-full bg-[#FF3838]" />
                              )}
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="mc-btn-primary flex w-full cursor-pointer items-center justify-center gap-2.5 px-8 py-4 text-[16px] disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {loading ? (
                        <span>Submitting...</span>
                      ) : (
                        <>
                          <span>Submit Application</span>
                          <FaArrowRight size={14} />
                        </>
                      )}
                    </button>

                    <div className="flex flex-col items-center justify-between gap-2 pt-1 text-[13px] text-[#707070] sm:flex-row">
                      <span>Our team will contact you on your phone number.</span>
                      <a
                        href="https://wa.me/919344322482"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-bold text-[#11395B] transition hover:text-[#FF3838]"
                      >
                        <FaWhatsapp className="h-4 w-4 text-[#16A34A]" />
                        Prefer WhatsApp?
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Midnight What Happens Next Strip */}
      <section className="mc-grid-dark relative overflow-hidden py-16 text-white sm:py-20">
        <div className="mc-container">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#B8CFE7]">
              How It Works
            </span>
            <h2 className="mt-4 text-[28px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[38px]">
              What happens after you apply?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {NEXT_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-[24px] border border-white/12 bg-white/[0.05] p-7 backdrop-blur-sm"
              >
                <span className="mc-mono inline-flex rounded-full bg-[#FF3838]/18 px-3 py-1 text-[12px] font-bold text-[#FF8A8A]">
                  STEP {step.num}
                </span>
                <h3 className="mt-4 text-[21px] font-extrabold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#D6DCEE]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Warm Peach Help / Explore Strip */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mc-container">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-[#FFE5D1] bg-[#FFF7F0] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#FF3838]">
                Need Help Choosing?
              </span>
              <h2 className="mt-2 text-[24px] font-extrabold tracking-[-0.025em] text-[#000000] sm:text-[30px]">
                Explore our programs or message us directly
              </h2>
              <p className="mt-2 text-[15px] text-[#535353]">
                Not sure whether 15 Days, 30 Days, or 2-3 Months fits best? Compare our Tech, Management, and Healthcare tracks or reach out on WhatsApp.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="https://wa.me/919344322482"
                target="_blank"
                rel="noopener noreferrer"
                className="mc-btn-dark inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[14.5px]"
              >
                <FaWhatsapp className="h-4 w-4 text-[#4ADE80]" />
                Chat on WhatsApp
              </a>
              <Link
                to="/#programs"
                className="mc-btn-secondary inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[14.5px]"
              >
                Browse Programs
                <FaArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InternshipApply;
