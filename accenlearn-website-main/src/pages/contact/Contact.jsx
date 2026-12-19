import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheckCircle,
  FaExclamationCircle,
  FaPaperPlane,
  FaSpinner,
  FaWhatsapp,
} from "react-icons/fa";
import { CONTACT_INFO, SOCIAL_ITEMS } from "../../shared/data";
import { trackEvent } from "../../utils/analytics";
import "../workshop/masterclass/masterclassTheme.css";
import { MarkerText, SectionPill } from "../workshop/masterclass/MarkerText";

const CONTACT_STYLES = {
  phone: {
    label: "Call Us",
    bg: "#ECF3F7",
    iconBg: "#DCE8F3",
    iconColor: "#1D4463",
    hrefPrefix: "tel:",
  },
  email: {
    label: "Email Us",
    bg: "#FFF7F0",
    iconBg: "#FFE5D1",
    iconColor: "#8C3D00",
    hrefPrefix: "mailto:",
  },
};

const QUICK_PATHS = [
  {
    badge: "24 PROGRAMS",
    title: "Explore Our Courses",
    desc: "Compare Tech / IT, Management, and Healthcare cohorts with flexible learning tiers.",
    to: "/#programs",
    cta: "Browse Programs",
  },
  {
    badge: "15D · 30D · 2-3M",
    title: "Apply for Internship",
    desc: "Pick your preferred duration and submit a quick callback request in under 30 seconds.",
    to: "/internship-apply",
    cta: "Apply Now",
  },
  {
    badge: "EXPERT TEAM",
    title: "Meet Our Mentors",
    desc: "See the practitioners, engineers, and professors guiding learners across AccenLearn.",
    to: "/mentor",
    cta: "View Mentors",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [status, setStatus] = useState("IDLE");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("SUBMITTING");
    setErrorMessage("");
    trackEvent("Contact", "Submit", "Contact Form via Web3Forms");

    const accessKey =
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
      "e1d57508-7ec7-4dac-853f-9113fb8293f3";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          from_name: "Accenlearn Website Contact Form",
        }),
      });

      const result = await response.json();

      if (response.status === 200 && result.success) {
        setStatus("SUCCESS");
        trackEvent("Contact", "Success", "Contact Form via Web3Forms");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "General Inquiry",
          message: "",
        });
      } else {
        setStatus("ERROR");
        trackEvent("Contact", "Error", "Contact Form via Web3Forms");
        setErrorMessage(
          result.message || "Failed to send message. Please try again."
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("ERROR");
      trackEvent("Contact", "NetworkError", "Contact Form via Web3Forms");
      setErrorMessage(
        "Network error occurred. Please check your internet connection or try again later."
      );
    }
  };

  return (
    <div className="mc-root min-h-screen w-full antialiased selection:bg-[#FF3838]/15 selection:text-[#000F1B]">
      {/* Hero + Contact Grid */}
      <section className="mc-grid-light mc-grain relative overflow-hidden pt-[110px] pb-16 md:pt-[132px] md:pb-24">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />

        <div className="mc-container relative z-10">
          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-[13px] font-semibold text-[#707070]">
            <Link to="/" className="transition hover:text-[#000000]">
              Home
            </Link>
            <span>/</span>
            <span className="font-bold text-[#11395B]">Contact</span>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Intro + Direct Contact Pastel Tiles + Socials */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <SectionPill tone="blush">
                  <span className="mc-live-dot h-2 w-2 rounded-full bg-[#FF3838]" />
                  Get In Touch
                </SectionPill>

                <h1 className="mt-5 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#000000] sm:text-[46px] lg:text-[52px]">
                  Let&apos;s Start a{" "}
                  <MarkerText variant="underline" color="#FF3838">
                    Conversation
                  </MarkerText>
                </h1>

                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#535353] sm:text-[17px]">
                  We&apos;re here to help and answer any question you might have. We look forward to hearing from you.
                </p>
              </div>

              {/* Direct Contact Cards */}
              <div className="space-y-3.5">
                {CONTACT_INFO.map((item) => {
                  const cfg = CONTACT_STYLES[item.type] || {
                    label: item.type,
                    bg: "#ECF3F7",
                    iconBg: "#DCE8F3",
                    iconColor: "#1D4463",
                    hrefPrefix: "",
                  };
                  const href =
                    item.type === "phone"
                      ? `tel:${item.value.replace(/\s+/g, "")}`
                      : `${cfg.hrefPrefix}${item.value}`;
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.id}
                      href={href}
                      className="mc-contact-tile flex items-center gap-4 rounded-[22px] border-2 border-white p-5 shadow-[0_12px_28px_-18px_rgba(17,57,91,0.2)]"
                      style={{ backgroundColor: cfg.bg }}
                    >
                      <span
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                        style={{
                          backgroundColor: cfg.iconBg,
                          color: cfg.iconColor,
                        }}
                      >
                        <Icon size={18} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#707070]">
                          {cfg.label}
                        </p>
                        <p className="mt-0.5 truncate text-[16px] font-extrabold text-[#11395B]">
                          {item.value}
                        </p>
                      </div>
                      <FaArrowRight className="h-3.5 w-3.5 shrink-0 text-[#11395B]/50" />
                    </a>
                  );
                })}

                {/* WhatsApp Direct Tile */}
                <a
                  href="https://wa.me/919344322482"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mc-contact-tile flex items-center gap-4 rounded-[22px] border-2 border-white bg-[#ECF7F5] p-5 shadow-[0_12px_28px_-18px_rgba(11,64,69,0.22)]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D4EAE6] text-[#0B4045]">
                    <FaWhatsapp size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#707070]">
                      WhatsApp
                    </p>
                    <p className="mt-0.5 text-[16px] font-extrabold text-[#0B4045]">
                      Chat with us directly
                    </p>
                  </div>
                  <FaArrowRight className="h-3.5 w-3.5 shrink-0 text-[#0B4045]/50" />
                </a>
              </div>

              {/* Follow Us Card */}
              <div className="mc-soft-card rounded-[24px] bg-white p-6">
                <h2 className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#11395B]">
                  Follow Us
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SOCIAL_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.id}
                        href={item.link || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.name}
                        className="mc-contact-social flex items-center gap-3 rounded-2xl px-4 py-3 text-[14px] font-bold"
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.name}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form Card */}
            <div className="lg:col-span-7">
              <div className="mc-halo-card rounded-[28px] bg-white p-6 sm:p-9 lg:rounded-[36px] lg:p-11">
                {status === "SUCCESS" ? (
                  <div className="rounded-[24px] border border-[#CBE6E1] bg-[#ECF7F5] px-6 py-14 text-center sm:px-10">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#0B4045] shadow-sm">
                      <FaCheckCircle size={32} />
                    </div>
                    <h2 className="mt-5 text-[28px] font-extrabold tracking-[-0.025em] text-[#000000] sm:text-[34px]">
                      Message Sent!
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#23201B]/85">
                      Thank you for contacting us. We have received your inquiry and will respond to you shortly.
                    </p>
                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => setStatus("IDLE")}
                        className="mc-btn-primary inline-flex w-full cursor-pointer items-center justify-center px-8 py-3.5 text-[15px] sm:w-auto"
                      >
                        Send Another Message
                      </button>
                      <Link
                        to="/"
                        className="mc-btn-secondary inline-flex w-full items-center justify-center px-8 py-3.5 text-[15px] sm:w-auto"
                      >
                        Back to Home
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF2F9] pb-5">
                      <div>
                        <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#FF3838]">
                          Send Us a Message
                        </span>
                        <h2 className="mt-1 text-[24px] font-extrabold tracking-[-0.025em] text-[#000000] sm:text-[28px]">
                          How can we help?
                        </h2>
                        <p className="mt-1.5 text-[14px] text-[#535353]">
                          Fill out the form below and our team will get back to you within 24 hours.
                        </p>
                      </div>
                    </div>

                    {status === "ERROR" && (
                      <div className="flex items-start gap-3 rounded-2xl border border-[#FFD1C9] bg-[#FFF3F0] p-4 text-[14px] text-[#C92121]">
                        <FaExclamationCircle className="mt-0.5 shrink-0 text-lg" />
                        <div>
                          <p className="font-extrabold">Unable to Send Message</p>
                          <p className="mt-0.5 font-medium">{errorMessage}</p>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="name"
                          className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#11395B]"
                        >
                          Full Name <span className="text-[#FF3838]">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          placeholder="e.g. John Carter"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full rounded-2xl border-[1.5px] border-[#D6DCEE] bg-[#F8FAFE] px-4 py-3.5 text-[14.5px] font-semibold text-[#070808] placeholder-[#707070]/70 outline-none transition focus:border-[#11395B] focus:bg-white focus:ring-4 focus:ring-[#11395B]/10"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#11395B]"
                        >
                          Email Address <span className="text-[#FF3838]">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full rounded-2xl border-[1.5px] border-[#D6DCEE] bg-[#F8FAFE] px-4 py-3.5 text-[14.5px] font-semibold text-[#070808] placeholder-[#707070]/70 outline-none transition focus:border-[#11395B] focus:bg-white focus:ring-4 focus:ring-[#11395B]/10"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="phone"
                          className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#11395B]"
                        >
                          Phone Number{" "}
                          <span className="font-semibold normal-case tracking-normal text-[#707070]">
                            (Optional)
                          </span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full rounded-2xl border-[1.5px] border-[#D6DCEE] bg-[#F8FAFE] px-4 py-3.5 text-[14.5px] font-semibold text-[#070808] placeholder-[#707070]/70 outline-none transition focus:border-[#11395B] focus:bg-white focus:ring-4 focus:ring-[#11395B]/10"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="subject"
                          className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#11395B]"
                        >
                          Inquiry Type <span className="text-[#FF3838]">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="subject"
                            name="subject"
                            required
                            value={formData.subject}
                            onChange={handleChange}
                            className="w-full cursor-pointer appearance-none rounded-2xl border-[1.5px] border-[#D6DCEE] bg-[#F8FAFE] px-4 py-3.5 pr-10 text-[14.5px] font-semibold text-[#070808] outline-none transition focus:border-[#11395B] focus:bg-white focus:ring-4 focus:ring-[#11395B]/10"
                          >
                            <option value="General Inquiry">General Inquiry</option>
                            <option value="Programs & Training">
                              Programs &amp; Training
                            </option>
                            <option value="Internship Program">
                              Internship Program
                            </option>
                            <option value="Mentorship & Guidance">
                              Mentorship &amp; Guidance
                            </option>
                            <option value="Collaboration / Partnership">
                              Collaboration / Partnership
                            </option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#11395B]">
                            <svg
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2.5"
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#11395B]"
                      >
                        Message <span className="text-[#FF3838]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell us exactly how we can assist you..."
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full resize-none rounded-2xl border-[1.5px] border-[#D6DCEE] bg-[#F8FAFE] px-4 py-3.5 text-[14.5px] font-semibold text-[#070808] placeholder-[#707070]/70 outline-none transition focus:border-[#11395B] focus:bg-white focus:ring-4 focus:ring-[#11395B]/10"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={status === "SUBMITTING"}
                        className="mc-btn-primary flex w-full cursor-pointer items-center justify-center gap-2.5 px-8 py-4 text-[16px] disabled:cursor-not-allowed disabled:opacity-65"
                      >
                        {status === "SUBMITTING" ? (
                          <>
                            <FaSpinner className="animate-spin text-base" />
                            <span>Sending Message...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <FaPaperPlane className="text-sm" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Midnight Quick Paths Strip */}
      <section className="mc-grid-dark relative overflow-hidden py-16 text-white sm:py-20">
        <div className="mc-container">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#B8CFE7]">
              Quick Links
            </span>
            <h2 className="mt-4 text-[28px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[38px]">
              Looking for something specific?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {QUICK_PATHS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-[24px] border border-white/12 bg-white/[0.05] p-7 backdrop-blur-sm"
              >
                <span className="mc-mono inline-flex w-fit rounded-full bg-[#FF3838]/18 px-3 py-1 text-[11px] font-bold text-[#FF8A8A]">
                  {item.badge}
                </span>
                <h3 className="mt-4 text-[21px] font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 flex-grow text-[14.5px] leading-relaxed text-[#D6DCEE]">
                  {item.desc}
                </p>
                <Link
                  to={item.to}
                  className="mc-btn-ghost-dark mt-6 inline-flex w-fit items-center gap-2 px-5 py-2.5 text-[13.5px]"
                >
                  <span>{item.cta}</span>
                  <FaArrowRight className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
