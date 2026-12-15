import React from "react";
import { Link } from "react-router-dom";
import { COMPANY_IMAGES } from "../../shared/ImageHelper";
import TekzowImg from "../../assets/Collaboration/Tekzow.png";
import WhiteDartImg from "../../assets/Collaboration/whiteDart.png";
import NskdImg from "../../assets/Collaboration/NSKD.jpeg";
import ZeonyImg from "../../assets/Collaboration/zeony_technologies29_cover.jpg";
import LennozTechImg from "../../assets/Collaboration/lennoz_tech.jpg";

const ACTIVE_HIRING_PARTNERS = [
  { name: "Lennoz Tech", img: LennozTechImg, category: "Active Hiring Partner" },
  { name: "Tekzow", img: TekzowImg, category: "Collaboration Partner" },
  { name: "WhiteDart", img: WhiteDartImg, category: "Collaboration Partner" },
  { name: "NSKD", img: NskdImg, category: "Collaboration Partner" },
  { name: "Zeony Technologies", img: ZeonyImg, category: "Collaboration Partner" },
  { name: "Infosys", category: "Enterprise IT" },
  { name: "TCS", category: "Enterprise IT" },
  { name: "Amazon", category: "Global Tech" },
  { name: "Flipkart", category: "E-Commerce" },
  { name: "AIIEV India", category: "EV & Mobility" },
  { name: "Genisys Group", category: "Technology & BPM" },
  { name: "Bharathi Agri", category: "AgriTech" },
  { name: "GrowMore.net", category: "Active Hiring Partner" },
  { name: "CashandFlow", category: "Active Hiring Partner" },
];

const HiringPartners = () => {
  return (
    <div className="min-h-screen w-screen relative left-1/2 -translate-x-1/2 -mt-[155px] sm:-mt-[165px] lg:-mt-[175px] pt-[180px] sm:pt-[190px] lg:pt-[200px] pb-20 bg-[#FDFBF7] text-slate-900 font-sans overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-blue-700 bg-blue-100/80 border border-blue-200 px-4 py-1.5 rounded-full mb-5">
            Our Network
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6 text-slate-900">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Hiring Partners
            </span>
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We collaborate with leading enterprises, global tech giants, and
            fast-growing startups to connect our skilled learners with
            rewarding career opportunities.
          </p>
        </div>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 sm:gap-6">
          {COMPANY_IMAGES.map((company) => (
            <div
              key={company.id}
              className="group bg-white rounded-2xl p-6 flex items-center justify-center h-28 sm:h-32 shadow-sm hover:shadow-md border border-slate-200/80 hover:border-blue-400/60 hover:-translate-y-1 transition-all duration-300"
            >
              <img
                src={company.img}
                alt={`Hiring Partner ${company.id}`}
                loading="lazy"
                className="max-h-16 sm:max-h-20 max-w-full object-contain filter grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
              />
            </div>
          ))}
        </div>

        {/* Active Hiring Partners Section */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-emerald-700 bg-emerald-100/80 border border-emerald-200 px-4 py-1.5 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Actively Recruiting
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Active{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Hiring Partners
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 sm:gap-6">
            {ACTIVE_HIRING_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="group bg-white rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[140px] shadow-sm hover:shadow-md border border-slate-200/80 hover:border-emerald-400/60 hover:-translate-y-1 transition-all duration-300"
              >
                {partner.img ? (
                  <img
                    src={partner.img}
                    alt={partner.name}
                    loading="lazy"
                    className="max-h-14 max-w-full object-contain mb-3 group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="text-lg sm:text-xl font-extrabold text-slate-800 group-hover:text-blue-700 transition-colors mb-2">
                    {partner.name}
                  </div>
                )}
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {partner.img ? partner.name : partner.category}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center bg-white border border-slate-200/80 shadow-sm rounded-3xl p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-slate-900">
            Want to Hire Our Talent?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto mb-7">
            Partner with Accenlearn to access job-ready graduates trained in
            cutting-edge technologies and industry best practices.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-7 py-3.5 rounded-xl shadow-[0_8px_25px_rgba(79,70,229,0.25)] hover:-translate-y-0.5 transition-all duration-200 text-sm"
            >
              Partner With Us
            </Link>
            <Link
              to="/internship"
              className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-800 font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 text-sm"
            >
              Explore Internships
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HiringPartners;
