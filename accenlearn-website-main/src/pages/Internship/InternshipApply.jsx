import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { FaUser, FaPhone, FaCalendarAlt, FaCheckCircle, FaArrowRight } from "react-icons/fa";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const DURATION_OPTIONS = ["15 Days", "30 Days", "2-3 Months"];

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
      toast.error(error.response?.data?.message || "Failed to submit internship form");
    } finally {
      setLoading(false);
    }
  };

  // Slider progress percentage across [0, 1, 2]
  const progressPercent = (durationIndex / (DURATION_OPTIONS.length - 1)) * 100;

  return (
    <div
      className="min-h-screen w-full pt-32 sm:pt-36 pb-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: "#6F4E37" }} // 60% Major: Mocha Brown
    >
      {/* Subtle 10% Pale Lavender ambient accents on Mocha Brown canvas */}
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ backgroundColor: "#E6E0F0" }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ backgroundColor: "#E5E4E2" }}
      />

      <div className="w-full max-w-2xl relative z-10">
        {/* Top Tag Pill - 10% Pale Lavender */}
        <div className="flex justify-center mb-6">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest shadow-md"
            style={{ backgroundColor: "#E6E0F0", color: "#4A3222" }}
          >
            Accenlearn Internship Program
          </span>
        </div>

        {/* Heading on 60% Mocha Brown */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-2">
            Apply for Internship
          </h1>
          <p className="text-sm sm:text-base font-medium" style={{ color: "#E5E4E2" }}>
            Choose your preferred duration (15 days, 30 days, or 2-3 months) and submit your details.
          </p>
        </div>

        {/* 30% Secondary Surface Card: Platinum Silver (#E5E4E2) */}
        <div
          className="rounded-[28px] p-6 sm:p-10 shadow-2xl border"
          style={{
            backgroundColor: "#E5E4E2",
            borderColor: "rgba(111, 78, 55, 0.25)",
          }}
        >
          {submittedData ? (
            <div className="text-center py-6 space-y-5">
              <div
                className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center shadow-md"
                style={{ backgroundColor: "#E6E0F0", color: "#6F4E37" }}
              >
                <FaCheckCircle size={32} />
              </div>

              <div>
                <h2 className="text-2xl font-black mb-1" style={{ color: "#3B2618" }}>
                  Thank You, {submittedData.name}!
                </h2>
                <p className="text-sm font-medium" style={{ color: "#5C402D" }}>
                  Your inquiry for the{" "}
                  <span
                    className="font-bold px-2 py-0.5 rounded-md"
                    style={{ backgroundColor: "#E6E0F0", color: "#3B2618" }}
                  >
                    {submittedData.days}
                  </span>{" "}
                  internship has been received. Our team will reach out at{" "}
                  <strong>{submittedData.number}</strong>.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSubmittedData(null)}
                className="px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-md hover:opacity-95 cursor-pointer"
                style={{ backgroundColor: "#6F4E37", color: "#FFFFFF" }}
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div className="space-y-2">
                <label
                  htmlFor="internship-name"
                  className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-2"
                  style={{ color: "#4A3222" }}
                >
                  <FaUser style={{ color: "#6F4E37" }} /> Full Name
                </label>
                <input
                  id="internship-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3.5 rounded-xl text-sm font-semibold outline-none transition-all border focus:ring-2"
                  style={{
                    backgroundColor: "#F7F6F5",
                    color: "#2D1E14",
                    borderColor: "rgba(111, 78, 55, 0.25)",
                  }}
                />
              </div>

              {/* Phone Number Input */}
              <div className="space-y-2">
                <label
                  htmlFor="internship-number"
                  className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-2"
                  style={{ color: "#4A3222" }}
                >
                  <FaPhone style={{ color: "#6F4E37" }} /> Phone Number
                </label>
                <input
                  id="internship-number"
                  type="tel"
                  required
                  maxLength={15}
                  value={number}
                  onChange={handleNumberChange}
                  placeholder="Enter your 10-digit phone number"
                  className="w-full px-4 py-3.5 rounded-xl text-sm font-semibold outline-none transition-all border focus:ring-2"
                  style={{
                    backgroundColor: "#F7F6F5",
                    color: "#2D1E14",
                    borderColor: "rgba(111, 78, 55, 0.25)",
                  }}
                />
              </div>

              {/* Number of Days Internship - Sliding Bar (15 Days, 30 Days, 2-3 Months) */}
              <div
                className="rounded-2xl p-5 space-y-4 border"
                style={{
                  backgroundColor: "#EFECE9",
                  borderColor: "rgba(111, 78, 55, 0.2)",
                }}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <label
                    htmlFor="internship-days-slider"
                    className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-2"
                    style={{ color: "#4A3222" }}
                  >
                    <FaCalendarAlt style={{ color: "#6F4E37" }} /> Internship Duration
                  </label>
                  {/* 10% Pale Lavender active badge */}
                  <span
                    className="px-3.5 py-1 rounded-full text-xs font-black tracking-wide shadow-sm border"
                    style={{
                      backgroundColor: "#E6E0F0",
                      color: "#3B2618",
                      borderColor: "rgba(111, 78, 55, 0.2)",
                    }}
                  >
                    {selectedDuration}
                  </span>
                </div>

                {/* Sliding Bar */}
                <div className="pt-2 pb-1">
                  <input
                    id="internship-days-slider"
                    type="range"
                    min={0}
                    max={DURATION_OPTIONS.length - 1}
                    step={1}
                    value={durationIndex}
                    onChange={(e) => setDurationIndex(Number(e.target.value))}
                    className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-[#6F4E37]"
                    style={{
                      background: `linear-gradient(to right, #6F4E37 0%, #6F4E37 ${progressPercent}%, #E6E0F0 ${progressPercent}%, #E6E0F0 100%)`,
                    }}
                  />
                </div>

                {/* 15 Days, 30 Days, 2-3 Months Quick Clickable Stops */}
                <div className="grid grid-cols-3 gap-2.5">
                  {DURATION_OPTIONS.map((opt, idx) => {
                    const isSelected = durationIndex === idx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDurationIndex(idx)}
                        className="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer border shadow-sm"
                        style={
                          isSelected
                            ? {
                                backgroundColor: "#E6E0F0", // 10% Pale Lavender highlight
                                color: "#3B2618",
                                borderColor: "#6F4E37",
                              }
                            : {
                                backgroundColor: "#FFFFFF",
                                color: "#5C402D",
                                borderColor: "rgba(111, 78, 55, 0.2)",
                              }
                        }
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Enter / Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 hover:opacity-95 active:scale-[0.99]"
                style={{
                  backgroundColor: "#6F4E37", // Major Mocha Brown button
                  color: "#E6E0F0", // Pale Lavender crisp text
                }}
              >
                {loading ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <span>Enter</span>
                    <FaArrowRight size={14} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default InternshipApply;
