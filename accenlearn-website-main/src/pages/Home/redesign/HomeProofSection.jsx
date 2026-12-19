import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Modal } from "antd";
import { FaArrowRight, FaCertificate, FaChevronDown, FaExternalLinkAlt, FaStar, FaWhatsapp } from "react-icons/fa";
import { IMAGE_HELPER } from "../../../shared/ImageHelper";
import FAQImg from "../../../assets/FAQ/FAQimg.png";
import AdvancedApplyPopup from "../../../components/AdvancedApplyPopup";
import { trackEvent } from "../../../utils/analytics";
import { MarkerText, SectionPill } from "../../workshop/masterclass/MarkerText";

// Real AccenLearn alumni outcomes (all bundled local images & certificates)
const ALUMNI_STORIES = [
  { name: "Nandha Kumar", role: "Full Stack Web Development", placedAt: "Tekzow", quote: "I gained hands-on experience with the MERN stack, from building responsive front-ends to architecting robust back-end systems, which was pivotal for my career.", image: IMAGE_HELPER.NANDHA_IMG, cert: IMAGE_HELPER.NANDHA_CERT },
  { name: "Aravind R", role: "DevOps Engineer", placedAt: "GLOBUSSOFT", quote: "Mastering CI/CD pipelines and Kubernetes at AccenLearn was a breakthrough for my career. The hands-on labs gave me practical cloud operations confidence.", image: IMAGE_HELPER.ARVIND, cert: IMAGE_HELPER.ARVIND_CERT, offer: IMAGE_HELPER.ARVIND_OFFER },
  { name: "Ajith Kumar", role: "Data Structures & Algorithms", placedAt: "Tech Solutions Ltd", quote: "Perfectly structured from basic complexity analysis to advanced graph algorithms — helping me land my first role in software engineering.", image: IMAGE_HELPER.AJIT, cert: IMAGE_HELPER.AJITH_CERT },
  { name: "Adharsha", role: "Digital Marketing Specialist", placedAt: "Marketing Pro Agency", quote: "From SEO to social growth strategies, the hands-on campaigns helped me build a real professional edge in the industry.", image: IMAGE_HELPER.ADHARSHA, cert: IMAGE_HELPER.ADHARSHA_CERT },
  { name: "Madhu", role: "Machine Learning", placedAt: "Tech Innovation Hub", quote: "Deep dive into neural networks and predictive modeling with real datasets helped me build a strong portfolio and secure my AI role.", image: IMAGE_HELPER.MADHU, cert: IMAGE_HELPER.MADHU_CERT },
  { name: "Akshita", role: "Certified Medical Coder", placedAt: "Global Health Solutions", quote: "The practical ICD-10 and CPT coding sessions were essential in preparing me for a professional healthcare administration career.", image: IMAGE_HELPER.AKSHITA, cert: IMAGE_HELPER.AKSHITA_CERT },
  { name: "Arun Kumar", role: "Finance", placedAt: "Muthoot Finance", quote: "Essential hands-on skills in financial modeling and real-world scenarios helped me advance straight into my finance role.", image: IMAGE_HELPER.ARUN_IMG, cert: IMAGE_HELPER.ARUN_CERT },
  { name: "Santhosh C", role: "Cloud Computing", placedAt: "Cloud Solutions Provider", quote: "Hands-on labs and expert mentorship helped me understand complex cloud architectures and implement them cleanly.", image: IMAGE_HELPER.SANTHOSH_IMG, cert: IMAGE_HELPER.SANTHOSH_CERT },
  { name: "Om Amol Kusanale", role: "Finance Specialist", placedAt: "Shri Jinnappanna Credit", quote: "The deep dive into financial modeling and strategic analysis gave me the skills and confidence to secure my role.", image: IMAGE_HELPER.OM_IMG, cert: IMAGE_HELPER.OM_CERT },
];

const HOME_FAQS = {
  "Full Stack Software Development": [
    { q: "Which stack is taught?", a: "Modern TypeScript, React 19, Next.js, Node.js, Express/NestJS, PostgreSQL, MongoDB, Redis, Docker, and cloud deployment." },
    { q: "Will I build real-world projects?", a: "Yes — you ship 5 production capstones including a multi-tenant SaaS app with auth, RBAC, and billing." },
    { q: "Is prior coding experience required?", a: "No. Module 1 builds HTML, CSS, JavaScript, Git, and TypeScript foundations from scratch." },
  ],
  "Artificial Intelligence": [
    { q: "What core areas are covered?", a: "Deep learning with PyTorch 2.x, Transformers, LoRA fine-tuning, enterprise RAG, multi-agent systems, and vLLM serving." },
    { q: "Are live sessions recorded?", a: "Yes — lifetime dashboard access to every recorded class and notebook." },
    { q: "Is placement assistance included?", a: "Yes, Career Advancement includes mock AI/ML interviews, ATS resumes, and 500+ hiring partners." },
  ],
  "Data Science & Analytics": [
    { q: "What tools will I learn?", a: "Advanced Excel, SQL, Power BI, Tableau, Python Pandas, statistics, and predictive modeling." },
    { q: "Is this suitable for non-tech students?", a: "Yes — Data Analytics and Business Analytics welcome commerce, management, and beginner backgrounds." },
    { q: "Will I build portfolio dashboards?", a: "Yes — you finish with multiple executive-grade dashboards and business case decks." },
  ],
  "Cloud & DevOps": [
    { q: "Which tools & clouds are covered?", a: "AWS, Azure fundamentals, Docker, Kubernetes, GitHub Actions, Terraform, ArgoCD, Prometheus, and Grafana." },
    { q: "Do I need prior sysadmin experience?", a: "No — Module 1 starts cleanly with Linux CLI, networking, CIDR, and Git fundamentals." },
    { q: "What certificates are included?", a: "AccenLearn completion certificate plus ISO & official IBM-certified workshop pathway." },
  ],
  "Cyber Security": [
    { q: "Is everything strictly ethical?", a: "Yes — all labs run inside safe, isolated sandboxes following ethical disclosure standards." },
    { q: "Are both offensive & defensive covered?", a: "Yes — OWASP web pentesting, Burp Suite, SIEM/SOC hunting, cloud security, and DevSecOps." },
    { q: "Can beginners join?", a: "Yes — Linux and networking basics are covered right in Module 1." },
  ],
  "Management & Healthcare": [
    { q: "Which programs fall here?", a: "Digital Marketing, Human Resource, Finance, Business Analytics, Stock Market, Graphics Designing, Medical Coding, and Psychology." },
    { q: "Does Medical Coding prepare for CPC?", a: "Yes — ICD-10-CM, CPT, HCPCS Level II, modifiers, HIPAA, and timed mock exams align with CPC prep." },
    { q: "Can I upgrade my enrollment tier later?", a: "Yes — start Self-Guided or Instructor-Led and upgrade anytime by paying the difference." },
  ],
};

const HomeProofSection = () => {
  const navigate = useNavigate();
  const [showAllAlumni, setShowAllAlumni] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [selectedDomain, setSelectedDomain] = useState("Full Stack Software Development");
  const [openFaq, setOpenFaq] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showApply, setShowApply] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const visibleAlumni = showAllAlumni ? ALUMNI_STORIES : ALUMNI_STORIES.slice(0, 6);

  const openDocument = (url, title, student) => {
    if (window.innerWidth < 1024) {
      navigate("/preview", { state: { url, title, student } });
    } else {
      setPreviewDoc({ url, title, student });
    }
  };

  return (
    <>
      {/* Periwinkle Alumni Proof Band */}
      <section
        className="py-16 sm:py-24"
        style={{ background: "linear-gradient(180deg, #EAEDFF 0%, #F4F7FF 100%)" }}
      >
        <div className="mc-container">
          <div className="text-center">
            <SectionPill tone="blush">Verified Alumni Outcomes</SectionPill>
            <h2 className="mx-auto mt-5 max-w-3xl text-[32px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#000000] sm:text-[44px]">
              Real learners,{" "}
              <MarkerText variant="underline" color="#FF3838">
                real proof
              </MarkerText>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[15px] text-[#535353] sm:text-[16px]">
              Click any certificate or offer letter badge to verify learner milestones directly.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleAlumni.map((item) => (
              <div
                key={item.name}
                className="flex flex-col rounded-[24px] border-2 border-white bg-white p-7 shadow-[0_14px_34px_-22px_rgba(17,57,91,0.2)] transition duration-300 hover:-translate-y-1"
              >
                <div className="mb-3 flex items-center gap-0.5 text-[#FF9F1C]">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="h-3.5 w-3.5" />
                  ))}
                </div>
                <p className="flex-grow text-[15px] leading-relaxed text-[#242424]">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="mt-6 flex items-center gap-3.5 border-t border-[#F1F4FA] pt-5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 shrink-0 rounded-full object-cover object-top ring-2 ring-[#EEF5FF]"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-bold text-[#000000]">{item.name}</p>
                    <p className="truncate text-[12px] font-medium text-[#535353]">{item.role}</p>
                    <span className="mt-1 inline-block rounded-full bg-[#ECF7F5] px-2.5 py-0.5 text-[11px] font-bold text-[#0B4045]">
                      @ {item.placedAt}
                    </span>
                  </div>
                </div>

                {/* Certificate & Offer Letter Proof Buttons */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.cert && (
                    <button
                      type="button"
                      onClick={() => openDocument(item.cert, "Course Certificate", item.name)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#EEF5FF] px-3 py-1.5 text-[11px] font-bold text-[#11395B] transition hover:bg-[#DCE8F3]"
                    >
                      <FaCertificate className="h-3 w-3" />
                      View Certificate
                    </button>
                  )}
                  {item.offer && (
                    <button
                      type="button"
                      onClick={() => openDocument(item.offer, "Offer Letter", item.name)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FFF3F0] px-3 py-1.5 text-[11px] font-bold text-[#C92121] transition hover:bg-[#FFE3DC]"
                    >
                      <FaExternalLinkAlt className="h-2.5 w-2.5" />
                      Offer Letter
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAllAlumni((p) => !p)}
              className="mc-btn-secondary cursor-pointer px-8 py-3.5 text-[14px]"
            >
              {showAllAlumni ? "Show Fewer Stories" : `View All ${ALUMNI_STORIES.length} Alumni Stories`}
            </button>
          </div>
        </div>
      </section>

      {/* Flat Calm FAQ Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mc-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionPill tone="ice">Got Questions?</SectionPill>
              <h2 className="mt-4 text-[32px] font-extrabold leading-[1.14] tracking-[-0.03em] text-[#000000] sm:text-[42px]">
                Frequently Asked{" "}
                <MarkerText variant="underline" color="#FF3838">
                  Questions
                </MarkerText>
              </h2>

              {/* Domain dropdown */}
              <div ref={dropRef} className="relative mt-8 max-w-md">
                <label className="mb-2 block text-[12px] font-bold uppercase tracking-wider text-[#707070]">
                  Select Program Track
                </label>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((o) => !o)}
                  className="flex w-full cursor-pointer items-center justify-between rounded-[14px] border border-[#D6DCEE] bg-white px-5 py-3.5 text-left text-[15px] font-bold text-[#000000] shadow-sm transition hover:border-[#11395B]"
                >
                  <span>{selectedDomain}</span>
                  <FaChevronDown className={`h-3.5 w-3.5 text-[#11395B] transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
                </button>
                {dropdownOpen && (
                  <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-[16px] border border-[#E6ECF6] bg-white py-2 shadow-xl">
                    {Object.keys(HOME_FAQS).map((domain) => (
                      <button
                        key={domain}
                        type="button"
                        onClick={() => {
                          setSelectedDomain(domain);
                          setOpenFaq(0);
                          setDropdownOpen(false);
                          trackEvent("FAQ", "Domain Change", domain);
                        }}
                        className={`block w-full cursor-pointer px-5 py-2.5 text-left text-[14px] font-semibold transition ${
                          selectedDomain === domain
                            ? "bg-[#EEF5FF] text-[#11395B]"
                            : "text-[#535353] hover:bg-[#F8FAFE] hover:text-[#000000]"
                        }`}
                      >
                        {domain}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Flat #F5F5F5 accordions */}
              <div className="mt-6 space-y-3.5">
                {HOME_FAQS[selectedDomain].map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q} className="overflow-hidden rounded-[14px] bg-[#F5F5F5]">
                      <button
                        type="button"
                        onClick={() => {
                          const opening = !isOpen;
                          setOpenFaq(opening ? idx : null);
                          if (opening) trackEvent("FAQ", "Accordion Click", faq.q);
                        }}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                      >
                        <span className="text-[16px] font-bold text-[#000000]">{faq.q}</span>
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

            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="mc-halo-card overflow-hidden rounded-[28px] border-4 border-white bg-white">
                <img src={FAQImg} alt="Students and Mentor" className="h-auto w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Midnight Quote & CTA Banner */}
      <section className="mc-grid-dark relative overflow-hidden py-20 text-white sm:py-28">
        <div className="mc-container-faq text-center">
          <p className="mc-serif text-[24px] font-medium leading-relaxed text-white sm:text-[32px] lg:text-[36px]">
            &ldquo;An investment in knowledge pays the best interest.&rdquo;
          </p>
          <p className="mt-4 text-[15px] font-semibold text-[#B8CFE7]">— Benjamin Franklin</p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => setShowApply(true)}
              className="mc-btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-2.5 px-10 py-4 text-[16px] sm:w-auto"
              style={{ boxShadow: "0 0 26px rgba(254, 47, 47, 0.35)" }}
            >
              Get Started Now
              <FaArrowRight className="h-3.5 w-3.5" />
            </button>
            <a
              href="https://wa.me/9344322482"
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

      {/* Desktop Certificate / Offer Letter Modal */}
      <Modal
        open={Boolean(previewDoc)}
        onCancel={() => setPreviewDoc(null)}
        footer={null}
        width={760}
        title={previewDoc ? `${previewDoc.student} — ${previewDoc.title}` : ""}
        centered
      >
        {previewDoc && (
          <img
            src={previewDoc.url}
            alt={`${previewDoc.student} ${previewDoc.title}`}
            className="h-auto w-full rounded-xl"
          />
        )}
      </Modal>

      {showApply && <AdvancedApplyPopup onClose={() => setShowApply(false)} />}
    </>
  );
};

export default HomeProofSection;
