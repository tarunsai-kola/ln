import React from "react";
import { COMPANY_IMAGES } from "../../../shared/ImageHelper";
import { HIRING_DATA2, SPONSERS_DATA } from "../../../shared/data";
import collabImg from "../../../assets/about_collab.png";
import mentorImg from "../../../assets/about_mentor.png";
import strengthCoursesImg from "../../../assets/strength_courses.png";
import strengthExpertsImg from "../../../assets/strength_experts.png";
import strengthProjectsImg from "../../../assets/strength_projects.png";
import strengthPlacementImg from "../../../assets/strength_placement.png";
import { MarkerText, SectionPill } from "../../workshop/masterclass/MarkerText";

const STRENGTHS = [
  { title: "Industry-Leading Courses", desc: "24 structured tracks across Tech, Management & Healthcare.", img: strengthCoursesImg },
  { title: "Learn from Experts", desc: "Practitioners mentoring real builds, not just slides.", img: strengthExpertsImg },
  { title: "Hands-On Experience", desc: "Production capstones, case studies, and code reviews.", img: strengthProjectsImg },
  { title: "Placement Support", desc: "ATS resumes, mock rounds, and 500+ hiring partners.", img: strengthPlacementImg },
];

const HomeAboutSection = () => {
  const logos = COMPANY_IMAGES.slice(0, 24);

  return (
    <>
      {/* Accreditations Strip */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mc-container">
          <p className="mb-5 text-center text-[13px] font-bold uppercase tracking-[0.16em] text-[#4D4D4D]">
            We Are Accredited By
          </p>
          <div className="mc-soft-card rounded-[20px] bg-[#F8FAFE] px-6 py-7 sm:px-10">
            <div className="grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-4">
              {SPONSERS_DATA.map((item) => (
                <img
                  key={item.id}
                  src={item.pic}
                  alt={`Accreditation badge ${item.id}`}
                  loading="lazy"
                  className="h-14 w-auto object-contain opacity-90 transition hover:scale-105 hover:opacity-100 sm:h-16"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Placed Alumni Companies Marquee */}
      <section className="bg-white pb-12 sm:pb-16">
        <div className="mc-container">
          <p className="mb-5 text-center text-[13px] font-bold uppercase tracking-[0.16em] text-[#4D4D4D]">
            300+ Alumni Placed at Leading Companies
          </p>
          <div className="mc-halo-card overflow-hidden rounded-[20px] bg-white py-6">
            <div className="mc-fade-edges overflow-hidden">
              <div className="mc-logo-track flex items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
                {[...logos, ...logos].map((company, idx) => (
                  <img
                    key={`h-${company.id}-${idx}`}
                    src={company.img}
                    alt={`Hiring company ${company.id}`}
                    loading="lazy"
                    className="h-9 w-auto max-w-[130px] shrink-0 object-contain opacity-80 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:h-11"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Storytelling Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mc-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <SectionPill tone="ice">About AccenLearn</SectionPill>
              <h2 className="mt-5 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#000000] sm:text-[44px] lg:text-[48px]">
                Transforming education into{" "}
                <MarkerText variant="underline" color="#FF3838">
                  successful careers
                </MarkerText>
              </h2>

              <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-[#535353]">
                <p>
                  AccenLearn is a career-focused ed-tech platform dedicated to bridging the gap between classroom learning and real-world industry demands through practical skills, internships, and personalized mentorship.
                </p>
                <p className="font-medium text-[#23201B]">
                  Education isn&apos;t just about collecting certificates — it&apos;s about building real projects, earning verified credibility, and stepping confidently into your dream role.
                </p>
              </div>

              {/* Compact Why Choose Us tiles */}
              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {HIRING_DATA2.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3.5 rounded-[16px] border border-[#E6ECF6] bg-[#F8FAFE] p-4 transition hover:-translate-y-0.5 hover:border-[#B8CFE7] hover:bg-white"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#000F1B] text-white">
                        <Icon size={17} />
                      </span>
                      <p className="text-[14px] font-bold text-[#11395B]">
                        {item.content.trim()}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Clean Overlapping Photo Composition */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto h-[380px] max-w-[600px] sm:h-[460px] lg:max-w-none">
                <div className="mc-halo-card absolute right-0 top-0 h-[82%] w-[88%] overflow-hidden rounded-[28px] border-4 border-white bg-white">
                  <img
                    src={collabImg}
                    alt="Students collaborating on projects"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="absolute bottom-0 left-0 h-[56%] w-[58%] overflow-hidden rounded-[24px] border-4 border-white bg-white shadow-[0_24px_50px_-16px_rgba(0,15,27,0.3)]">
                  <img
                    src={mentorImg}
                    alt="Industry mentor guiding learners"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4 Strength Cards */}
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STRENGTHS.map((card, idx) => {
              const tints = ["#ECF3F7", "#F7F4EC", "#ECF7F5", "#FFEADB"];
              return (
                <div
                  key={card.title}
                  className="group overflow-hidden rounded-[24px] border-2 border-white p-3 shadow-[0_12px_32px_-20px_rgba(17,57,91,0.18)] transition duration-300 hover:-translate-y-1"
                  style={{ backgroundColor: tints[idx % tints.length] }}
                >
                  <div className="h-44 w-full overflow-hidden rounded-[18px]">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-2 pb-2 pt-4">
                    <h3 className="text-[17px] font-extrabold text-[#11395B]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#535353]">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeAboutSection;
