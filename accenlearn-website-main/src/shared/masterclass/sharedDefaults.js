import { IMAGE_HELPER } from "../ImageHelper";

// Signature Think School 6-card pastel deck palette
export const MODULE_PALETTES = [
  { bg: "#ECF3F7", pillBg: "#DCE8F3", pillText: "#1D4463" },
  { bg: "#F7F4EC", pillBg: "#EAE4D3", pillText: "#4A3F25" },
  { bg: "#ECF7F5", pillBg: "#D4EAE6", pillText: "#0B4045" },
  { bg: "#F7ECF4", pillBg: "#EBD6E6", pillText: "#5B274F" },
  { bg: "#F2F7EC", pillBg: "#DCE8CE", pillText: "#2F4A1E" },
  { bg: "#FFEADB", pillBg: "#FFD8BD", pillText: "#6E3514" },
];

export const PROJECT_ACCENTS = ["#ECF3F7", "#ECF7F5", "#F7ECF4", "#F7F4EC", "#FFEADB"];

// Reusable real AccenLearn alumni testimonials (all bundled local assets)
export const ALUMNI = {
  nandha: {
    name: "Nandha Kumar",
    role: "Full Stack Web Development",
    placedAt: "Tekzow",
    quote:
      "The Full Stack Web Development program was exceptional. I gained hands-on experience with the MERN stack, from building responsive front-ends to architecting robust back-end systems, which was pivotal for my career.",
    image: IMAGE_HELPER.NANDHA_IMG,
  },
  ajith: {
    name: "Ajith Kumar",
    role: "Data Structures & Algorithms",
    placedAt: "Tech Solutions Ltd",
    quote:
      "The workshop was perfectly structured. I learned everything from basic complexity analysis to advanced graph algorithms, which helped me land my first role in software engineering.",
    image: IMAGE_HELPER.AJIT,
  },
  aravind: {
    name: "Aravind R",
    role: "DevOps Engineer",
    placedAt: "Globussoft",
    quote:
      "Mastering CI/CD pipelines and Kubernetes at AccenLearn was a breakthrough for my career. The hands-on labs and automation strategies provided me with the practical expertise needed for modern cloud operations.",
    image: IMAGE_HELPER.ARVIND,
  },
  madhu: {
    name: "Madhu",
    role: "Machine Learning",
    placedAt: "Tech Innovation Hub",
    quote:
      "The Machine Learning program was a deep dive into neural networks and predictive modeling. The real-world datasets and hands-on projects helped me build a strong portfolio and secure my position in the AI field.",
    image: IMAGE_HELPER.MADHU,
  },
  santhosh: {
    name: "Santhosh C",
    role: "Cloud Computing",
    placedAt: "Cloud Solutions Provider",
    quote:
      "Learning cloud computing at AccenLearn was an incredible experience. The hands-on labs and expert mentorship helped me understand complex cloud architectures and how to implement them effectively.",
    image: IMAGE_HELPER.SANTHOSH_IMG,
  },
  adharsha: {
    name: "Adharsha",
    role: "Digital Marketing Specialist",
    placedAt: "Marketing Pro Agency",
    quote:
      "The Digital Marketing program at AccenLearn transformed my understanding of online growth. From SEO to social media strategies, the hands-on campaigns helped me build a professional edge in the industry.",
    image: IMAGE_HELPER.ADHARSHA,
  },
  arun: {
    name: "Arun Kumar",
    role: "Finance",
    placedAt: "Muthoot Finance",
    quote:
      "The Finance workshop at AccenLearn provided me with essential skills in financial modeling and analysis. The practical approach to real-world financial scenarios was exactly what I needed to advance my career.",
    image: IMAGE_HELPER.ARUN_IMG,
  },
  om: {
    name: "Om Amol Kusanale",
    role: "Finance Specialist",
    placedAt: "Shri Jinnappanna Credit",
    quote:
      "The Finance workshop at AccenLearn was a game-changer for me. The deep dive into financial modeling and strategic analysis helped me gain the confidence and skills needed to secure my role.",
    image: IMAGE_HELPER.OM_IMG,
  },
  akshita: {
    name: "Akshita",
    role: "Certified Medical Coder",
    placedAt: "Global Health Solutions",
    quote:
      "The Medical Coding workshop at AccenLearn provided me with a deep understanding of ICD-10 and CPT coding. The practical sessions and industry-focused curriculum prepared me for a professional healthcare career.",
    image: IMAGE_HELPER.AKSHITA,
  },
};

export const buildPricingTiers = (projectLabel = "Hands-on Capstone Projects", reviewLabel = "1:1 Mentor Guidance & Reviews", interviewLabel = "Mock Technical & HR Interviews") => [
  {
    id: "self",
    name: "Self-Guided",
    subtitle: "Learn at your own pace",
    price: "6,999",
    mrp: "8,999",
    badge: null,
    featured: false,
    enrollLink: "https://pages.razorpay.com/Self-Guided-Slot-Booking",
    features: [
      { label: "Recorded HD Sessions (Lifetime Access)", included: true },
      { label: projectLabel, included: true },
      { label: "Course Completion Certification", included: true },
      { label: "Live Interactive Classes", included: false },
      { label: "Doubt Clearing & Mentor Guidance", included: false },
      { label: "Placement Assistance & Mock Interviews", included: false },
    ],
  },
  {
    id: "instructor",
    name: "Instructor-Led",
    subtitle: "Live mentorship & practical reviews",
    price: "9,999",
    mrp: "14,999",
    badge: "Most Popular",
    featured: true,
    enrollLink: "https://pages.razorpay.com/Instructor-Slot-Booking",
    features: [
      { label: "Everything in Self-Guided", included: true },
      { label: "Live Interactive Cohort Sessions", included: true },
      { label: "Weekly Doubt Clearing Sessions", included: true },
      { label: reviewLabel, included: true },
      { label: "IBM & ISO Workshop Pathway", included: true },
      { label: "100% Placement Assistance", included: false },
    ],
  },
  {
    id: "career",
    name: "Career Advancement",
    subtitle: "End-to-end job readiness",
    price: "15,999",
    mrp: "17,999",
    badge: "Placement Track",
    featured: false,
    enrollLink: "https://pages.razorpay.com/career-advancement-slotbooking",
    features: [
      { label: "Everything in Self-Guided + Instructor-Led", included: true },
      { label: "100% Placement Assistance & Referrals", included: true },
      { label: interviewLabel, included: true },
      { label: "Access to 500+ Hiring Partners", included: true },
      { label: "ATS Resume & Communication Coaching", included: true },
      { label: "Internship Certificate & LOR", included: true },
    ],
  },
];

export const buildModules = (mods) =>
  mods.map((mod, idx) => ({
    number: `Module ${idx + 1}`,
    ...MODULE_PALETTES[idx % MODULE_PALETTES.length],
    topicCount: `${mod.topics.length} core topics`,
    ...mod,
  }));

export const buildProjects = (projects) =>
  projects.map((proj, idx) => ({
    accentBg: PROJECT_ACCENTS[idx % PROJECT_ACCENTS.length],
    featured: idx === 0,
    ...proj,
  }));

export const buildCourse = (cfg) => {
  const {
    title,
    shortTitle,
    slug,
    modules,
    projects,
    pricingLabels = {},
    certificateLabel = title,
    bonuses = [
      {
        label: "Bonus 1",
        title: "ATS Resume & Portfolio Review Lab",
        desc: `Structured review of your resume, LinkedIn, and ${shortTitle} project showcase built to pass recruiter screening.`,
        value: "₹5,000",
      },
      {
        label: "Bonus 2",
        title: "Communication Skills & Mock HR Rounds",
        desc: "Dedicated communication coaching plus realistic domain and HR interview practice sessions.",
        value: "₹4,000",
      },
      {
        label: "Bonus 3",
        title: "IBM Workshop Path & 1-Year Doubt Support",
        desc: "Qualify for the official IBM-certified workshop credential alongside weekly live mentor Q&A sessions.",
        value: "₹8,000",
      },
    ],
    ...rest
  } = cfg;

  return {
    slug,
    title,
    shortTitle,
    rating: "4.9",
    reviewsLabel: "10k+ active learners across AccenLearn",
    durationBadge: "16 Weeks · 2/3 Months Track",
    startingPrice: "6,999",
    livePrice: "9,999",
    stats: [
      { value: "10K+", label: "Active Learners" },
      { value: "4.9/5", label: "Average Rating" },
      { value: "500+", label: "Hiring Brands" },
    ],
    bonusesTotal: "₹17,000",
    bonuses,
    bonusesSubtitle: `Included free when you enroll in our mentored ${shortTitle}.`,
    fullRegistrationUrl: "https://pages.razorpay.com/pl_TRiygaO4jzqd0n/view",
    certificates: {
      headline: "Earn verified credentials that recruiters recognize",
      points: [
        `AccenLearn Solutions ${certificateLabel} course completion certificate`,
        "ISO-certified & official IBM-certified workshop pathway (1-hr online exam)",
        "Internship completion certificate & Letter of Recommendation (placement track)",
      ],
      primaryImage: IMAGE_HELPER.TRAINING,
      secondaryImage: "/image.png",
      workshopImage: IMAGE_HELPER.WORKSHOP,
    },
    whatsappNumber: "9344322482",
    modules: buildModules(modules),
    projects: buildProjects(projects),
    pricingTiers: buildPricingTiers(
      pricingLabels.project,
      pricingLabels.review,
      pricingLabels.interview
    ),
    ...rest,
  };
};

// Shared mentor profiles (100% from src/pages/Mentor/Mentor.jsx)
export const REAL_MENTORS = {
  tarun: {
    name: "Tarun Sai",
    image: IMAGE_HELPER.MENTOR_TARUN,
    shortRole: "MERN Stack + AI Engineer · 2+ yrs",
    fullRole: "MERN Stack + AI Engineer @ Accenlearn",
    companyShort: "Accenlearn",
    exp: "2+ yrs",
  },
  ranjith: {
    name: "Dr. Ranjithkumar",
    image: IMAGE_HELPER.MENTOR_AI,
    shortRole: "AI Specialist · Nuvama Wealth · 10+ yrs",
    fullRole: "AI Specialist @ Nuvama Wealth management pvt Ltd",
    companyShort: "Nuvama",
    exp: "10+ yrs",
  },
  kumar: {
    name: "Dr. M. Kumar, Ph.D.",
    image: IMAGE_HELPER.MENTOR_CYBER,
    shortRole: "Cyber Security Specialist · 19+ yrs",
    fullRole: "Cyber Security Specialist @ Sriram Engineering College",
    companyShort: "Sriram Engg",
    exp: "19+ yrs",
  },
  usharani: {
    name: "Dr. M. Usharani, Ph.D.",
    image: IMAGE_HELPER.MENTOR_USHARANI,
    shortRole: "VLSI Specialist · PSV College · 29+ yrs",
    fullRole: "VLSI Mentor @ PSV college",
    companyShort: "PSV College",
    exp: "29+ yrs",
  },
  ravi: {
    name: "Dr. S. Ravi, Ph.D.",
    image: IMAGE_HELPER.MENTOR_RAVI,
    shortRole: "Embedded Engineer · Assoc. Prof · 18+ yrs",
    fullRole: "Embedded Engineer & Associate Professor @ Seshadri Rao Gudlavalleru Engineering College",
    companyShort: "SRGEC",
    exp: "18+ yrs",
  },
  shameer: {
    name: "Mr. Shameer Piyarelal",
    image: IMAGE_HELPER.MENTOR_SHAMEER,
    shortRole: "AI & Data Intelligence · Lennoz Tech · 10+ yrs",
    fullRole: "AI & Data Intelligence Specialist @ LENNOZ TECH",
    companyShort: "Lennoz Tech",
    exp: "10+ yrs",
  },
  akash: {
    name: "Akash Rajendran",
    image: IMAGE_HELPER.MENTOR_AKASH,
    shortRole: "Data Analyst · Lennoz Tech · 2 yrs",
    fullRole: "Data Analyst & Head of Training @ LENNOZ TECH",
    companyShort: "Lennoz Tech",
    exp: "2 yrs",
  },
  kailash: {
    name: "Mr. Kailash U",
    image: IMAGE_HELPER.MENTOR_GRAPHIC,
    shortRole: "Graphic Designer Mentor · Aeris · 2+ yrs",
    fullRole: "Graphic Designer Mentor @ Aeris",
    companyShort: "Aeris",
    exp: "2+ yrs",
  },
  monisha: {
    name: "Mrs. Monisha",
    image: IMAGE_HELPER.MENTOR_MEDICAL,
    shortRole: "Medical Coding Specialist · Omega · 5+ yrs",
    fullRole: "Medical Coding Specialist @ Omega Healthcare",
    companyShort: "Omega Health",
    exp: "5+ yrs",
  },
  anandha: {
    name: "Anandha Kumar",
    image: IMAGE_HELPER.MENTOR_ANANDHA,
    shortRole: "AI & Data Science · CTS",
    fullRole: "AI & Data Science @ CTS",
    companyShort: "CTS",
    exp: "AI & DS",
  },
};
