import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRight, FaCheckCircle, FaWhatsapp } from "react-icons/fa";
import { CONTACT_INFO, NAV_ITEMS, SOCIAL_ITEMS } from "../shared/data";
import logo from "../assets/logo.png";
import "../pages/workshop/masterclass/masterclassTheme.css";

const COMPANY_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Mentors", to: "/mentor" },
  { label: "Leadership", to: "/leadership" },
  { label: "Collaboration", to: "/collaboration" },
  { label: "Hiring Partners", to: "/hiring-partners" },
  { label: "Alumni", to: "/alumni" },
  { label: "Internship", to: "/internship-apply" },
  { label: "Contact", to: "/contact" },
  { label: "Blogs", to: "/resources/blogs" },
  { label: "FAQ", to: "/resources/faq" },
  { label: "Terms & Conditions", to: "/terms" },
];

const Footer = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const programsItem = NAV_ITEMS.find((item) => item.name === "Programs");
  const techPrograms = programsItem?.children?.[0]?.children || [];
  const otherCategories = programsItem?.children?.slice(1) || [];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail("");
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 3500);
  };

  return (
    <footer className="mc-root mc-footer mc-grid-dark relative w-full overflow-hidden border-t border-white/10 text-white">
      <div className="mc-container relative z-10 py-14 sm:py-16 lg:py-20">
        {/* Top Brand + Quick Action Card */}
        <div className="grid grid-cols-1 items-center gap-10 border-b border-white/10 pb-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Brand, mission, contact & social */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center rounded-2xl bg-white px-4 py-2.5 shadow-lg transition hover:scale-[1.02]">
              <Link to="/" className="inline-flex items-center">
                <img src={logo} alt="AccenLearn" className="h-8 w-auto object-contain sm:h-9" />
              </Link>
            </div>

            <h2 className="mt-6 text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-[36px]">
              Learn practical skills.{" "}
              <span className="mc-serif font-semibold text-[#B8CFE7]">
                Build real careers.
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#D6DCEE]/85">
              Industry-aligned programs across Tech, Management, and Healthcare — combining live mentorship, hands-on capstones, and dedicated placement support.
            </p>

            {/* Contact Pills */}
            <div className="mt-6 flex flex-wrap gap-3">
              {CONTACT_INFO.map((res) => {
                const href = res.type === "email" ? `mailto:${res.value}` : `tel:${res.value.replace(/\s+/g, "")}`;
                return (
                  <a
                    key={res.id}
                    href={href}
                    className="mc-footer-pill inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-semibold"
                  >
                    <res.icon size={13} className="text-[#FF6B6B]" />
                    <span>{res.value}</span>
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {SOCIAL_ITEMS.map((social) => (
                <a
                  key={social.id}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="mc-footer-social flex h-10 w-10 items-center justify-center rounded-full"
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Crisp Stay Updated & Actions Card */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="rounded-[26px] border border-white/15 bg-white/[0.05] p-6 backdrop-blur-sm sm:p-8">
              <span className="inline-block rounded-full bg-[#FF3838]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF8C8C]">
                Stay Updated
              </span>
              <h3 className="mt-3 text-[22px] font-extrabold text-white sm:text-[24px]">
                Get cohort dates, free workshops &amp; guides
              </h3>
              <p className="mt-1.5 text-[14px] text-[#B8CFE7]/85">
                Zero spam — only practical learning updates and placement alerts.
              </p>

              <form onSubmit={handleSubscribe} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 rounded-full border border-white/15 bg-[#000F1B]/80 px-5 py-3.5 text-[14px] text-white placeholder:text-white/40 outline-none transition focus:border-[#FF3838]"
                />
                <button
                  type="submit"
                  className="mc-btn-primary inline-flex cursor-pointer items-center justify-center gap-2 px-7 py-3.5 text-[14px]"
                >
                  {subscribed ? (
                    <>
                      <FaCheckCircle className="h-3.5 w-3.5" />
                      Subscribed
                    </>
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </form>

              <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate("/internship-apply")}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-bold text-[#000F1B] transition hover:bg-[#EEF5FF]"
                >
                  Apply for Internship
                  <FaArrowRight className="h-3 w-3" />
                </button>
                <a
                  href="https://wa.me/9344322482"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mc-btn-ghost-dark inline-flex flex-1 items-center justify-center gap-2 px-6 py-3 text-[14px]"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#4ADE80]" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-Column Directory (zero duplicate link clutter) */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Tech/IT Programs split across 2 neat columns */}
          <div className="sm:col-span-2 lg:col-span-6">
            <h4 className="mb-4 text-[12px] font-bold uppercase tracking-[0.16em] text-[#B8CFE7]">
              Tech / IT Programs ({techPrograms.length})
            </h4>
            <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {techPrograms.map((subItem) => (
                <Link
                  key={subItem.id}
                  to={subItem.link}
                  className="mc-footer-link group inline-flex items-center gap-2 text-[14px] font-medium"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/20 transition group-hover:bg-[#FF3838]" />
                  <span>{subItem.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Management & Healthcare */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 text-[12px] font-bold uppercase tracking-[0.16em] text-[#B8CFE7]">
              Management &amp; Healthcare
            </h4>
            <div className="space-y-5">
              {otherCategories.map((cat) => (
                <div key={cat.id}>
                  <p className="mb-2 text-[12px] font-bold text-white/90">{cat.name}</p>
                  <div className="flex flex-col gap-2">
                    {cat.children?.map((subItem) => (
                      <Link
                        key={subItem.id}
                        to={subItem.link}
                        className="mc-footer-link group inline-flex items-center gap-2 text-[14px] font-medium"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/20 transition group-hover:bg-[#FF3838]" />
                        <span>{subItem.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Company & Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 text-[12px] font-bold uppercase tracking-[0.16em] text-[#B8CFE7]">
              Company &amp; Resources
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
              {COMPANY_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="mc-footer-link group inline-flex items-center gap-2 text-[14px] font-medium"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/20 transition group-hover:bg-[#FF3838]" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-[13px] font-medium text-white/55">
            © {new Date().getFullYear()} AccenLearn Solutions. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[13px] text-white/55">
            <Link to="/terms" className="mc-footer-link hover:underline underline-offset-4">
              Terms &amp; Conditions
            </Link>
            <span className="hidden text-white/20 sm:inline">•</span>
            <span>Empowering Learning Worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
