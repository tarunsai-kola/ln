import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaArrowRight,
  FaBullseye,
  FaCheckCircle,
  FaChevronDown,
  FaEnvelope,
  FaPhone,
  FaUser,
  FaWhatsapp,
} from "react-icons/fa";
import { RiCloseLine } from "react-icons/ri";
import { IMAGE_HELPER } from "../shared/ImageHelper";
import "../pages/workshop/masterclass/masterclassTheme.css";
import { MarkerText } from "../pages/workshop/masterclass/MarkerText";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const PROGRAM_OPTIONS = [
  { value: "Artificial Intelligence", label: "Artificial Intelligence" },
  { value: "Data Structures and Algorithms", label: "Data Structures and Algorithms" },
  { value: "Full Stack Software Development", label: "Full Stack Software Development" },
  { value: "Machine Learning", label: "Machine Learning" },
  { value: "Data Science", label: "Data Science" },
  { value: "Cloud Computing", label: "Cloud Computing" },
  { value: "Cyber Security", label: "Cyber Security" },
  { value: "Data Analytics", label: "Data Analytics" },
  { value: "DevOps", label: "DevOps" },
  { value: "SQL", label: "SQL" },
  { value: "Digital Marketing", label: "Digital Marketing" },
  { value: "Human Resource", label: "Human Resource" },
  { value: "Finance", label: "Finance" },
  { value: "Business Analytics", label: "Business Analytics" },
  { value: "Stock Market", label: "Stock Market" },
  { value: "Graphics Designing", label: "Graphics Designing" },
  { value: "Psychology", label: "Psychology" },
  { value: "Medical Coding", label: "Medical Coding" },
];

const GOAL_OPTIONS = [
  { value: "Career Transition", label: "Career Transition" },
  { value: "Upskilling", label: "Upskilling" },
  { value: "Other", label: "Other" },
];

const HIGHLIGHTS = [
  {
    title: "Premium Curriculum",
    desc: "Crafted by Top 1% Engineers",
    accent: "#FF8A8A",
    chipBg: "rgba(255, 56, 56, 0.16)",
  },
  {
    title: "AI-First Approach",
    desc: "Build with GenAI & Modern Stacks",
    accent: "#7EE7D5",
    chipBg: "rgba(20, 184, 166, 0.18)",
  },
  {
    title: "Elite Network",
    desc: "Direct referrals to 500+ partners",
    accent: "#B8CFE7",
    chipBg: "rgba(184, 207, 231, 0.16)",
  },
];

// Custom scrollable select matching the masterclass input tokens
const CustomSelect = ({ label, icon, options, name, value, onChange, placeholder, openUp = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className={`relative ${isOpen ? "z-[1001]" : "z-[1]"}`} ref={dropdownRef}>
      <label className="mb-1.5 ml-0.5 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.11em] text-[#11395B]">
        {icon}
        <span>{label}</span>
      </label>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border-[1.5px] px-4 py-3 text-left transition ${
          isOpen
            ? "border-[#11395B] bg-white ring-4 ring-[#11395B]/10"
            : "border-[#D6DCEE] bg-[#F8FAFE] hover:border-[#B8CFE7] hover:bg-white"
        }`}
      >
        <span
          className={`truncate pr-3 text-[14px] font-semibold ${
            !value ? "text-[#707070]/80" : "text-[#070808]"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <FaChevronDown
          className={`h-3 w-3 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#FF3838]" : "text-[#707070]"
          }`}
        />
      </button>

      {isOpen && (
        <div
          className={`mc-popup-scroll absolute left-0 z-[1002] max-h-52 w-full overflow-y-auto rounded-2xl border border-[#D6DCEE] bg-white p-1.5 shadow-[0_18px_48px_-14px_rgba(17,57,91,0.28)] ${
            openUp ? "bottom-[calc(100%+6px)]" : "top-[calc(100%+6px)]"
          }`}
        >
          {options.map((opt) => {
            const isSelected = value === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange({ target: { name, value: opt.value } });
                  setIsOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[13.5px] transition ${
                  isSelected
                    ? "bg-[#FFF3F0] font-bold text-[#C92121]"
                    : "font-medium text-[#23201B] hover:bg-[#F4F7FF] hover:text-[#11395B]"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <FaCheckCircle className="h-3.5 w-3.5 shrink-0 text-[#FF3838]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

const AdvancedApplyPopup = ({ onClose, initialDomain = "", onSuccess, popupType = "apply" }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    currentRole: "",
    experience: "",
    goal: "",
    interestedDomain: initialDomain,
  });
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "number" && value !== "" && !/^\d+$/.test(value)) {
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API}/advance/register`, {
        ...formData,
        phone: formData.number,
        domain: formData.interestedDomain,
      });
      toast.success("Application submitted successfully!");
      setIsSuccess(true);
      if (onSuccess) onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div
      className="mc-root fixed inset-0 z-[9999] flex items-end justify-center bg-[#000F1B]/72 p-0 backdrop-blur-md md:items-center md:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-popup-title"
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[94vh] w-full max-w-[980px] flex-col overflow-hidden rounded-t-[28px] border border-[#D6DCEE]/60 bg-white shadow-[0_32px_90px_-20px_rgba(0,15,27,0.55)] md:flex-row md:rounded-[30px]"
      >
        {/* Mobile drag handle */}
        <div className="flex w-full justify-center bg-white pt-3 pb-1 md:hidden">
          <div className="h-1.5 w-12 rounded-full bg-[#D6DCEE]" />
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          title="Close"
          aria-label="Close application popup"
          className="absolute right-4 top-4 z-[200] flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D6DCEE] bg-[#F8FAFE] text-[#11395B] shadow-sm transition hover:border-[#000F1B] hover:bg-[#000F1B] hover:text-white md:right-5 md:top-5"
        >
          <RiCloseLine className="text-xl" />
        </button>

        {/* Left Column: Midnight Architectural Grid Panel */}
        <div className="mc-grid-dark relative hidden w-[40%] shrink-0 flex-col justify-between overflow-hidden p-7 text-white md:flex lg:p-8">
          <div className="relative z-10">
            {/* Logo inside crisp white pill */}
            <div className="inline-flex rounded-xl bg-white px-3 py-1.5 shadow-md">
              <img
                src={IMAGE_HELPER.LOGO}
                alt="AccenLearn"
                className="h-8 w-auto object-contain"
              />
            </div>

            <div className="mt-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#B8CFE7]">
                <span className="mc-live-dot h-2 w-2 rounded-full bg-[#FF3838]" />
                {popupType === "brochure" ? "Syllabus Access" : "Cohort Admissions"}
              </span>

              <h2 className="mt-3.5 text-[28px] font-extrabold leading-[1.12] tracking-[-0.03em] text-white lg:text-[32px]">
                Accelerate Your Tech{" "}
                <MarkerText variant="underline" color="#FF3838">
                  Career.
                </MarkerText>
              </h2>

              <p className="mt-3 text-[13.5px] leading-relaxed text-[#D6DCEE]">
                Join the upskilling ecosystem designed for modern tech, management, and healthcare learners.
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-sm"
                >
                  <span
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: item.chipBg, color: item.accent }}
                  >
                    <FaCheckCircle className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[13.5px] font-extrabold text-white">{item.title}</p>
                    <p className="text-[11.5px] text-[#B8CFE7]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-5 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#D6DCEE]">
              <span className="rounded-full bg-white/10 px-3 py-1">24 Programs</span>
              <span className="rounded-full bg-white/10 px-3 py-1">Tech · Mgmt · Health</span>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Form Panel */}
        <div className="flex min-h-0 w-full flex-1 flex-col bg-white md:w-[60%]">
          {isSuccess ? (
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-14 text-center sm:px-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ECF7F5] text-[#0B4045] shadow-sm">
                <FaCheckCircle className="text-3xl" />
              </div>
              <span className="mt-5 inline-block rounded-full bg-[#EEF5FF] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#11395B]">
                Received
              </span>
              <h3 className="mt-3 text-[28px] font-extrabold tracking-[-0.025em] text-[#000000]">
                Successfully Sent!
              </h3>
              <p className="mt-2.5 max-w-sm text-[14.5px] leading-relaxed text-[#535353]">
                Thank you for your application. Our team will review your details and connect with you shortly.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mc-btn-primary mt-7 inline-flex cursor-pointer items-center justify-center px-10 py-3.5 text-[15px]"
              >
                Done
              </button>
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col">
              {/* Header */}
              <div className="shrink-0 border-b border-[#EEF2F9] px-6 pt-5 pb-4 pr-14 md:px-8 md:pt-7 md:pb-4 md:pr-16">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FF3838]">
                  {popupType === "brochure" ? "Free Brochure" : "Quick Enrollment"}
                </span>
                <h3
                  id="apply-popup-title"
                  className="mt-1 text-[23px] font-extrabold tracking-[-0.025em] text-[#000000] md:text-[26px]"
                >
                  {popupType === "brochure" ? "Download Curriculum" : "Program Application"}
                </h3>
                <p className="mt-0.5 text-[13.5px] text-[#535353]">
                  {popupType === "brochure"
                    ? "Complete the details to access the complete syllabus."
                    : "Complete the steps below to secure your spot."}
                </p>
              </div>

              {/* Form Body */}
              <form
                id="advanced-apply-form"
                onSubmit={handleFormSubmit}
                className="mc-popup-scroll flex-1 space-y-4 overflow-y-auto px-6 py-5 md:px-8 md:py-5"
              >
                {/* Name & Mobile Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="apply-name"
                      className="mb-1.5 ml-0.5 block text-[11px] font-extrabold uppercase tracking-[0.11em] text-[#11395B]"
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <FaUser className="pointer-events-none absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#707070]" />
                      <input
                        id="apply-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Rahul Sharma"
                        className="w-full rounded-2xl border-[1.5px] border-[#D6DCEE] bg-[#F8FAFE] py-3 pl-10 pr-4 text-[14px] font-semibold text-[#070808] placeholder-[#707070]/75 outline-none transition focus:border-[#11395B] focus:bg-white focus:ring-4 focus:ring-[#11395B]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="apply-number"
                      className="mb-1.5 ml-0.5 block text-[11px] font-extrabold uppercase tracking-[0.11em] text-[#11395B]"
                    >
                      Mobile Number
                    </label>
                    <div className="relative">
                      <FaPhone className="pointer-events-none absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#707070]" />
                      <input
                        id="apply-number"
                        type="tel"
                        inputMode="numeric"
                        maxLength={15}
                        name="number"
                        value={formData.number}
                        onChange={handleInputChange}
                        required
                        placeholder="10-digit number"
                        className="w-full rounded-2xl border-[1.5px] border-[#D6DCEE] bg-[#F8FAFE] py-3 pl-10 pr-4 text-[14px] font-semibold text-[#070808] placeholder-[#707070]/75 outline-none transition focus:border-[#11395B] focus:bg-white focus:ring-4 focus:ring-[#11395B]/10"
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="apply-email"
                    className="mb-1.5 ml-0.5 block text-[11px] font-extrabold uppercase tracking-[0.11em] text-[#11395B]"
                  >
                    Work / Personal Email
                  </label>
                  <div className="relative">
                    <FaEnvelope className="pointer-events-none absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#707070]" />
                    <input
                      id="apply-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="rahul.sharma@example.com"
                      className="w-full rounded-2xl border-[1.5px] border-[#D6DCEE] bg-[#F8FAFE] py-3 pl-10 pr-4 text-[14px] font-semibold text-[#070808] placeholder-[#707070]/75 outline-none transition focus:border-[#11395B] focus:bg-white focus:ring-4 focus:ring-[#11395B]/10"
                    />
                  </div>
                </div>

                {/* Target Program & Primary Goal */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <CustomSelect
                    label="Target Program"
                    icon={<FaBullseye className="h-3 w-3 text-[#FF3838]" />}
                    name="interestedDomain"
                    value={formData.interestedDomain}
                    onChange={handleInputChange}
                    placeholder="Select learning path"
                    options={PROGRAM_OPTIONS}
                    openUp
                  />

                  <CustomSelect
                    label="Primary Goal"
                    icon={<FaCheckCircle className="h-3 w-3 text-[#0B4045]" />}
                    name="goal"
                    value={formData.goal}
                    onChange={handleInputChange}
                    placeholder="Select your goal"
                    options={GOAL_OPTIONS}
                    openUp
                  />
                </div>

                {/* Authorization Checkbox */}
                <div className="rounded-2xl border border-[#EEF2F9] bg-[#F8FAFE] px-4 py-3">
                  <label
                    htmlFor="authorize_popup"
                    className="flex cursor-pointer items-start gap-3 text-[11.5px] leading-relaxed text-[#535353]"
                  >
                    <input
                      type="checkbox"
                      id="authorize_popup"
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#B8CFE7] accent-[#FF3838]"
                    />
                    <span>
                      I authorise <strong className="font-bold text-[#11395B]">Accenlearn</strong> &amp; its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call. This will override DND/NDNC.
                    </span>
                  </label>
                </div>

                {/* Quick WhatsApp reassurance line to keep spacing balanced */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-0.5 pt-0.5 text-[12px] text-[#707070]">
                  <span>No spam · Callback from our admissions team.</span>
                  <a
                    href="https://wa.me/919344322482"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-[#11395B] transition hover:text-[#FF3838]"
                  >
                    <FaWhatsapp className="h-3.5 w-3.5 text-[#16A34A]" />
                    Prefer WhatsApp?
                  </a>
                </div>
              </form>

              {/* Footer Actions */}
              <div className="flex shrink-0 items-center gap-3 border-t border-[#EEF2F9] bg-white px-6 py-4 md:px-8 md:py-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="mc-btn-secondary hidden flex-1 cursor-pointer py-3.5 text-[14px] md:inline-flex md:items-center md:justify-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="advanced-apply-form"
                  disabled={loading}
                  className="mc-btn-primary inline-flex flex-[2] cursor-pointer items-center justify-center gap-2 py-3.5 text-[15px] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {loading
                      ? "Submitting..."
                      : popupType === "brochure"
                        ? "Get Brochure"
                        : "Apply Now"}
                  </span>
                  {!loading && <FaArrowRight className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .mc-popup-scroll::-webkit-scrollbar { width: 4px; }
        .mc-popup-scroll::-webkit-scrollbar-track { background: transparent; }
        .mc-popup-scroll::-webkit-scrollbar-thumb { background: #d6dcee; border-radius: 9999px; }
        .mc-popup-scroll::-webkit-scrollbar-thumb:hover { background: #b8cfe7; }
      `}</style>
    </div>,
    document.body
  );
};

export default AdvancedApplyPopup;
