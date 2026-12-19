import React, { useState } from "react";
import {
  FaArrowRight,
  FaBriefcase,
  FaCheckCircle,
  FaChevronDown,
  FaGraduationCap,
  FaLaptopCode,
  FaTimesCircle,
  FaWhatsapp,
} from "react-icons/fa";
import { HiBadgeCheck } from "react-icons/hi";
import { MarkerText } from "./MarkerText";

const AUDIENCE_ICONS = [FaGraduationCap, FaBriefcase, FaLaptopCode];

const MasterclassOffers = ({ data, onEnroll, showDock }) => {
  const [openFaq, setOpenFaq] = useState(0);

  const whatsappUrl = `https://wa.me/${data.whatsappNumber}?text=${encodeURIComponent(
    `Hello AccenLearn, I am interested in the ${data.title} cohort. Please share batch details.`
  )}`;

  return (
    <>
      {/* Who is this Program for? (matches Think School SEC 13) */}
      <section className="bg-gradient-to-b from-white to-[#F4F7FF] py-16 sm:py-24">
        <div className="mc-container">
          <div className="text-center">
            <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#000000] sm:text-[42px]">
              Who is this{" "}
              <MarkerText variant="circle" color="#FF3838">
                Program for?
              </MarkerText>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.audience.map((item, idx) => {
              const Icon = AUDIENCE_ICONS[idx % AUDIENCE_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="mc-soft-card rounded-[24px] bg-white p-8 transition duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#000F1B] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#EEF5FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#11395B]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[21px] font-extrabold text-[#000000]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#535353]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Signature Warm Peach Bonuses Band (matches Think School SEC 15 — #FFF7F0 / #FFEFE3 / #FF3838) */}
      <section className="bg-[#FFF7F0] py-16 sm:py-24">
        <div className="mc-container">
          <div className="text-center">
            <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#000000] sm:text-[42px]">
              Unlock bonuses{" "}
              <MarkerText variant="underline" color="#FF3838">
                worth {data.bonusesTotal}
              </MarkerText>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] text-[#754632] sm:text-[16px]">
              {data.bonusesSubtitle ||
                `Included free when you enroll in our mentored ${data.shortTitle}.`}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.bonuses.map((bonus) => (
              <div
                key={bonus.label}
                className="flex flex-col overflow-hidden rounded-[16px] border-2 border-white bg-white shadow-[0_0_16px_rgba(124,124,124,0.08)] transition duration-300 hover:-translate-y-1"
              >
                <div className="bg-[#FF3838] px-5 py-3 text-center text-[16px] font-bold text-white">
                  {bonus.label}
                </div>
                <div className="flex flex-grow flex-col justify-between p-6 text-center">
                  <div>
                    <h3 className="text-[19px] font-extrabold leading-snug text-[#070808]">
                      {bonus.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-[#535353]">
                      {bonus.desc}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-3 bg-[#FFEFE3] px-5 py-4">
                  <span className="text-[20px] font-semibold text-[#000000]/60 line-through">
                    {bonus.value}
                  </span>
                  <span className="text-[22px] font-extrabold text-[#FF3838]">
                    Free
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-11 text-center">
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

      {/* Meet Your Mentor — Soft Periwinkle Gradient Card (matches Think School SEC 16) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mc-container">
          <div className="text-center">
            <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#000000] sm:text-[42px]">
              {data.mentor.eyebrow}
            </h2>
          </div>

          <div
            className="mt-10 overflow-hidden rounded-[28px] border-2 border-white p-7 shadow-[0_18px_48px_-24px_rgba(17,57,91,0.18)] sm:p-10 lg:p-12"
            style={{ background: "linear-gradient(180deg, #EAEDFF 0%, #F1F4FF 100%)" }}
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex justify-center lg:col-span-4">
                <div className="overflow-hidden rounded-[24px] border-4 border-white bg-white shadow-xl">
                  {data.mentor.image ? (
                    <img
                      src={data.mentor.image}
                      alt={data.mentor.name}
                      className="h-[300px] w-[260px] object-cover object-top sm:h-[340px] sm:w-[290px]"
                    />
                  ) : (
                    <div className="mc-grid-dark flex h-[300px] w-[260px] flex-col items-center justify-center px-6 text-center text-white sm:h-[340px] sm:w-[290px]">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-white/25 bg-white/10 text-[32px] font-extrabold tracking-tight text-white">
                        {data.mentor.name
                          .split(" ")
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join("")
                          .toUpperCase()}
                      </div>
                      <p className="mt-5 text-[16px] font-bold text-white">{data.mentor.name}</p>
                      <p className="mt-1 text-[12px] font-medium text-[#B8CFE7]">{data.mentor.badge}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-8">
                <span className="inline-block rounded-full bg-white px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider text-[#11395B] shadow-sm">
                  {data.mentor.badge}
                </span>
                <h3 className="mt-4 text-[30px] font-extrabold tracking-[-0.02em] text-[#000000] sm:text-[36px]">
                  {data.mentor.name}
                </h3>
                <p className="mt-1 text-[15px] font-semibold text-[#325E75]">
                  {data.mentor.role}
                </p>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#242424] sm:text-[16px]">
                  {data.mentor.bio}
                </p>

                {/* 3 crisp mentor stat pills */}
                <div className="mt-7 flex flex-wrap gap-3 sm:max-w-2xl sm:grid sm:grid-cols-3 sm:gap-4">
                  {data.mentor.stats.map((st) => (
                    <div
                      key={st.label}
                      className="flex min-w-[130px] flex-1 flex-col items-center justify-center rounded-[14px] bg-white px-5 py-4 text-center shadow-sm sm:min-w-0"
                    >
                      <p className="text-[17px] font-extrabold leading-tight tracking-[-0.02em] text-[#000000] sm:text-[20px] lg:text-[22px]">
                        {st.value}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold text-[#797773] sm:text-[12px]">
                        {st.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Supporting mentors strip */}
                {data.mentor.coMentors?.length > 0 && (
                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#D6DCEE]/80 pt-5">
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#535353]">
                      Guest Code Reviewers:
                    </span>
                    {data.mentor.coMentors.map((cm) => (
                      <div
                        key={cm.name}
                        className="flex items-center gap-2.5 rounded-full bg-white/85 py-1 pl-1 pr-3.5 shadow-sm"
                      >
                        <img
                          src={cm.image}
                          alt={cm.name}
                          className="h-7 w-7 rounded-full object-cover object-top"
                        />
                        <div className="leading-tight">
                          <span className="text-[12px] font-bold text-[#000000]">{cm.name}</span>
                          <span className="ml-1.5 text-[11px] text-[#535353]">{cm.exp}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Pricing Tiers (real AccenLearn Razorpay plans) */}
      <section id="pricing" className="bg-[#F8FAFE] py-16 sm:py-24">
        <div className="mc-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-[#D6DCEE] bg-white px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#11395B]">
              Flexible Enrollment Plans
            </span>
            <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#000000] sm:text-[42px]">
              Choose your learning path
            </h2>
            <p className="mt-3 text-[15px] text-[#535353] sm:text-[16px]">
              Start with self-paced clarity or upgrade to live mentorship and placement support anytime.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className={`relative flex flex-col rounded-[26px] p-8 transition duration-300 hover:-translate-y-1 ${
                  tier.featured
                    ? "bg-[#000F1B] text-white shadow-[0_24px_60px_-22px_rgba(0,15,27,0.55)] ring-2 ring-[#000F1B]"
                    : "mc-soft-card bg-white text-[#070808]"
                }`}
              >
                {tier.badge && (
                  <span
                    className={`absolute right-6 top-6 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      tier.featured
                        ? "bg-[#FF3838] text-white"
                        : "bg-[#EEF5FF] text-[#11395B]"
                    }`}
                  >
                    {tier.badge}
                  </span>
                )}

                <h3 className={`text-[21px] font-extrabold ${tier.featured ? "text-white" : "text-[#11395B]"}`}>
                  {tier.name}
                </h3>
                <p className={`mt-1 text-[14px] ${tier.featured ? "text-[#B8CFE7]" : "text-[#535353]"}`}>
                  {tier.subtitle}
                </p>

                <div className="mt-6 flex items-baseline gap-2.5 border-b border-current/10 pb-6">
                  <span className="text-[42px] font-extrabold leading-none tracking-[-0.03em]">
                    ₹{tier.price}
                  </span>
                  {tier.mrp && (
                    <span className={`text-[16px] font-semibold line-through ${tier.featured ? "text-white/45" : "text-[#959595]"}`}>
                      ₹{tier.mrp}
                    </span>
                  )}
                </div>

                <ul className="mt-6 flex-grow space-y-3.5">
                  {tier.features.map((feat) => (
                    <li key={feat.label} className="flex items-start gap-2.5 text-[14px]">
                      {feat.included ? (
                        <FaCheckCircle
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.featured ? "text-[#4ADE80]" : "text-[#0B4045]"
                          }`}
                        />
                      ) : (
                        <FaTimesCircle
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.featured ? "text-white/25" : "text-[#D0D5DD]"
                          }`}
                        />
                      )}
                      <span
                        className={
                          feat.included
                            ? tier.featured
                              ? "font-medium text-white/95"
                              : "font-medium text-[#23201B]"
                            : tier.featured
                              ? "text-white/40 line-through"
                              : "text-[#9E9E9E] line-through"
                        }
                      >
                        {feat.label}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 space-y-2.5">
                  <a
                    href={tier.enrollLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[15px] font-bold transition ${
                      tier.featured ? "mc-btn-primary" : "mc-btn-dark"
                    }`}
                  >
                    Reserve Slot
                    <FaArrowRight className="h-3 w-3" />
                  </a>
                  <button
                    type="button"
                    onClick={onEnroll}
                    className={`w-full cursor-pointer rounded-full py-3 text-[13px] font-bold transition ${
                      tier.featured
                        ? "border border-white/20 text-white hover:bg-white/10"
                        : "border border-[#D6DCEE] text-[#11395B] hover:bg-[#F4F7FF]"
                    }`}
                  >
                    Request Callback
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Certified Section (matches Think School SEC 20) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mc-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#000000] sm:text-[42px]">
                Get{" "}
                <MarkerText variant="circle" color="#FF3838">
                  Certified
                </MarkerText>
              </h2>
              <p className="mt-4 text-[17px] font-semibold text-[#11395B]">
                {data.certificates.headline}
              </p>

              <ul className="mt-6 space-y-4">
                {data.certificates.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-[15px] font-medium text-[#242424]">
                    <HiBadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF3838]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onEnroll}
                  className="mc-btn-primary inline-flex cursor-pointer items-center gap-2.5 px-9 py-4 text-[15px]"
                >
                  Enroll Now
                  <FaArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-[28px] border-2 border-[#EEF5FF] bg-gradient-to-br from-[#F4F7FF] to-[#FFF7F0] p-6 sm:p-10">
                <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-2">
                  <div className="overflow-hidden rounded-[16px] border-4 border-white bg-white shadow-[0_20px_45px_-20px_rgba(17,57,91,0.3)] transition duration-300 hover:-translate-y-1">
                    <img
                      src={data.certificates.primaryImage}
                      alt="AccenLearn Course Certificate"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                  <div className="relative overflow-hidden rounded-[16px] border-4 border-white bg-white shadow-[0_20px_45px_-20px_rgba(17,57,91,0.3)] transition duration-300 hover:-translate-y-1">
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-[#000F1B]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      IBM Pathway
                    </span>
                    <img
                      src={data.certificates.secondaryImage}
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

      {/* Flat Calm FAQ Accordion (matches Think School SEC 21 — #F5F5F5) */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mc-container-faq">
          <h2 className="text-center text-[30px] font-extrabold tracking-[-0.03em] text-[#000000] sm:text-[42px]">
            Frequently Asked Questions
          </h2>

          <div className="mt-10 space-y-3.5">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-[14px] bg-[#F5F5F5] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[16px] font-bold text-[#000000] sm:text-[17px]">
                      {faq.q}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#242424] shadow-sm transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <FaChevronDown className="h-3 w-3" />
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-[15px] leading-relaxed text-[#494949]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Midnight Quote & CTA Banner (matches Think School SEC 22) */}
      <section className="mc-grid-dark relative overflow-hidden py-20 text-white sm:py-28">
        <div className="mc-container-faq text-center">
          <p className="mc-serif text-[22px] font-medium leading-relaxed text-white sm:text-[30px] lg:text-[34px]">
            &ldquo;{data.closingQuote.text}&rdquo;
          </p>
          <p className="mt-4 text-[15px] font-semibold tracking-wide text-[#B8CFE7]">
            {data.closingQuote.author}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={onEnroll}
              className="mc-btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-2.5 px-10 py-4 text-[16px] sm:w-auto"
              style={{ boxShadow: "0 0 26px rgba(254, 47, 47, 0.35)" }}
            >
              Enroll Now
              <FaArrowRight className="h-3.5 w-3.5" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mc-btn-ghost-dark inline-flex w-full items-center justify-center gap-2.5 px-8 py-4 text-[15px] backdrop-blur-sm sm:w-auto"
            >
              <FaWhatsapp className="h-4 w-4 text-[#4ADE80]" />
              Talk on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Floating Midnight Enrollment Dock (matches Think School SEC 26) */}
      <div
        className={`fixed bottom-4 left-1/2 z-40 w-[calc(100%-32px)] max-w-[920px] -translate-x-1/2 transition-all duration-500 sm:bottom-6 ${
          showDock
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-24 opacity-0"
        }`}
      >
        <div className="mc-floating-dock flex items-center justify-between gap-4 rounded-[22px] px-4 py-3 text-white sm:rounded-full sm:px-6 sm:py-3.5">
          <div className="min-w-0">
            <p className="truncate text-[14px] font-bold text-white sm:text-[16px]">
              {data.shortTitle}
            </p>
            <p className="text-[11px] font-medium text-[#B8CFE7] sm:text-[12px]">
              10K+ learners · Live cohort from ₹{data.livePrice}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <div className="hidden text-right sm:block">
              <p className="text-[11px] font-semibold text-white/55">Starting at</p>
              <p className="text-[18px] font-extrabold leading-tight text-white">
                ₹{data.startingPrice}
              </p>
            </div>
            <button
              type="button"
              onClick={onEnroll}
              className="mc-btn-primary cursor-pointer px-5 py-2.5 text-[14px] sm:px-7 sm:py-3 sm:text-[15px]"
            >
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MasterclassOffers;
