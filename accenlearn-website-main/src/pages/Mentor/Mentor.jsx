import React, { useState } from 'react';
import { Modal } from 'antd';
import SharedBreadcrumb from '../../components/SharedBreadcrumb';
import TitleText from '../../components/TitleText';
import { IMAGE_HELPER } from '../../shared/ImageHelper';

const Mentor = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedMentor, setSelectedMentor] = useState(null);

    const mentors = [
        {
            image: IMAGE_HELPER.MENTOR_CYBER,
            name: "Dr. M. Kumar M.E., Ph.D.",
            role: "Cyber Security Specialist",
            domainSpecialist: "Cyber Security Specialist",
            worksAt: "Sriram Engineering College",
            experience: "19+ years",
            resume: IMAGE_HELPER.MENTOR_CV_KUMAR,
            bioFile: IMAGE_HELPER.MENTOR_BIO_KUMAR,
            pinnedFirst: true
        },
        {
            image: IMAGE_HELPER.MENTOR_USHARANI,
            name: "Dr. M. Usharani M.E., Ph.D., MISTE, MIE",
            role: "VLSI",
            domainSpecialist: "VLSI",
            worksAt: "PSV college",
            experience: "29+ years",
            resume: IMAGE_HELPER.MENTOR_CV_USHARANI
        },
        {
            image: IMAGE_HELPER.MENTOR_AI,
            name: "Dr. Ranjithkumar",
            role: "AI Specialist",
            domainSpecialist: "Artificial Intelligence",
            worksAt: "Nuvama Wealth management pvt Ltd",
            experience: "10+ years",
            resume: IMAGE_HELPER.MENTOR_CV_RANJITH
        },
        {
            image: IMAGE_HELPER.MENTOR_MEDICAL,
            name: "Mrs. Monisha",
            role: "Medical Coding Specialist",
            domainSpecialist: "Medical Coding Specialist",
            worksAt: "Omega Healthcare",
            experience: "5+ years",
            resume: IMAGE_HELPER.MENTOR_CV_MONISHA
        },
        {
            image: IMAGE_HELPER.MENTOR_GRAPHIC,
            name: "Mr. Kailash U",
            role: "Graphic Designer Mentor",
            domainSpecialist: "Graphic Design & Creative Visuals",
            worksAt: "Aeris",
            experience: "2+ years",
            externalProfile: "https://www.behance.net/kailashcreatio"
        },
        {
            image: IMAGE_HELPER.MENTOR_AKASH,
            name: "Akash Rajendran",
            role: "Data Analyst",
            domainSpecialist: "Data Analyst",
            designation: "Head Training & Development",
            worksAt: "LENNOZ TECH",
            experience: "2 years"
        },
        // {
        //     image: IMAGE_HELPER.MENTOR_SAKSHI,
        //     name: "Sakshi",
        //     role: "Frontend Engineer",
        //     domainSpecialist: "Frontend Engineer",
        //     worksAt: "Tekzow",
        //     experience: "1+ years"
        // },
        // 
        {
            image: IMAGE_HELPER.MENTOR_TARUN,
            name: "Tarun Sai",
            role: "MERN Stack + AI Engineer",
            domainSpecialist: "MERN Stack + AI Engineer",
            worksAt: "Accenlearn",
            experience: "2+ years"
        },
        {
            image: IMAGE_HELPER.MENTOR_SHAMEER,
            name: "Mr. Shameer Piyarelal.",
            role: "AI & Data Intelligence Specialist",
            domainSpecialist: "AI & Data Intelligence Specialist",
            designation: "Executive Manager",
            worksAt: "LENNOZ TECH",
            // phone: "9965039335"
            experience: "10+ Years"
        },
        {
            image: IMAGE_HELPER.MENTOR_RAVI,
            name: "Dr. S. Ravi, M.E., Ph.D.",
            role: "Embedded Engineer",
            domainSpecialist: "Embedded Engineer",
            designation: "Associate Professor",
            worksAt: "Seshadri Rao Gudlavalleru Engineering College",
            experience: "18+ years",
            profileDetails: {
                summary: "Engineering Post Graduate and Doctorate (Ph.D.) in VLSI Design with strong expertise in Embedded Systems, ASIC & FPGA Technologies, and HDL programming.",
                education: [
                    "Ph.D. in VLSI Design — Anna University, Chennai (2018)",
                    "M.E. in VLSI Design — Vel Tech Engineering College, Anna University (78%, Distinction & Gold Medalist)",
                    "B.E. in Electronics & Communication Engineering — Karunya Institute of Technology"
                ],
                skills: [
                    "HDLs: Verilog HDL, SystemVerilog, VHDL",
                    "Languages: C, C++, Embedded C, OpenMP, MPI, CUDA",
                    "Microprocessors & Assembly: 8085, 8086, 8051",
                    "EDA & Simulators: Xilinx Vivado, XST, Quartus II, Cadence (Virtuoso, Spectre, Quantus, Genus, Innovus), QuestaSim, ModelSim, Keil uVision, OrCAD",
                    "Target Devices: Xilinx FPGA (Spartan 2, 3, 3E, 6) & Altera DE0"
                ],
                highlights: [
                    "18 years of teaching, research & academic leadership experience (Former HoD; Associate Professor since 2019)",
                    "59 Publications: 2 Books, 4 Book Chapters, 26 International Journals (12 SCI, 3 Scopus) & 22 Conferences",
                    "5 Patents Granted / Published across IoT, VLSI, Edge Computing & Robotics",
                    "41+ Guest Lectures delivered; NPTEL Elite Gold & Silver Medalist (Top 1% / Top 5%)",
                    "Memberships: ISTE (Life Member), IE(I), IAENG (Life Member), Society for Learning Technologies"
                ]
            }
        },
        {
            image: IMAGE_HELPER.MENTOR_ANANDHA,
            name: "Anandha Kumar",
            role: "Artificial Intelligence and Data Science",
            domainSpecialist: "Artificial Intelligence and Data Science",
            qualification: "B.Tech",
            worksAt: "CTS",
            profileDetails: {
                education: [
                    "B.Tech in Artificial Intelligence and Data Science"
                ]
            }
        },
        // {
        //     image: IMAGE_HELPER.MENTOR_ARJUN,
        //     name: "Arjun",
        //     role: "MERN Stack + App Development",
        //     domainSpecialist: "MERN Stack + App Development",
        //     worksAt: "Whitedart",
        //     experience: "4+ years"
        // }
    ];

    const parseExperienceYears = (exp = "") => {
        const match = String(exp).match(/(\d+(?:\.\d+)?)/);
        if (!match) return 0;
        const base = parseFloat(match[1]);
        return String(exp).includes("+") ? base + 0.1 : base;
    };

    const sortedMentors = [...mentors].sort((a, b) => {
        if (a.pinnedFirst && !b.pinnedFirst) return -1;
        if (!a.pinnedFirst && b.pinnedFirst) return 1;
        return parseExperienceYears(b.experience) - parseExperienceYears(a.experience);
    });

    const openBio = (mentor) => {
        if (mentor.externalProfile) {
            window.open(mentor.externalProfile, '_blank');
            return;
        }
        setSelectedMentor(mentor);
        setIsModalOpen(true);
    };

    const closeBio = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedMentor(null), 300);
    };

    return (
        <div className='min-h-screen w-full pt-4 sm:pt-6 pb-20'>
            <SharedBreadcrumb to="/mentor" title="Mentors" />

            <div className="max-w-7xl mx-auto px-4">
                <div className="mt-20">
                    <TitleText
                        align="center"
                        title="Meet Our Expert Mentors"
                        description="The driving force behind our industry-aligned training programs."
                    />

                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-16 mt-20">
                        {sortedMentors.map((mentor, index) => (
                            <div
                                key={index}
                                className="flex flex-col group w-full sm:w-[calc(50%-2rem)] lg:w-[calc(33.33%-2rem)] min-w-[280px] max-w-[340px]"
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                <div className="relative w-full overflow-hidden rounded-tr-[4rem] rounded-bl-[4rem] aspect-[4/5] bg-white shadow-2xl border-b-8 border-r-8 border-secondary/20 group-hover:border-secondary transition-all duration-500">
                                    <img
                                        src={mentor.image}
                                        alt={mentor.name}
                                        className="w-full h-full object-cover transform transition-all duration-700 group-hover:scale-105"
                                    />
                                </div>

                                <div className="mt-8 space-y-4 px-2">
                                    <div className="space-y-1">
                                        <h3 className="text-2xl font-extrabold text-primary tracking-tighter italic line-clamp-2">
                                            {mentor.name}
                                        </h3>
                                        <div className="flex flex-col gap-1">
                                            <p className="text-secondary font-black uppercase tracking-wider text-[10px] md:text-xs">
                                                {mentor.domainSpecialist}
                                            </p>
                                            {mentor.designation && (
                                                <p className="text-primary font-bold text-[10px] md:text-xs">
                                                    Designation: <span className="text-secondary">{mentor.designation}</span>
                                                </p>
                                            )}
                                            {mentor.qualification && (
                                                <p className="text-primary font-bold text-[10px] md:text-xs">
                                                    Qualification: <span className="text-secondary">{mentor.qualification}</span>
                                                </p>
                                            )}
                                            {mentor.worksAt && (
                                                <p className="text-primary font-bold text-[10px] md:text-xs">
                                                    Working at: <span className="text-secondary">{mentor.worksAt}</span>
                                                </p>
                                            )}
                                            {mentor.experience && (
                                                <p className="text-primary font-bold text-[10px] md:text-xs italic">
                                                    Experience: <span className="text-secondary">{mentor.experience}</span>
                                                </p>
                                            )}
                                            {mentor.phone && (
                                                <p className="text-primary font-bold text-[10px] md:text-xs italic">
                                                    Contact: <span className="text-secondary">{mentor.phone}</span>
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pt-2">
                                        <button
                                            onClick={() => openBio(mentor)}
                                            className="w-full bg-secondary text-white font-bold py-3 rounded-xl hover:bg-primary transition-all text-sm uppercase tracking-widest shadow-lg active:scale-95"
                                        >
                                            View Profile
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <Modal
                    title={null}
                    open={isModalOpen}
                    onCancel={closeBio}
                    footer={null}
                    centered
                    width="92%"
                    style={{ maxWidth: selectedMentor?.profileDetails ? 700 : 600 }}
                    className="bio-modal"
                    styles={{
                        content: {
                            borderRadius: '1.5rem',
                            padding: 'clamp(1.25rem, 4vw, 2.5rem)',
                        }
                    }}
                >
                    {selectedMentor && (
                        <div className="space-y-6">
                            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
                                <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg border-2 border-secondary/20 shrink-0">
                                    <img
                                        src={selectedMentor.image}
                                        alt={selectedMentor.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-xl sm:text-2xl font-extrabold text-primary italic leading-snug break-words">{selectedMentor.name}</h3>
                                    <p className="text-secondary font-black uppercase tracking-wider text-[10px] mb-1">{selectedMentor.domainSpecialist}</p>
                                    {selectedMentor.designation && (
                                        <p className="text-primary font-bold text-xs">Designation: <span className="text-secondary">{selectedMentor.designation}</span></p>
                                    )}
                                    {selectedMentor.qualification && (
                                        <p className="text-primary font-bold text-xs">Qualification: <span className="text-secondary">{selectedMentor.qualification}</span></p>
                                    )}
                                    {selectedMentor.worksAt && (
                                        <p className="text-primary font-bold text-xs">Working at: <span className="text-secondary">{selectedMentor.worksAt}</span></p>
                                    )}
                                    {selectedMentor.experience && (
                                        <p className="text-primary font-bold text-xs italic">Experience: <span className="text-secondary">{selectedMentor.experience}</span></p>
                                    )}
                                    {selectedMentor.phone && (
                                        <p className="text-primary font-bold text-xs italic">Contact: <span className="text-secondary">{selectedMentor.phone}</span></p>
                                    )}
                                </div>
                            </div>
                            {selectedMentor.profileDetails && (
                                <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1 text-left border-t border-slate-100 pt-4">
                                    {selectedMentor.profileDetails.summary && (
                                        <div>
                                            <h4 className="text-xs font-black uppercase tracking-wider text-secondary mb-1">Summary</h4>
                                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{selectedMentor.profileDetails.summary}</p>
                                        </div>
                                    )}
                                    {selectedMentor.profileDetails.education && (
                                        <div>
                                            <h4 className="text-xs font-black uppercase tracking-wider text-secondary mb-1.5">Education</h4>
                                            <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                                                {selectedMentor.profileDetails.education.map((edu, i) => (
                                                    <li key={i}>{edu}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    {selectedMentor.profileDetails.skills && (
                                        <div>
                                            <h4 className="text-xs font-black uppercase tracking-wider text-secondary mb-1.5">Technical Skills</h4>
                                            <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                                                {selectedMentor.profileDetails.skills.map((skill, i) => (
                                                    <li key={i}>{skill}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    {selectedMentor.profileDetails.highlights && (
                                        <div>
                                            <h4 className="text-xs font-black uppercase tracking-wider text-secondary mb-1.5">Key Achievements & Research</h4>
                                            <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                                                {selectedMentor.profileDetails.highlights.map((item, i) => (
                                                    <li key={i}>{item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            )}
                            <div className="flex flex-col gap-3 mt-4">
                                {selectedMentor.bioFile && (
                                    <button
                                        onClick={() => window.open(selectedMentor.bioFile, '_blank')}
                                        className="w-full bg-secondary text-white font-bold py-3 min-h-[48px] rounded-xl hover:bg-secondary/90 transition-all shadow-lg uppercase tracking-widest text-xs flex items-center justify-center"
                                    >
                                        View Bio
                                    </button>
                                )}
                                {selectedMentor.resume && (
                                    <button
                                        onClick={() => window.open(selectedMentor.resume, '_blank')}
                                        className="w-full bg-primary text-white font-bold py-3 min-h-[48px] rounded-xl hover:bg-primary/90 transition-all shadow-lg uppercase tracking-widest text-xs flex items-center justify-center"
                                    >
                                        {selectedMentor.bioFile ? "View CV" : "View Full Resume / CV"}
                                    </button>
                                )}
                                <button
                                    onClick={closeBio}
                                    className="w-full bg-primary/10 text-primary font-bold py-3 min-h-[48px] rounded-xl hover:bg-primary/20 transition-all text-xs uppercase tracking-widest flex items-center justify-center"
                                >
                                    Close Profile
                                </button>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </div>
    );
};

export default Mentor;
