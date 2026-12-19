import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRight, FaCheckCircle, FaExternalLinkAlt, FaWhatsapp } from "react-icons/fa";
import { trackEvent } from "../../utils/analytics";
import TekzowImg from "../../assets/Collaboration/Tekzow.png";
import WhiteDartImg from "../../assets/Collaboration/whiteDart.png";
import NskdImg from "../../assets/Collaboration/NSKD.jpeg";
import ZeonyImg from "../../assets/Collaboration/zeony_technologies29_cover.jpg";
import "../workshop/masterclass/masterclassTheme.css";
import { MarkerText, SectionPill } from "../workshop/masterclass/MarkerText";

const COLLAB_PILLARS = [
  {
    num: "01",
    title: "Interdisciplinary Synergy",
    desc: "Our technical and management teams collaborate daily to ensure every educational program is both technically sound and market-relevant.",
    bg: "#ECF3F7",
    pill: "#DCE8F3",
    pillText: "#1D4463",
  },
  {
    num: "02",
    title: "Open Communication",
    desc: "We maintain a transparent environment where ideas flow freely across leadership levels, fostering innovation and rapid problem-solving.",
    bg: "#F7F4EC",
    pill: "#EAE4D3",
    pillText: "#4A3F25",
  },
  {
    num: "03",
    title: "Shared Vision",
    desc: "Every member of our partner network is unified by a single goal: empowering learners with the skills required to succeed in their careers.",
    bg: "#ECF7F5",
    pill: "#D4EAE6",
    pillText: "#0B4045",
  },
];

const PARTNERS = [
  {
    badge: "Corporate Partner",
    name: "Tekzow",
    headline: "Innovating with Tekzow",
    desc: "Our partnership with Tekzow brings industry-leading technical expertise directly to our students. Together, we bridge the gap between theoretical knowledge and practical application in the ever-evolving tech landscape.",
    points: [
      "Direct mentorship from Tekzow experts",
      "Exclusive internship opportunities",
      "Co-developed curriculum for emerging technologies",
    ],
    image: TekzowImg,
    url: "https://tekzow.com/",
    ctaLabel: "Learn More About Tekzow",
    surface: "linear-gradient(180deg, #EAEDFF 0%, #F4F7FF 100%)",
    reverse: false,
  },
  {
    badge: "Strategic Partner",
    name: "WhiteDart",
    headline: "Excellence with WhiteDart",
    desc: "Our WhiteDart collaboration empowers learners with strategic insights and management excellence — ensuring students are not just technically proficient, but genuinely business-ready.",
    points: [
      "Business strategy workshops",
      "Industry-standard project management training",
      "Global networking opportunities",
    ],
    image: WhiteDartImg,
    url: null,
    ctaLabel: null,
    surface: "#FFF7F0",
    reverse: true,
  },
  {
    badge: "Research & IPR Partner",
    name: "NSKD",
    headline: "Empowering Innovation with NSKD",
    desc: "Our collaboration with NSKD Firm drives research excellence and academic innovation — guiding learners through intellectual property rights, patent drafting, research methodologies, and publication strategies.",
    points: [
      "IPR and patent drafting guidance",
      "Research methodology & publication workshops",
      "Support for student research and publications",
    ],
    image: NskdImg,
    url: "https://nskdtechno.com/",
    ctaLabel: "Learn More About NSKD",
    surface: "#ECF7F5",
    reverse: false,
  },
  {
    badge: "Technology Partner",
    name: "Zeony Technologies",
    headline: "Innovating with Zeony Technologies",
    desc: "Our partnership with Zeony Technologies equips students with cutting-edge expertise in Web Development, Mobile App Development, and UI/UX Design — providing practical exposure to real-world software products.",
    points: [
      "Hands-on projects in custom software engineering",
      "UI/UX design & prototyping bootcamps",
      "Internship and career opportunities in digital solutions",
    ],
    image: ZeonyImg,
    url: "https://zeonytechnologies.com/",
    ctaLabel: "Learn More About Zeony",
    surface: "#F7ECF4",
    reverse: true,
  },
];

const Collaboration = () => {
  const navigate = useNavigate();

  const handleContactClick = () => {
    trackEvent("CTA", "Click", "Become a Partner / Get in Touch");
    navigate("/contact");
  };

  return (
    <div className="mc-root min-h-screen w-full antialiased selection:bg-[#FF3838]/15 selection:text-[#000F1B]">
      {/* Hero */}
      <section className="mc-grid-light mc-grain relative overflow-hidden pt-[110px] pb-14 md:pt-[130px] md:pb-20">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />

        <div className="mc-container relative z-10">
          <div className="mc-halo-card rounded-[28px] bg-white/95 p-7 text-center backdrop-blur-sm sm:p-10 lg:rounded-[36px] lg:p-14">
            <div className="mb-4 flex items-center justify-center gap-2 text-[13px] font-semibold text-[#707070]">
              <Link to="/" className="transition hover:text-[#000000]">
                Home
              </Link>
              <span>/</span>
              <span className="font-bold text-[#11395B]">Collaboration</span>
            </div>

            <SectionPill tone="blush">Partnerships &amp; Ecosystem · 2026</SectionPill>

            <h1 className="mx-auto mt-5 max-w-4xl text-[34px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#000000] sm:text-[46px] lg:text-[58px]">
              Partner with AccenLearn and transform the{" "}
              <MarkerText variant="underline" color="#FF3838">
                future of education
              </MarkerText>
            </h1>

            <p className="mx-auto mt-5 max-w-3xl text-[15px] leading-relaxed text-[#535353] sm:text-[18px]">
              The best partnerships go beyond business — they create real impact. Work alongside AccenLearn to deliver industry-aligned solutions, internships, and mentorship to learners and institutions worldwide.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={handleContactClick}
                className="mc-btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-2.5 px-9 py-4 text-[16px] sm:w-auto"
              >
                Become a Partner
                <FaArrowRight className="h-3.5 w-3.5" />
              </button>
              <a
                href="https://wa.me/919344322482"
                target="_blank"
                rel="noopener noreferrer"
                className="mc-btn-secondary inline-flex w-full items-center justify-center gap-2 px-8 py-4 text-[15px] sm:w-auto"
              >
                <FaWhatsapp className="h-4 w-4 text-[#16A34A]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Collaboration Pillars */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mc-container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#000000] sm:text-[42px]">
              Strategic{" "}
              <MarkerText variant="circle" color="#FF3838">
                Collaboration
              </MarkerText>
            </h2>
            <p className="mt-3 text-[15px] text-[#535353] sm:text-[17px]">
              How our partners and leadership work together to drive lasting excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {COLLAB_PILLARS.map((item) => (
              <div
                key={item.num}
                className="rounded-[26px] border-2 border-white p-8 shadow-[0_14px_34px_-22px_rgba(17,57,91,0.2)] transition duration-300 hover:-translate-y-1"
                style={{ backgroundColor: item.bg }}
              >
                <span
                  className="inline-flex rounded-full px-3.5 py-1 text-[12px] font-extrabold tracking-wider"
                  style={{ backgroundColor: item.pill, color: item.pillText }}
                >
                  {item.num}
                </span>
                <h3 className="mt-5 text-[22px] font-extrabold text-[#11395B]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#23201B]/85">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Spotlight Cards */}
      <section className="bg-gradient-to-b from-white to-[#F8FAFE] py-14 sm:py-20">
        <div className="mc-container space-y-8 sm:space-y-10">
          <div className="mx-auto mb-4 max-w-3xl text-center">
            <SectionPill tone="ice">Active Collaborators</SectionPill>
            <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#000000] sm:text-[42px]">
              More than a partnership — a true extension of our team
            </h2>
          </div>

          {PARTNERS.map((partner) => (
            <article
              key={partner.name}
              className="overflow-hidden rounded-[28px] border-2 border-white p-7 shadow-[0_18px_48px_-24px_rgba(17,57,91,0.18)] sm:p-10 lg:p-12"
              style={{ background: partner.surface }}
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={partner.reverse ? "order-2 lg:order-2 lg:col-span-5" : "lg:col-span-5"}>
                  <div className="overflow-hidden rounded-[22px] border-4 border-white bg-white shadow-xl">
                    <img
                      src={partner.image}
                      alt={`${partner.name} Collaboration`}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className={partner.reverse ? "order-1 lg:order-1 lg:col-span-7" : "lg:col-span-7"}>
                  <span className="inline-block rounded-full bg-white px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider text-[#11395B] shadow-sm">
                    {partner.badge}
                  </span>
                  <h3 className="mt-4 text-[28px] font-extrabold leading-tight tracking-[-0.025em] text-[#000000] sm:text-[36px]">
                    {partner.headline}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#242424] sm:text-[16.5px]">
                    {partner.desc}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {partner.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-[15px] font-semibold text-[#11395B]">
                        <FaCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4045]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {partner.url && (
                    <div className="mt-7">
                      <a
                        href={partner.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mc-btn-dark inline-flex items-center gap-2.5 px-7 py-3.5 text-[14px]"
                      >
                        {partner.ctaLabel}
                        <FaExternalLinkAlt className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Final Midnight Partner CTA */}
      <section className="mc-grid-dark relative overflow-hidden py-20 text-white sm:py-24">
        <div className="mc-container-faq text-center">
          <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#B8CFE7]">
            Partner With Us
          </span>
          <h2 className="mt-5 text-[30px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[42px]">
            Ready to grow with us?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#D6DCEE] sm:text-[17px]">
            Becoming part of the AccenLearn Partner Program means joining a team that values collaboration, innovation, and shared success.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={handleContactClick}
              className="mc-btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-2.5 px-10 py-4 text-[16px] sm:w-auto"
              style={{ boxShadow: "0 0 26px rgba(254, 47, 47, 0.35)" }}
            >
              Become a Partner
              <FaArrowRight className="h-3.5 w-3.5" />
            </button>
            <a
              href="https://wa.me/919344322482"
              target="_blank"
              rel="noopener noreferrer"
              className="mc-btn-ghost-dark inline-flex w-full items-center justify-center gap-2.5 px-8 py-4 text-[15px] sm:w-auto"
            >
              <FaWhatsapp className="h-4 w-4 text-[#4ADE80]" />
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collaboration;
