import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Modal } from "antd";
import {
  FaArrowRight,
  FaHandshake,
  FaLightbulb,
  FaRocket,
  FaUser,
  FaUsers,
} from "react-icons/fa";
import FounderImage from "../../assets/LeaderShip/founderimage1 (2).png";
import CoFounderImage from "../../assets/LeaderShip/CoFounder.png";
import TechnicalCooImage from "../../assets/LeaderShip/technical-advisor-coo.png";
import TechnicalAdvisorImage from "../../assets/LeaderShip/technical-advisor.png";
import ExecutiveDirectorImage from "../../assets/LeaderShip/executivedirector.png";
import AravindImage from "../../assets/LeaderShip/aravind.png";
import TarunImage from "../../assets/Mentor/tarun.png";
import ShameerImage from "../../assets/image.png";
import RajuImage from "../../assets/LeaderShip/raju.png";
import "../workshop/masterclass/masterclassTheme.css";
import { MarkerText, SectionPill } from "../workshop/masterclass/MarkerText";

const LEADERSHIP_PILLARS = [
  {
    num: "01",
    icon: FaUsers,
    title: "Expert Mentorship",
    description:
      "Guided by industry veterans with decades of experience in technology and management.",
    bg: "#ECF3F7",
    pill: "#DCE8F3",
    pillText: "#1D4463",
  },
  {
    num: "02",
    icon: FaLightbulb,
    title: "Innovative Thinking",
    description:
      "Fostering a culture of creativity and forward-thinking to solve real-world challenges.",
    bg: "#F7F4EC",
    pill: "#EAE4D3",
    pillText: "#4A3F25",
  },
  {
    num: "03",
    icon: FaRocket,
    title: "Strategic Growth",
    description:
      "Empowering individuals to take lead roles and drive organizational success.",
    bg: "#ECF7F5",
    pill: "#D4EAE6",
    pillText: "#0B4045",
  },
  {
    num: "04",
    icon: FaHandshake,
    title: "Community Impact",
    description:
      "Building a network of leaders dedicated to social and professional development.",
    bg: "#F7ECF4",
    pill: "#EBD6E6",
    pillText: "#5B274F",
  },
];

const CORE_TEAM = [
  {
    image: TechnicalCooImage,
    name: "RANJITHKUMAR",
    role: "Technical Advisor & COO",
    shortResponsibility:
      "Oversees technical operations and strategic system implementations to ensure seamless project delivery.",
    responsibility:
      "Oversees technical operations and strategic system implementations to ensure seamless project delivery across the organization. Maintains operational excellence by integrating advanced technological solutions into core business workflows. Focuses on driving innovation while upholding the highest standards of technical integrity and performance. Leads cross-functional teams to align technical strategy with long-term organizational goals. Dedicated to building a future-ready infrastructure that supports global educational empowerment.",
  },
  {
    image: TechnicalAdvisorImage,
    name: "Dr. M. KUMAR",
    role: "Technical Advisor",
    shortResponsibility:
      "Provides expert guidance on emerging technologies to keep the curriculum at the industry's cutting edge.",
    responsibility:
      "Provides expert guidance on emerging technologies and critical architectural decisions to keep the curriculum at the industry's cutting edge. Prepares students with the most relevant and advanced skills required to excel in today's competitive global market. Bridges the gap between theoretical knowledge and practical industry applications for long-term career success. Fosters an environment of continuous learning and technological advancement for all learners. Ensures the technical accuracy and industry relevance of all educational programs.",
  },
  {
    image: ShameerImage,
    name: "Mr. SHAMEER PIYARELAL",
    role: "Technical Advisor",
    shortResponsibility:
      "Advises on AI, Data Intelligence, and enterprise architecture with 10+ years of industry leadership at LENNOZ TECH.",
    responsibility:
      "Provides strategic technical advisory in Artificial Intelligence, Data Intelligence, and enterprise system design backed by 10+ years of industry experience as Executive Manager at LENNOZ TECH. Guides curriculum alignment with real-world data engineering and AI practices so learners master production-ready skills. Mentors technical teams on scalable architectures, analytical workflows, and emerging industry standards.",
  },
  {
    image: AravindImage,
    name: "ARAVIND RAVI",
    role: "Operational Manager",
    shortResponsibility:
      "Leads daily operational workflows, team coordination, and resource execution to ensure seamless program delivery.",
    responsibility:
      "Leads day-to-day operational workflows, cross-team coordination, and resource planning to ensure smooth and timely program execution across Accenlearn. Streamlines internal processes and administrative operations to maximize efficiency, quality, and learner satisfaction. Collaborates closely with technical, academic, and support teams to uphold high operational standards and deliver consistent organizational excellence.",
  },
  {
    image: TarunImage,
    name: "TARUN SAI",
    role: "Full Stack & AI Developer",
    shortResponsibility:
      "Architects full-stack MERN web platforms and intelligent AI integrations powering Accenlearn's digital ecosystem.",
    responsibility:
      "Builds and maintains scalable full-stack web applications, internal portals, and APIs using the MERN stack alongside intelligent AI-driven workflows. Bridges modern frontend engineering with resilient backend infrastructure to deliver seamless user experiences for learners, mentors, and operations teams. Continuously optimizes platform performance, automation, and product reliability across Accenlearn's digital ecosystem.",
  },
  {
    image: RajuImage,
    name: "Mr. RAJKHANNA",
    role: "Business Development Manager",
    shortResponsibility:
      "Leads business development, strategic partnerships, and learner enrollment initiatives to drive growth.",
    responsibility:
      "Spearheads business development strategies, institutional outreach, and client relationship management across Accenlearn. Guides learners in selecting career-aligned training and internship pathways while building lasting academic and corporate partnerships. Focuses on achieving sustainable growth targets, mentoring BDA associates, and expanding Accenlearn's national footprint.",
  },
];

const Leadership = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const openBio = (member) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  const closeBio = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMember(null), 250);
  };

  return (
    <div className="mc-root min-h-screen w-full antialiased selection:bg-[#FF3838]/15 selection:text-[#000F1B]">
      {/* Hero Section */}
      <section className="mc-grid-light mc-grain relative overflow-hidden pt-[110px] pb-14 md:pt-[130px] md:pb-20">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />

        <div className="mc-container relative z-10">
          <div className="mc-halo-card rounded-[28px] bg-white/95 p-7 text-center backdrop-blur-sm sm:p-10 lg:rounded-[36px] lg:p-14">
            <div className="mb-4 flex items-center justify-center gap-2 text-[13px] font-semibold text-[#707070]">
              <Link to="/" className="transition hover:text-[#000000]">
                Home
              </Link>
              <span>/</span>
              <span className="font-bold text-[#11395B]">Leadership</span>
            </div>

            <SectionPill tone="ice">AccenLearn Leadership · 2026</SectionPill>

            <h1 className="mx-auto mt-5 max-w-4xl text-[34px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#000000] sm:text-[46px] lg:text-[58px]">
              Empowering Leadership &amp;{" "}
              <MarkerText variant="underline" color="#FF3838">
                Collaboration
              </MarkerText>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#535353] sm:text-[18px]">
              Meet the founders, CEO, advisors, and operators dedicated to bridging classroom learning with real-world industry excellence.
            </p>

            {/* Quick pastel stat pills */}
            <div className="mx-auto mt-9 grid max-w-3xl grid-cols-2 gap-3.5 sm:grid-cols-4">
              {[
                { value: "2", label: "Founders", bg: "#ECF3F7", text: "#11395B" },
                { value: String(CORE_TEAM.length), label: "Core Leaders", bg: "#F7F4EC", text: "#4A3F25" },
                { value: "4", label: "Core Pillars", bg: "#ECF7F5", text: "#0B4045" },
                { value: "24", label: "Programs Led", bg: "#FFEADB", text: "#6E3514" },
              ].map((st) => (
                <div
                  key={st.label}
                  className="rounded-[18px] border-2 border-white px-4 py-4 shadow-[0_10px_24px_-16px_rgba(17,57,91,0.2)]"
                  style={{ backgroundColor: st.bg }}
                >
                  <p className="text-[28px] font-extrabold leading-none" style={{ color: st.text }}>
                    {st.value}
                  </p>
                  <p className="mt-1.5 text-[12px] font-bold text-[#242424]">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder, Co-Founder & CEO Editorial Spotlights */}
      <section className="bg-white py-12 sm:py-20">
        <div className="mc-container space-y-8 sm:space-y-10">
          {/* Founder Card — Soft Periwinkle Wash */}
          <div
            className="overflow-hidden rounded-[28px] border-2 border-white p-7 shadow-[0_18px_48px_-24px_rgba(17,57,91,0.18)] sm:p-10 lg:p-12"
            style={{ background: "linear-gradient(180deg, #EAEDFF 0%, #F4F7FF 100%)" }}
          >
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <span className="inline-block rounded-full bg-white px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider text-[#11395B] shadow-sm">
                  Founder&apos;s Message
                </span>
                <h2 className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#000000] sm:text-[38px] lg:text-[42px]">
                  Driving Innovation through{" "}
                  <MarkerText variant="underline" color="#FF3838">
                    Strategic Vision
                  </MarkerText>
                </h2>
                <p className="text-[15px] leading-relaxed text-[#242424] sm:text-[17px]">
                  Leads the organizational vision and strategic direction to transform the global educational landscape through innovation. Pioneers industry-aligned programs that effectively bridge the gap between theoretical knowledge and practical application. Fosters a culture of collaboration and continuous learning to empower the next generation of professionals, dedicated to excellence in skill development and accessibility for learners worldwide.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <div className="rounded-[16px] bg-white px-5 py-3 shadow-sm">
                    <p className="text-[18px] font-extrabold tracking-tight text-[#000000]">
                      LOKESHWARAN
                    </p>
                    <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#FF3838]">
                      Founder
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center lg:col-span-5 lg:justify-end">
                <div className="w-full max-w-[400px] overflow-hidden rounded-[26px] border-4 border-white bg-white/80 p-3 shadow-xl">
                  <img
                    src={FounderImage}
                    alt="Lokeshwaran — Founder"
                    className="h-auto w-full rounded-[18px] object-contain transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Co-Founder Card — Warm Peach Wash */}
          <div className="overflow-hidden rounded-[28px] border-2 border-white bg-[#FFF7F0] p-7 shadow-[0_18px_48px_-24px_rgba(124,62,36,0.16)] sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="order-2 flex justify-center lg:order-1 lg:col-span-5 lg:justify-start">
                <div className="w-full max-w-[400px] overflow-hidden rounded-[26px] border-4 border-white bg-white/80 p-3 shadow-xl">
                  <img
                    src={CoFounderImage}
                    alt="Akhila — Co-Founder & COO"
                    className="h-auto w-full rounded-[18px] object-contain transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="order-1 space-y-5 lg:order-2 lg:col-span-7">
                <span className="inline-block rounded-full bg-white px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider text-[#754632] shadow-sm">
                  Strategic Partnerships
                </span>
                <h2 className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#000000] sm:text-[38px] lg:text-[42px]">
                  Building{" "}
                  <MarkerText variant="underline" color="#FF3838">
                    Global Ecosystems
                  </MarkerText>{" "}
                  for Success
                </h2>
                <p className="text-[15px] leading-relaxed text-[#242424] sm:text-[17px]">
                  Oversees strategic operations and organizational development to drive sustainable growth and operational excellence. Leads the implementation of global partnership models and enhances the company&apos;s ecosystem through strategic alliances. Dedicated to fostering a culture of high performance and continuous improvement so long-term strategic objectives are met with precision.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <div className="rounded-[16px] bg-white px-5 py-3 shadow-sm">
                    <p className="text-[18px] font-extrabold tracking-tight text-[#000000]">
                      AKHILA
                    </p>
                    <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#FF3838]">
                      Co-Founder &amp; COO
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CEO Card — Fresh Mint Teal Wash */}
          <div
            className="overflow-hidden rounded-[28px] border-2 border-white p-7 shadow-[0_18px_48px_-24px_rgba(11,64,69,0.18)] sm:p-10 lg:p-12"
            style={{ background: "linear-gradient(180deg, #ECF7F5 0%, #F4FBF9 100%)" }}
          >
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <span className="inline-block rounded-full bg-white px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider text-[#0B4045] shadow-sm">
                  Executive Leadership
                </span>
                <h2 className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#000000] sm:text-[38px] lg:text-[42px]">
                  Leading Strategy &amp;{" "}
                  <MarkerText variant="underline" color="#FF3838">
                    High-Performance Culture
                  </MarkerText>
                </h2>
                <p className="text-[15px] leading-relaxed text-[#242424] sm:text-[17px]">
                  Leads the organization&apos;s overarching strategy and operational framework to foster a high-performance culture across all departments. Drives sustainable growth through visionary leadership and ensures the mission of empowerment is achieved. Ensures that every team member is aligned with core values and strategic business objectives. Works to create a collaborative ecosystem that inspires professional excellence and development. Oversees high-level decision-making and resource management to optimize organizational performance.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <div className="rounded-[16px] bg-white px-5 py-3 shadow-sm">
                    <p className="text-[18px] font-extrabold tracking-tight text-[#000000]">
                      SAI RAGHAVA
                    </p>
                    <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#FF3838]">
                      CEO
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center lg:col-span-5 lg:justify-end">
                <div className="w-full max-w-[400px] overflow-hidden rounded-[26px] border-4 border-white bg-white/80 p-3 shadow-xl">
                  <img
                    src={ExecutiveDirectorImage}
                    alt="Sai Raghava — CEO"
                    className="h-auto w-full rounded-[18px] object-contain transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pastel Leadership Pillars */}
      <section className="bg-gradient-to-b from-white to-[#F8FAFE] py-14 sm:py-20">
        <div className="mc-container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#000000] sm:text-[42px]">
              What guides our{" "}
              <MarkerText variant="circle" color="#FF3838">
                culture
              </MarkerText>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col rounded-[26px] border-2 border-white p-7 shadow-[0_14px_34px_-22px_rgba(17,57,91,0.2)] transition duration-300 hover:-translate-y-1"
                  style={{ backgroundColor: pillar.bg }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-[14px]"
                      style={{ backgroundColor: pillar.pill, color: pillar.pillText }}
                    >
                      <Icon className="text-xl" />
                    </span>
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wider"
                      style={{ backgroundColor: "rgba(255,255,255,0.7)", color: pillar.pillText }}
                    >
                      {pillar.num}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[20px] font-extrabold text-[#11395B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#23201B]/85">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Midnight Header Bridge + Core Leadership Team Grid */}
      <section className="relative bg-white pb-16 sm:pb-24">
        <div className="mc-grid-dark relative overflow-hidden pt-16 pb-44 text-white sm:pt-22 sm:pb-52">
          <div className="mc-container text-center">
            <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#B8CFE7]">
              Strategic Leadership Team
            </span>
            <h2 className="mx-auto mt-4 max-w-3xl text-[30px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[44px]">
              Meet the leaders driving our mission forward
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] text-[#D6DCEE] sm:text-[16px]">
              Click any profile to read their full strategic responsibilities across AccenLearn.
            </p>
          </div>
        </div>

        <div className="mc-container relative z-10 -mt-32 sm:-mt-36">
          <div className="mc-halo-card rounded-[28px] bg-white p-6 sm:rounded-[34px] sm:p-9 lg:p-11">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_TEAM.map((member) => (
                <article
                  key={member.name}
                  className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E6ECF6] bg-[#F8FAFE] transition duration-300 hover:-translate-y-1 hover:border-[#B8CFE7] hover:bg-white hover:shadow-[0_18px_38px_-20px_rgba(17,57,91,0.2)]"
                >
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-white">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#EEF5FF] text-[#B8CFE7]">
                        <FaUser className="text-6xl" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-grow flex-col p-5">
                    <span className="inline-block w-fit rounded-full bg-[#FFF3F0] px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#C92121]">
                      {member.role}
                    </span>
                    <h3 className="mt-3 text-[19px] font-extrabold leading-snug tracking-[-0.015em] text-[#070808]">
                      {member.name}
                    </h3>
                    <p className="mt-2 flex-grow text-[13.5px] leading-relaxed text-[#535353] line-clamp-3">
                      {member.shortResponsibility}
                    </p>
                    <button
                      type="button"
                      onClick={() => openBio(member)}
                      className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 text-[13px] font-bold text-[#11395B] transition hover:text-[#FF3838]"
                    >
                      <span>Read Full Profile</span>
                      <FaArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Midnight Mission CTA */}
      <section className="mc-grid-dark relative overflow-hidden py-20 text-white sm:py-24">
        <div className="mc-container-faq text-center">
          <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#B8CFE7]">
            Careers at AccenLearn
          </span>
          <h2 className="mt-5 text-[30px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[42px]">
            Join Our Growing Mission
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#D6DCEE] sm:text-[17px]">
            Whether you are fresh talent ready to start your journey or an experienced leader looking to make an impact, we invite you to help transform education with us.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() =>
                window.open(
                  "https://mail.google.com/mail/?view=cm&fs=1&to=hr@accenlearn.com&su=Resume Submission - [Your Name]",
                  "_blank"
                )
              }
              className="mc-btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-2.5 px-10 py-4 text-[16px] sm:w-auto"
              style={{ boxShadow: "0 0 26px rgba(254, 47, 47, 0.35)" }}
            >
              Upload Your Resume
              <FaArrowRight className="h-3.5 w-3.5" />
            </button>
            <Link
              to="/mentor"
              className="mc-btn-ghost-dark inline-flex w-full items-center justify-center gap-2 px-8 py-4 text-[15px] sm:w-auto"
            >
              Meet Our Mentors
            </Link>
          </div>
        </div>
      </section>

      {/* Styled Profile Modal */}
      <Modal
        title={null}
        open={isModalOpen}
        onCancel={closeBio}
        footer={null}
        centered
        width="92%"
        style={{ maxWidth: 620 }}
        styles={{
          content: {
            borderRadius: "1.75rem",
            padding: "clamp(1.25rem, 4vw, 2.25rem)",
          },
        }}
      >
        {selectedMember && (
          <div className="space-y-6">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-5 sm:text-left">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#EEF5FF] bg-[#F8FAFE] shadow-md">
                {selectedMember.image ? (
                  <img
                    src={selectedMember.image}
                    alt={selectedMember.name}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[#B8CFE7]">
                    <FaUser className="text-4xl" />
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-full bg-[#FFF3F0] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C92121]">
                  {selectedMember.role}
                </span>
                <h3 className="mt-2 text-[22px] font-extrabold leading-snug text-[#000000] sm:text-[26px]">
                  {selectedMember.name}
                </h3>
              </div>
            </div>

            <div className="rounded-2xl border border-[#EEF2F9] bg-[#F8FAFE] p-5">
              <h4 className="text-[13px] font-extrabold uppercase tracking-wider text-[#11395B]">
                Professional Responsibility
              </h4>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#242424]">
                {selectedMember.responsibility}
              </p>
            </div>

            <button
              type="button"
              onClick={closeBio}
              className="w-full cursor-pointer rounded-full bg-[#000F1B] py-3.5 text-[14px] font-bold text-white transition hover:bg-[#11395B]"
            >
              Close Profile
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Leadership;
