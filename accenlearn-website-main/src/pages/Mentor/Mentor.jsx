import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Modal } from "antd";
import {
  FaArrowRight,
  FaBriefcase,
  FaClock,
  FaExternalLinkAlt,
  FaFilePdf,
  FaGraduationCap,
} from "react-icons/fa";
import { IMAGE_HELPER } from "../../shared/ImageHelper";
import "../workshop/masterclass/masterclassTheme.css";
import { MarkerText, SectionPill } from "../workshop/masterclass/MarkerText";

const MENTORS = [
  {
    image: IMAGE_HELPER.MENTOR_CYBER,
    name: "Dr. M. Kumar M.E., Ph.D.",
    role: "Cyber Security Specialist",
    domainSpecialist: "Cyber Security Specialist",
    category: "Software & Cyber",
    worksAt: "Sriram Engineering College",
    experience: "19+ years",
    resume: IMAGE_HELPER.MENTOR_CV_KUMAR,
    bioFile: IMAGE_HELPER.MENTOR_BIO_KUMAR,
    pinnedFirst: true,
  },
  {
    image: IMAGE_HELPER.MENTOR_USHARANI,
    name: "Dr. M. Usharani M.E., Ph.D., MISTE, MIE",
    role: "VLSI",
    domainSpecialist: "VLSI",
    category: "Core Engg",
    worksAt: "PSV college",
    experience: "29+ years",
    resume: IMAGE_HELPER.MENTOR_CV_USHARANI,
  },
  {
    image: IMAGE_HELPER.MENTOR_AI,
    name: "Dr. Ranjithkumar",
    role: "AI Specialist",
    domainSpecialist: "Artificial Intelligence",
    category: "AI & Data",
    worksAt: "Nuvama Wealth management pvt Ltd",
    experience: "10+ years",
    resume: IMAGE_HELPER.MENTOR_CV_RANJITH,
  },
  {
    image: IMAGE_HELPER.MENTOR_MEDICAL,
    name: "Mrs. Monisha",
    role: "Medical Coding Specialist",
    domainSpecialist: "Medical Coding Specialist",
    category: "Design & Health",
    worksAt: "Omega Healthcare",
    experience: "5+ years",
    resume: IMAGE_HELPER.MENTOR_CV_MONISHA,
  },
  {
    image: IMAGE_HELPER.MENTOR_GRAPHIC,
    name: "Mr. Kailash U",
    role: "Graphic Designer Mentor",
    domainSpecialist: "Graphic Design & Creative Visuals",
    category: "Design & Health",
    worksAt: "Aeris",
    experience: "2+ years",
    externalProfile: "https://www.behance.net/kailashcreatio",
  },
  {
    image: IMAGE_HELPER.MENTOR_AKASH,
    name: "Akash Rajendran",
    role: "Data Analyst",
    domainSpecialist: "Data Analyst",
    designation: "Head Training & Development",
    category: "AI & Data",
    worksAt: "LENNOZ TECH",
    experience: "2 years",
  },
  {
    image: IMAGE_HELPER.MENTOR_TARUN,
    name: "Tarun Sai",
    role: "MERN Stack + AI Engineer",
    domainSpecialist: "MERN Stack + AI Engineer",
    category: "Software & Cyber",
    worksAt: "Accenlearn",
    experience: "2+ years",
  },
  {
    image: IMAGE_HELPER.MENTOR_SHAMEER,
    name: "Mr. Shameer Piyarelal.",
    role: "AI & Data Intelligence Specialist",
    domainSpecialist: "AI & Data Intelligence Specialist",
    designation: "Executive Manager",
    category: "AI & Data",
    worksAt: "LENNOZ TECH",
    experience: "10+ Years",
  },
  {
    image: IMAGE_HELPER.MENTOR_RAVI,
    name: "Dr. S. Ravi, M.E., Ph.D.",
    role: "Embedded Engineer",
    domainSpecialist: "Embedded Engineer",
    designation: "Associate Professor",
    category: "Core Engg",
    worksAt: "Seshadri Rao Gudlavalleru Engineering College",
    experience: "18+ years",
    profileDetails: {
      summary:
        "Engineering Post Graduate and Doctorate (Ph.D.) in VLSI Design with strong expertise in Embedded Systems, ASIC & FPGA Technologies, and HDL programming.",
      education: [
        "Ph.D. in VLSI Design — Anna University, Chennai (2018)",
        "M.E. in VLSI Design — Vel Tech Engineering College, Anna University (78%, Distinction & Gold Medalist)",
        "B.E. in Electronics & Communication Engineering — Karunya Institute of Technology",
      ],
      skills: [
        "HDLs: Verilog HDL, SystemVerilog, VHDL",
        "Languages: C, C++, Embedded C, OpenMP, MPI, CUDA",
        "Microprocessors & Assembly: 8085, 8086, 8051",
        "EDA & Simulators: Xilinx Vivado, XST, Quartus II, Cadence (Virtuoso, Spectre, Quantus, Genus, Innovus), QuestaSim, ModelSim, Keil uVision, OrCAD",
        "Target Devices: Xilinx FPGA (Spartan 2, 3, 3E, 6) & Altera DE0",
      ],
      highlights: [
        "18 years of teaching, research & academic leadership experience (Former HoD; Associate Professor since 2019)",
        "59 Publications: 2 Books, 4 Book Chapters, 26 International Journals (12 SCI, 3 Scopus) & 22 Conferences",
        "5 Patents Granted / Published across IoT, VLSI, Edge Computing & Robotics",
        "41+ Guest Lectures delivered; NPTEL Elite Gold & Silver Medalist (Top 1% / Top 5%)",
        "Memberships: ISTE (Life Member), IE(I), IAENG (Life Member), Society for Learning Technologies",
      ],
    },
  },
  {
    image: IMAGE_HELPER.MENTOR_ANANDHA,
    name: "Anandha Kumar",
    role: "Artificial Intelligence and Data Science",
    domainSpecialist: "Artificial Intelligence and Data Science",
    qualification: "B.Tech",
    category: "AI & Data",
    worksAt: "CTS",
    profileDetails: {
      education: ["B.Tech in Artificial Intelligence and Data Science"],
    },
  },
];

const FILTERS = ["All", "AI & Data", "Software & Cyber", "Core Engg", "Design & Health"];

const parseExperienceYears = (exp = "") => {
  const match = String(exp).match(/(\d+(?:\.\d+)?)/);
  if (!match) return 0;
  const base = parseFloat(match[1]);
  return String(exp).includes("+") ? base + 0.1 : base;
};

const Mentor = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState(null);

  const sortedMentors = useMemo(() => {
    const base = [...MENTORS].sort((a, b) => {
      if (a.pinnedFirst && !b.pinnedFirst) return -1;
      if (!a.pinnedFirst && b.pinnedFirst) return 1;
      return parseExperienceYears(b.experience) - parseExperienceYears(a.experience);
    });
    if (selectedFilter === "All") return base;
    return base.filter((m) => m.category === selectedFilter);
  }, [selectedFilter]);

  const openBio = (mentor) => {
    if (mentor.externalProfile) {
      window.open(mentor.externalProfile, "_blank", "noopener,noreferrer");
      return;
    }
    setSelectedMentor(mentor);
    setIsModalOpen(true);
  };

  const closeBio = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMentor(null), 250);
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
              <span className="font-bold text-[#11395B]">Mentors</span>
            </div>

            <SectionPill tone="ice">Mentorship Faculty · 2026</SectionPill>

            <h1 className="mx-auto mt-5 max-w-4xl text-[34px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#000000] sm:text-[46px] lg:text-[58px]">
              Meet Our Expert{" "}
              <MarkerText variant="underline" color="#FF3838">
                Mentors
              </MarkerText>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#535353] sm:text-[18px]">
              Industry practitioners, doctoral researchers, and builders driving our hands-on, career-ready training programs.
            </p>

            {/* Quick pastel stat pills */}
            <div className="mx-auto mt-9 grid max-w-3xl grid-cols-2 gap-3.5 sm:grid-cols-4">
              {[
                { value: String(MENTORS.length), label: "Active Mentors", bg: "#ECF3F7", text: "#11395B" },
                { value: "90+", label: "Years Combined", bg: "#F7F4EC", text: "#4A3F25" },
                { value: "3", label: "Ph.D. Faculty", bg: "#ECF7F5", text: "#0B4045" },
                { value: "1:1", label: "Live Guidance", bg: "#FFEADB", text: "#6E3514" },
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

      {/* Midnight Header Bridge + Filterable Mentor Directory */}
      <section className="relative bg-white pb-16 sm:pb-24">
        <div className="mc-grid-dark relative overflow-hidden pt-16 pb-44 text-white sm:pt-20 sm:pb-48">
          <div className="mc-container text-center">
            <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#B8CFE7]">
              Filter by Domain
            </span>
            <h2 className="mx-auto mt-4 max-w-3xl text-[28px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[42px]">
              Learn directly from people doing the work
            </h2>
          </div>
        </div>

        <div className="mc-container relative z-10 -mt-32 sm:-mt-36">
          <div className="mc-halo-card rounded-[28px] bg-white p-5 sm:rounded-[34px] sm:p-9 lg:p-11">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 border-b border-[#EEF2F9] pb-7">
              {FILTERS.map((cat) => {
                const isActive = cat === selectedFilter;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedFilter(cat)}
                    className={`cursor-pointer rounded-full px-5 py-2.5 text-[13.5px] font-bold transition ${
                      isActive
                        ? "bg-[#000F1B] text-white shadow-md"
                        : "bg-[#F4F7FF] text-[#11395B] hover:bg-[#E6EEFB]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Mentors Grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sortedMentors.map((mentor) => (
                <article
                  key={mentor.name}
                  className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E6ECF6] bg-[#F8FAFE] transition duration-300 hover:-translate-y-1 hover:border-[#B8CFE7] hover:bg-white hover:shadow-[0_18px_38px_-20px_rgba(17,57,91,0.2)]"
                >
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-white">
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    {mentor.experience && (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#000F1B]/85 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                        <FaClock className="h-2.5 w-2.5 text-[#FFBD2E]" />
                        {mentor.experience}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-grow flex-col p-5">
                    <span className="inline-block w-fit rounded-full bg-[#FFF3F0] px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#C92121]">
                      {mentor.domainSpecialist}
                    </span>

                    <h3 className="mt-3 text-[18px] font-extrabold leading-snug tracking-[-0.015em] text-[#070808]">
                      {mentor.name}
                    </h3>

                    <div className="mt-3 flex-grow space-y-1.5 text-[12.5px] text-[#535353]">
                      {mentor.designation && (
                        <p className="flex items-start gap-2">
                          <FaGraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#325E75]" />
                          <span className="font-semibold text-[#11395B]">{mentor.designation}</span>
                        </p>
                      )}
                      {mentor.qualification && (
                        <p className="flex items-start gap-2">
                          <FaGraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#325E75]" />
                          <span className="font-semibold text-[#11395B]">{mentor.qualification}</span>
                        </p>
                      )}
                      {mentor.worksAt && (
                        <p className="flex items-start gap-2">
                          <FaBriefcase className="mt-0.5 h-3 w-3 shrink-0 text-[#325E75]" />
                          <span>{mentor.worksAt}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => openBio(mentor)}
                      className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#000F1B] py-3 text-[13px] font-bold text-white transition hover:bg-[#FF3838]"
                    >
                      <span>{mentor.externalProfile ? "View Portfolio" : "View Profile"}</span>
                      {mentor.externalProfile ? (
                        <FaExternalLinkAlt className="h-2.5 w-2.5" />
                      ) : (
                        <FaArrowRight className="h-3 w-3" />
                      )}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Warm Peach CTA Band */}
      <section className="bg-[#FFF7F0] py-16 sm:py-20">
        <div className="mc-container-faq text-center">
          <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#000000] sm:text-[42px]">
            Want to mentor the next{" "}
            <MarkerText variant="underline" color="#FF3838">
              generation
            </MarkerText>
            ?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] text-[#754632] sm:text-[17px]">
            If you build production systems and love teaching practical clarity, we&apos;d love to collaborate with you.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              to="/contact"
              className="mc-btn-primary inline-flex w-full items-center justify-center gap-2 px-9 py-4 text-[15px] sm:w-auto"
            >
              Get in Touch
              <FaArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/leadership"
              className="mc-btn-secondary inline-flex w-full items-center justify-center px-8 py-4 text-[15px] sm:w-auto"
            >
              Meet Leadership
            </Link>
          </div>
        </div>
      </section>

      {/* Profile Modal */}
      <Modal
        title={null}
        open={isModalOpen}
        onCancel={closeBio}
        footer={null}
        centered
        width="92%"
        style={{ maxWidth: selectedMentor?.profileDetails ? 700 : 600 }}
        styles={{
          content: {
            borderRadius: "1.75rem",
            padding: "clamp(1.25rem, 4vw, 2.25rem)",
          },
        }}
      >
        {selectedMentor && (
          <div className="space-y-6">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-5 sm:text-left">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#EEF5FF] bg-[#F8FAFE] shadow-md">
                <img
                  src={selectedMentor.image}
                  alt={selectedMentor.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-full bg-[#FFF3F0] px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#C92121]">
                  {selectedMentor.domainSpecialist}
                </span>
                <h3 className="mt-2 text-[22px] font-extrabold leading-snug text-[#000000] sm:text-[25px]">
                  {selectedMentor.name}
                </h3>
                <div className="mt-1.5 space-y-0.5 text-[13px] font-medium text-[#535353]">
                  {selectedMentor.designation && (
                    <p>Designation: <strong className="text-[#11395B]">{selectedMentor.designation}</strong></p>
                  )}
                  {selectedMentor.qualification && (
                    <p>Qualification: <strong className="text-[#11395B]">{selectedMentor.qualification}</strong></p>
                  )}
                  {selectedMentor.worksAt && (
                    <p>Working at: <strong className="text-[#11395B]">{selectedMentor.worksAt}</strong></p>
                  )}
                  {selectedMentor.experience && (
                    <p>Experience: <strong className="text-[#FF3838]">{selectedMentor.experience}</strong></p>
                  )}
                </div>
              </div>
            </div>

            {selectedMentor.profileDetails && (
              <div className="max-h-[52vh] space-y-4 overflow-y-auto rounded-2xl border border-[#EEF2F9] bg-[#F8FAFE] p-5 text-left">
                {selectedMentor.profileDetails.summary && (
                  <div>
                    <h4 className="mb-1 text-[11px] font-extrabold uppercase tracking-wider text-[#11395B]">Summary</h4>
                    <p className="text-[13.5px] leading-relaxed text-[#242424]">{selectedMentor.profileDetails.summary}</p>
                  </div>
                )}
                {selectedMentor.profileDetails.education && (
                  <div>
                    <h4 className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#11395B]">Education</h4>
                    <ul className="list-disc space-y-1 pl-4 text-[13px] text-[#535353]">
                      {selectedMentor.profileDetails.education.map((edu, i) => (
                        <li key={i}>{edu}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedMentor.profileDetails.skills && (
                  <div>
                    <h4 className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#11395B]">Technical Skills</h4>
                    <ul className="list-disc space-y-1 pl-4 text-[13px] text-[#535353]">
                      {selectedMentor.profileDetails.skills.map((skill, i) => (
                        <li key={i}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedMentor.profileDetails.highlights && (
                  <div>
                    <h4 className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#11395B]">Key Achievements &amp; Research</h4>
                    <ul className="list-disc space-y-1 pl-4 text-[13px] text-[#535353]">
                      {selectedMentor.profileDetails.highlights.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col gap-2.5 sm:flex-row">
              {selectedMentor.bioFile && (
                <button
                  type="button"
                  onClick={() => window.open(selectedMentor.bioFile, "_blank", "noopener,noreferrer")}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF3838] py-3.5 text-[13px] font-bold text-white transition hover:bg-[#e62c2c]"
                >
                  <FaFilePdf className="h-3.5 w-3.5" />
                  View Bio
                </button>
              )}
              {selectedMentor.resume && (
                <button
                  type="button"
                  onClick={() => window.open(selectedMentor.resume, "_blank", "noopener,noreferrer")}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#000F1B] py-3.5 text-[13px] font-bold text-white transition hover:bg-[#11395B]"
                >
                  <FaFilePdf className="h-3.5 w-3.5" />
                  {selectedMentor.bioFile ? "View CV" : "View Full CV"}
                </button>
              )}
              <button
                type="button"
                onClick={closeBio}
                className="flex-1 cursor-pointer rounded-full border border-[#D6DCEE] bg-white py-3.5 text-[13px] font-bold text-[#11395B] transition hover:bg-[#F4F7FF]"
              >
                Close Profile
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Mentor;
