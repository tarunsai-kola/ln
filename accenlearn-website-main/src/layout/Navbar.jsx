import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Drawer } from "antd";
import { IMAGE_HELPER } from "../shared/ImageHelper";
import { RiArrowDownSLine, RiArrowRightLine, RiCloseLine, RiMenu3Fill } from "react-icons/ri";
import AdvancedApplyPopup from "../components/AdvancedApplyPopup";
import "../pages/workshop/masterclass/masterclassTheme.css";

const PROGRAM_GROUPS = [
  {
    key: "tech",
    label: "Tech / IT",
    badge: "16",
    bg: "#ECF3F7",
    pillText: "#1D4463",
    twoCol: true,
    items: [
      { name: "Artificial Intelligence", path: "/programs/tech/artificial-intelligence" },
      { name: "Data Structures & Algorithms", path: "/programs/tech/data-structures-and-algorithms" },
      { name: "Full Stack Software Dev", path: "/programs/tech/full-stack-software-development" },
      { name: "Machine Learning", path: "/programs/tech/machine-learning" },
      { name: "Data Science", path: "/programs/tech/data-science" },
      { name: "Cloud Computing", path: "/programs/tech/cloud-computing" },
      { name: "Cyber Security", path: "/programs/tech/cyber-security" },
      { name: "Data Analytics", path: "/programs/tech/data-analytics" },
      { name: "DevOps", path: "/programs/tech/devops" },
      { name: "SQL", path: "/programs/tech/sql" },
      { name: "UI/UX Design", path: "/programs/tech/ui-ux-design" },
      { name: "Embedded Systems", path: "/programs/tech/embedded-systems" },
      { name: "VLSI Design", path: "/programs/tech/vlsi-design" },
      { name: "Android App Development", path: "/programs/tech/android-app-development" },
      { name: "IoT & Robotics", path: "/programs/tech/iot-robotics" },
      { name: "AutoCAD", path: "/programs/tech/autocad" },
    ],
  },
  {
    key: "management",
    label: "Management",
    badge: "6",
    bg: "#FFF7F0",
    pillText: "#8C3D00",
    twoCol: false,
    items: [
      { name: "Digital Marketing", path: "/programs/management/digital-marketing" },
      { name: "Human Resource", path: "/programs/management/human-resource" },
      { name: "Finance", path: "/programs/management/finance" },
      { name: "Business Analytics", path: "/programs/management/business-analytics" },
      { name: "Stock Market", path: "/programs/management/stock-market" },
      { name: "Graphics Designing", path: "/programs/management/graphics-designing" },
    ],
  },
  {
    key: "medical",
    label: "Medical",
    badge: "2",
    bg: "#ECF7F5",
    pillText: "#0B4045",
    twoCol: false,
    items: [
      { name: "Psychology", path: "/programs/medical/psychology" },
      { name: "Medical Coding", path: "/programs/medical/medical-coding" },
    ],
  },
];

const TEAM_ITEMS = [
  {
    name: "Mentor",
    desc: "Industry practitioners guiding every cohort",
    path: "/mentor",
  },
  {
    name: "Leadership",
    desc: "Founders, CEO & core strategic team",
    path: "/leadership",
  },
  {
    name: "Collaboration",
    desc: "Corporate, research & technology partners",
    path: "/collaboration",
  },
];

const DIRECT_LINKS = [
  { name: "Internship", path: "/internship-apply" },
  { name: "Alumni", path: "/alumni" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [mobileGroup, setMobileGroup] = useState("tech");
  const [openDropdown, setOpenDropdown] = useState(null);
  const closeTimerRef = useRef(null);
  const navBarRef = useRef(null);
  const location = useLocation();

  const portalLoginUrl = `${import.meta.env.VITE_PORTAL_URL || "http://localhost:5174"}/login`;

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (name) => {
    clearCloseTimer();
    setOpenDropdown(name);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

  const closeMenuNow = () => {
    clearCloseTimer();
    setOpenDropdown(null);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        clearCloseTimer();
        setOpenDropdown(null);
      }
    };
    const handleOutsideClick = (e) => {
      if (navBarRef.current && !navBarRef.current.contains(e.target)) {
        clearCloseTimer();
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      clearCloseTimer();
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const isProgramsActive = location.pathname.startsWith("/programs/");
  const isTeamActive =
    location.pathname === "/mentor" ||
    location.pathname === "/leadership" ||
    location.pathname === "/collaboration";

  const handleGetStartedClick = () => {
    setShowPopup(true);
  };

  return (
    <header
      className={`mc-root mc-nav-shell fixed top-0 left-0 z-50 w-full select-none bg-transparent transition-all duration-300 ${
        isScrolled ? "pt-2 pb-1" : "pt-3 pb-1 sm:pt-3.5"
      }`}
    >
      <div className="mc-container">
        <div
          ref={navBarRef}
          className={`relative flex items-center justify-between gap-4 rounded-full border bg-white/95 px-4 backdrop-blur-xl transition-all duration-300 sm:px-5 lg:px-6 ${
            isScrolled
              ? "h-[60px] border-[#D6DCEE] shadow-[0_14px_38px_-16px_rgba(17,57,91,0.22)]"
              : "h-[66px] border-[#E6ECF6] shadow-[0_10px_30px_-14px_rgba(17,57,91,0.14)]"
          }`}
        >
          {/* Left Logo */}
          <Link
            to="/"
            className="group flex shrink-0 items-center focus:outline-none"
            aria-label="AccenLearn Home"
          >
            <img
              src={IMAGE_HELPER.LOGO}
              alt="ACCENLEARN Logo"
              className={`w-auto object-contain transition-all duration-200 group-hover:scale-[1.03] ${
                isScrolled ? "h-[34px] sm:h-[38px]" : "h-[38px] sm:h-[42px]"
              }`}
            />
          </Link>

          {/* Center Single-Line Desktop Navigation */}
          <nav className="hidden h-full items-center gap-1 lg:flex xl:gap-1.5" aria-label="Primary">
            {/* Programs Mega-Dropdown */}
            <div
              className="flex h-full items-center"
              onMouseEnter={() => openMenu("programs")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "programs"}
                onClick={() =>
                  openDropdown === "programs" ? closeMenuNow() : openMenu("programs")
                }
                className={`mc-nav-link inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-bold xl:px-4 ${
                  isProgramsActive || openDropdown === "programs" ? "mc-nav-link-active" : ""
                }`}
              >
                <span>Programs</span>
                <RiArrowDownSLine
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openDropdown === "programs" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Mega-Menu Panel (flush from bottom edge of navbar pill, zero dead gap) */}
              <div
                onMouseEnter={() => openMenu("programs")}
                onMouseLeave={scheduleClose}
                className={`absolute left-1/2 top-full z-50 w-[min(94vw,1060px)] -translate-x-1/2 pt-2 transition-all duration-200 ${
                  openDropdown === "programs"
                    ? "pointer-events-auto visible translate-y-0 opacity-100"
                    : "pointer-events-none invisible translate-y-1.5 opacity-0"
                }`}
              >
                <div className="rounded-[28px] border border-[#D6DCEE] bg-white p-5 shadow-[0_24px_64px_-20px_rgba(17,57,91,0.24)] sm:p-6">
                  <div className="grid grid-cols-12 gap-5">
                    {/* Tech / IT (spans 6 cols, 2 sub-columns) */}
                    {PROGRAM_GROUPS.map((group) => (
                      <div
                        key={group.key}
                        className={group.twoCol ? "col-span-6" : group.key === "management" ? "col-span-3" : "col-span-3 flex flex-col justify-between"}
                      >
                        <div>
                          <div
                            className="mb-3 flex items-center justify-between rounded-xl px-3 py-2"
                            style={{ backgroundColor: group.bg }}
                          >
                            <span
                              className="text-[12px] font-extrabold uppercase tracking-[0.08em]"
                              style={{ color: group.pillText }}
                            >
                              {group.label}
                            </span>
                            <span
                              className="rounded-full bg-white/85 px-2 py-0.5 text-[11px] font-extrabold"
                              style={{ color: group.pillText }}
                            >
                              {group.badge}
                            </span>
                          </div>

                          <div className={group.twoCol ? "grid grid-cols-2 gap-1" : "flex flex-col gap-1"}>
                            {group.items.map((subItem) => {
                              const isActive = location.pathname === subItem.path;
                              return (
                                <Link
                                  key={subItem.path}
                                  to={subItem.path}
                                  onClick={closeMenuNow}
                                  className={`mc-nav-sublink flex items-center gap-2 rounded-xl px-3 py-2 text-[13px] font-semibold leading-snug ${
                                    isActive ? "mc-nav-sublink-active" : ""
                                  }`}
                                >
                                  <span
                                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                      isActive ? "bg-[#FF3838]" : "bg-[#D6DCEE]"
                                    }`}
                                  />
                                  <span className="truncate">{subItem.name}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>

                        {group.key === "medical" && (
                          <div className="mt-4 rounded-2xl bg-[#000F1B] p-4 text-white">
                            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#FF8A8A]">
                              Internship Track
                            </p>
                            <p className="mt-1 text-[13px] font-semibold leading-snug text-[#EEF5FF]">
                              15 days, 30 days, or 2-3 months options.
                            </p>
                            <Link
                              to="/internship-apply"
                              onClick={closeMenuNow}
                              className="mc-btn-primary mt-3 inline-flex w-full items-center justify-center gap-1.5 px-4 py-2 text-[12.5px]"
                            >
                              <span>Apply Now</span>
                              <RiArrowRightLine className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Our Team Dropdown */}
            <div
              className="relative flex h-full items-center"
              onMouseEnter={() => openMenu("team")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "team"}
                onClick={() =>
                  openDropdown === "team" ? closeMenuNow() : openMenu("team")
                }
                className={`mc-nav-link inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-bold xl:px-4 ${
                  isTeamActive || openDropdown === "team" ? "mc-nav-link-active" : ""
                }`}
              >
                <span>Our Team</span>
                <RiArrowDownSLine
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openDropdown === "team" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                onMouseEnter={() => openMenu("team")}
                onMouseLeave={scheduleClose}
                className={`absolute left-0 top-full z-50 w-[300px] pt-2 transition-all duration-200 ${
                  openDropdown === "team"
                    ? "pointer-events-auto visible translate-y-0 opacity-100"
                    : "pointer-events-none invisible translate-y-1.5 opacity-0"
                }`}
              >
                <div className="rounded-[22px] border border-[#D6DCEE] bg-white p-2.5 shadow-[0_22px_54px_-18px_rgba(17,57,91,0.22)]">
                  {TEAM_ITEMS.map((subItem) => {
                    const isActive = location.pathname === subItem.path;
                    return (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        onClick={closeMenuNow}
                        className={`mc-nav-sublink block rounded-2xl px-4 py-3 ${
                          isActive ? "mc-nav-sublink-active" : ""
                        }`}
                      >
                        <div className="flex items-center justify-between text-[14px] font-extrabold">
                          <span>{subItem.name}</span>
                          <RiArrowRightLine className="h-3.5 w-3.5 opacity-60" />
                        </div>
                        <p className="mt-0.5 text-[12px] font-medium text-[#707070]">
                          {subItem.desc}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Direct Single-Line Links */}
            {DIRECT_LINKS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`mc-nav-link whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-bold xl:px-4 ${
                    isActive ? "mc-nav-link-active" : ""
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Pills */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <a
              href={portalLoginUrl}
              className="mc-btn-secondary inline-flex items-center justify-center whitespace-nowrap px-4 py-2 text-[13.5px] xl:px-5"
            >
              User Login
            </a>
            <button
              type="button"
              onClick={handleGetStartedClick}
              className="mc-btn-primary inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap px-5 py-2 text-[13.5px] xl:px-6"
            >
              <span>Get Started</span>
              <RiArrowRightLine className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D6DCEE] bg-[#F8FAFE] text-[#11395B] transition hover:border-[#11395B] hover:bg-white lg:hidden"
            aria-label="Open menu"
          >
            <RiMenu3Fill className="text-xl" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Drawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        placement="right"
        width={320}
        className="mc-root mc-drawer"
        styles={{
          body: { backgroundColor: "#FFFFFF", padding: "18px 20px 24px" },
          header: {
            backgroundColor: "#FFFFFF",
            borderBottom: "1px solid #EEF2F9",
            padding: "16px 20px",
          },
        }}
        closeIcon={
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F8FAFE] text-[#11395B]">
            <RiCloseLine className="text-xl" />
          </span>
        }
        title={
          <img
            src={IMAGE_HELPER.LOGO}
            alt="ACCENLEARN Logo"
            className="h-[32px] w-auto object-contain"
          />
        }
      >
        <div className="mc-root mc-drawer flex h-full flex-col justify-between gap-6">
          <div className="space-y-2">
            {/* Collapsible Program Track Accordions */}
            <div className="px-2 pb-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#707070]">
              Programs
            </div>
            {PROGRAM_GROUPS.map((group) => {
              const isOpen = mobileGroup === group.key;
              return (
                <div
                  key={group.key}
                  className="overflow-hidden rounded-2xl border border-[#EEF2F9] bg-[#F8FAFE]"
                >
                  <button
                    type="button"
                    onClick={() => setMobileGroup(isOpen ? "" : group.key)}
                    className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left"
                  >
                    <span className="flex items-center gap-2 text-[14.5px] font-extrabold text-[#11395B]">
                      {group.label}
                      <span
                        className="rounded-full px-2 py-0.5 text-[11px] font-bold"
                        style={{ backgroundColor: group.bg, color: group.pillText }}
                      >
                        {group.badge}
                      </span>
                    </span>
                    <RiArrowDownSLine
                      className={`h-5 w-5 text-[#11395B] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="space-y-1 border-t border-[#EEF2F9] bg-white p-2">
                      {group.items.map((subItem) => {
                        const isActive = location.pathname === subItem.path;
                        return (
                          <Link
                            key={subItem.path}
                            to={subItem.path}
                            onClick={() => setMenuOpen(false)}
                            className={`mc-nav-sublink block rounded-xl px-3 py-2 text-[13.5px] font-semibold ${
                              isActive ? "mc-nav-sublink-active" : ""
                            }`}
                          >
                            {subItem.name}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Our Team */}
            <div className="px-2 pt-3 pb-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#707070]">
              Our Team
            </div>
            <div className="space-y-1">
              {TEAM_ITEMS.map((subItem) => {
                const isActive = location.pathname === subItem.path;
                return (
                  <Link
                    key={subItem.path}
                    to={subItem.path}
                    onClick={() => setMenuOpen(false)}
                    className={`mc-nav-sublink flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[14.5px] font-bold ${
                      isActive ? "mc-nav-sublink-active" : ""
                    }`}
                  >
                    <span>{subItem.name}</span>
                    <RiArrowRightLine className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}
            </div>

            {/* Direct Links */}
            <div className="px-2 pt-3 pb-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#707070]">
              Quick Links
            </div>
            <div className="space-y-1">
              {DIRECT_LINKS.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={`mc-nav-sublink flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[14.5px] font-bold ${
                      isActive ? "mc-nav-sublink-active" : ""
                    }`}
                  >
                    <span>{item.name}</span>
                    <RiArrowRightLine className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-[#EEF2F9] pt-5">
            <a
              href={portalLoginUrl}
              className="mc-btn-secondary inline-flex w-full items-center justify-center py-3 text-[14px]"
            >
              User Login
            </a>
            <button
              type="button"
              onClick={() => {
                handleGetStartedClick();
                setMenuOpen(false);
              }}
              className="mc-btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-1.5 py-3 text-[14px]"
            >
              <span>Get Started</span>
              <RiArrowRightLine className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Drawer>

      {showPopup && <AdvancedApplyPopup onClose={() => setShowPopup(false)} />}
    </header>
  );
};

export default Navbar;
