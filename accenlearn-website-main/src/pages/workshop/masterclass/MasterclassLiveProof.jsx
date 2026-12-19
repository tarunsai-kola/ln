import React, { useEffect, useState } from "react";
import { FaCalendarAlt, FaCheckCircle, FaChevronLeft, FaChevronRight, FaQuoteLeft, FaStar } from "react-icons/fa";
import { MarkerText, SectionPill } from "./MarkerText";

const getNextSaturdayTarget = () => {
  const now = new Date();
  const target = new Date(now);
  const daysUntilSat = (6 - now.getDay() + 7) % 7;
  target.setDate(now.getDate() + daysUntilSat);
  target.setHours(19, 0, 0, 0);
  if (target <= now) {
    target.setDate(target.getDate() + 7);
  }
  return target;
};

const computeCountdown = () => {
  const diff = Math.max(0, getNextSaturdayTarget().getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return { days, hours, mins, secs };
};

const pad = (n) => String(n).padStart(2, "0");

const MasterclassLiveProof = ({ data }) => {
  const [countdown, setCountdown] = useState(computeCountdown);
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCountdown(computeCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);

  const quotes = data.industryQuotes || [];
  const activeQuote = quotes[quoteIdx % quotes.length];

  return (
    <>
      {/* Weekly Live Sessions + Countdown (matches Think School SEC 7) */}
      <section className="bg-white py-10 sm:py-16">
        <div className="mc-container">
          <div className="mc-halo-card overflow-hidden rounded-[30px] bg-gradient-to-br from-[#EEF5FF] via-white to-[#FFF7F0] p-7 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#11395B] shadow-sm">
                  <FaCalendarAlt className="h-3.5 w-3.5 text-[#FF3838]" />
                  Live Mentorship Rhythm
                </div>

                <h2 className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#000000] sm:text-[38px]">
                  Weekly{" "}
                  <MarkerText variant="underline" color="#FF3838">
                    Live Sessions
                  </MarkerText>
                </h2>

                <p className="mt-4 text-[16px] font-semibold leading-relaxed text-[#23201B] sm:text-[17px]">
                  {data.liveSession.headline}
                </p>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#535353]">
                  {data.liveSession.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {data.liveSession.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[14px] font-semibold text-[#11395B]">
                      <FaCheckCircle className="h-4 w-4 shrink-0 text-[#0B4045]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Crisp live countdown card */}
              <div className="lg:col-span-5">
                <div className="rounded-[24px] border border-[#E5ECF6] bg-white p-6 text-center shadow-[0_14px_38px_-18px_rgba(17,57,91,0.18)] sm:p-8">
                  <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#FF3838]">
                    Next Live Session in
                  </p>

                  <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-3">
                    {[
                      { label: "Days", value: pad(countdown.days) },
                      { label: "Hrs", value: pad(countdown.hours) },
                      { label: "Mins", value: pad(countdown.mins) },
                      { label: "Secs", value: pad(countdown.secs) },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="rounded-[14px] border border-[#FFD8D0] bg-[#FFF3F0] py-3.5"
                      >
                        <p className="text-[24px] font-extrabold leading-none text-[#000000] sm:text-[28px]">
                          {unit.value}
                        </p>
                        <p className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-[#797773]">
                          {unit.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 text-[13px] font-medium text-[#535353]">
                    Every Saturday · 7:00 PM IST · Recordings unlocked within 24 hours
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials + Numbers That Speak (matches Think School SEC 8) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mc-container">
          <div className="text-center">
            <SectionPill tone="blush">Testimonials</SectionPill>
            <h2 className="mx-auto mt-5 max-w-4xl text-[32px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#000000] sm:text-[46px] lg:text-[50px]">
              10,000+ learners have already{" "}
              <MarkerText variant="underline" color="#FF3838">
                accelerated
              </MarkerText>{" "}
              their careers
            </h2>
          </div>

          {/* 3 clean student testimonial cards (real AccenLearn alumni data) */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.testimonials.map((t) => (
              <div
                key={t.name}
                className="mc-soft-card flex flex-col rounded-[24px] bg-white p-7 transition duration-300 hover:-translate-y-1"
              >
                <div className="mb-4 flex items-center gap-0.5 text-[#FF9F1C]">
                  {[...Array(5)].map((_, idx) => (
                    <FaStar key={idx} className="h-3.5 w-3.5" />
                  ))}
                </div>

                <p className="flex-grow text-[15px] leading-relaxed text-[#242424]">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="mt-6 flex items-center gap-3.5 border-t border-[#F0F3F8] pt-5">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="h-12 w-12 shrink-0 rounded-full object-cover object-top ring-2 ring-[#EEF5FF]"
                  />
                  <div>
                    <p className="text-[15px] font-bold text-[#000000]">{t.name}</p>
                    <p className="text-[12px] font-medium text-[#535353]">{t.role}</p>
                    <p className="mt-0.5 inline-block rounded-full bg-[#ECF7F5] px-2.5 py-0.5 text-[11px] font-bold text-[#0B4045]">
                      Placed @ {t.placedAt}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Compact Industry Perspective Switcher */}
          {activeQuote && (
            <div className="mt-10 rounded-[24px] border border-[#E6ECF6] bg-[#F8FAFE] p-7 sm:p-9">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-3xl">
                  <div className="mb-3 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#325E75]">
                    <FaQuoteLeft className="h-3.5 w-3.5 text-[#FF3838]" />
                    Industry Hiring Perspective
                  </div>
                  <p className="mc-serif text-[17px] leading-relaxed text-[#11395B] sm:text-[19px]">
                    &ldquo;{activeQuote.quote}&rdquo;
                  </p>
                  <p className="mt-3 text-[13px] font-bold text-[#000000]">
                    {activeQuote.name}{" "}
                    <span className="font-medium text-[#535353]">
                      · {activeQuote.title}, {activeQuote.company}
                    </span>
                  </p>
                </div>

                {quotes.length > 1 && (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQuoteIdx((p) => (p - 1 + quotes.length) % quotes.length)}
                      aria-label="Previous industry perspective"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D6DCEE] bg-white text-[#11395B] transition hover:border-[#11395B]"
                    >
                      <FaChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuoteIdx((p) => (p + 1) % quotes.length)}
                      aria-label="Next industry perspective"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D6DCEE] bg-white text-[#11395B] transition hover:border-[#11395B]"
                    >
                      <FaChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Numbers that speak for themselves */}
          <div className="mt-16 text-center">
            <h3 className="text-[22px] font-extrabold tracking-[-0.02em] text-[#242424] sm:text-[26px]">
              Numbers that speak for themselves
            </h3>
            <div className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-3">
              {data.stats.map((st, idx) => {
                const bgTones = ["#ECF3F7", "#FFF3F0", "#ECF7F5"];
                return (
                  <div
                    key={st.label}
                    className="rounded-[24px] border-2 border-white px-6 py-8 shadow-[0_12px_30px_-18px_rgba(17,57,91,0.18)]"
                    style={{ backgroundColor: bgTones[idx % bgTones.length] }}
                  >
                    <p className="text-[40px] font-extrabold leading-none tracking-[-0.03em] text-[#000000] sm:text-[46px]">
                      {st.value}
                    </p>
                    <p className="mt-2.5 text-[15px] font-semibold text-[#535353]">
                      {st.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MasterclassLiveProof;
