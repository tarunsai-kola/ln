import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBuilding,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaRupeeSign,
  FaStar,
  FaTrophy,
  FaUsers,
} from "react-icons/fa";
import { RiCloseLine, RiSearchLine } from "react-icons/ri";
import "../workshop/masterclass/masterclassTheme.css";
import { MarkerText, SectionPill } from "../workshop/masterclass/MarkerText";

const alumniData = [
  { id: 1, name: "Aarav Sharma", role: "Software Engineer", company: "Infosys", pkg: 6.5, course: "Full Stack Development", location: "Bengaluru", year: 2026 },
  { id: 2, name: "Priya Iyer", role: "Data Analyst", company: "Wipro", pkg: 5.2, course: "Data Analytics", location: "Chennai", year: 2026 },
  { id: 3, name: "Rohit Verma", role: "ML Engineer", company: "TCS", pkg: 7.0, course: "Machine Learning", location: "Pune", year: 2025 },
  { id: 4, name: "Sneha Patel", role: "UI/UX Designer", company: "Zoho", pkg: 4.8, course: "UI/UX Design", location: "Chennai", year: 2026 },
  { id: 5, name: "Karthik Nair", role: "DevOps Engineer", company: "HCL Technologies", pkg: 6.0, course: "DevOps", location: "Hyderabad", year: 2025 },
  { id: 6, name: "Ananya Reddy", role: "Data Scientist", company: "Mu Sigma", pkg: 7.5, course: "Data Science", location: "Bengaluru", year: 2026 },
  { id: 7, name: "Vikram Singh", role: "Cloud Architect", company: "Tech Mahindra", pkg: 8.0, course: "Cloud Computing", location: "Noida", year: 2025 },
  { id: 8, name: "Divya Krishnan", role: "Cybersecurity Analyst", company: "Mphasis", pkg: 5.5, course: "Cyber Security", location: "Bengaluru", year: 2026 },
  { id: 9, name: "Arjun Mehta", role: "Android Developer", company: "Mindtree", pkg: 6.2, course: "Android App Development", location: "Bengaluru", year: 2025 },
  { id: 10, name: "Pooja Gupta", role: "Digital Marketing Manager", company: "Razorpay", pkg: 5.8, course: "Digital Marketing", location: "Bengaluru", year: 2026 },
  { id: 11, name: "Suresh Babu", role: "Database Administrator", company: "Oracle India", pkg: 6.8, course: "SQL", location: "Hyderabad", year: 2025 },
  { id: 12, name: "Kavya Nair", role: "Business Analyst", company: "Deloitte India", pkg: 7.2, course: "Business Analytics", location: "Mumbai", year: 2026 },
  { id: 13, name: "Manoj Kumar", role: "IoT Engineer", company: "L&T Technology Services", pkg: 5.0, course: "IoT & Robotics", location: "Pune", year: 2025 },
  { id: 14, name: "Lakshmi Prasad", role: "HR Manager", company: "Hexaware Technologies", pkg: 4.5, course: "Human Resource", location: "Mumbai", year: 2026 },
  { id: 15, name: "Sanjay Rajan", role: "Finance Analyst", company: "Bajaj Finserv", pkg: 6.0, course: "Finance", location: "Pune", year: 2025 },
  { id: 16, name: "Meera Subramanian", role: "AI Engineer", company: "Persistent Systems", pkg: 7.8, course: "Artificial Intelligence", location: "Pune", year: 2026 },
  { id: 17, name: "Abhishek Joshi", role: "Frontend Developer", company: "Freshworks", pkg: 5.5, course: "Full Stack Development", location: "Chennai", year: 2025 },
  { id: 18, name: "Riya Desai", role: "Graphic Designer", company: "WPP India", pkg: 4.2, course: "Graphics Designing", location: "Mumbai", year: 2026 },
  { id: 19, name: "Nikhil Sharma", role: "Backend Developer", company: "Paytm", pkg: 6.5, course: "Full Stack Development", location: "Noida", year: 2025 },
  { id: 20, name: "Aishwarya Rao", role: "Medical Coder", company: "GeBBS Healthcare", pkg: 4.8, course: "Medical Coding", location: "Mumbai", year: 2026 },
  { id: 21, name: "Deepak Pandey", role: "Network Security Engineer", company: "Tata Communications", pkg: 6.3, course: "Cyber Security", location: "Delhi", year: 2025 },
  { id: 22, name: "Preethi Sundar", role: "Data Engineer", company: "Fractal Analytics", pkg: 7.0, course: "Data Science", location: "Mumbai", year: 2026 },
  { id: 23, name: "Gaurav Tiwari", role: "Cloud Engineer", company: "Rackspace India", pkg: 5.8, course: "Cloud Computing", location: "Hyderabad", year: 2025 },
  { id: 24, name: "Swathi Moorthy", role: "UX Researcher", company: "Capgemini India", pkg: 5.5, course: "UI/UX Design", location: "Chennai", year: 2026 },
  { id: 25, name: "Harish Reddy", role: "Embedded Systems Engineer", company: "KPIT Technologies", pkg: 5.0, course: "Embedded Systems", location: "Pune", year: 2025 },
  { id: 26, name: "Nithya Krishnamurthy", role: "BI Analyst", company: "Genpact", pkg: 6.0, course: "Business Analytics", location: "Hyderabad", year: 2026 },
  { id: 27, name: "Arun Pillai", role: "Full Stack Developer", company: "Zoho Corporation", pkg: 6.8, course: "Full Stack Development", location: "Chennai", year: 2025 },
  { id: 28, name: "Shreya Malhotra", role: "Stock Market Analyst", company: "ICICI Securities", pkg: 5.5, course: "Stock Market", location: "Mumbai", year: 2026 },
  { id: 29, name: "Rajesh Dutta", role: "DevOps Lead", company: "Birlasoft", pkg: 7.5, course: "DevOps", location: "Noida", year: 2025 },
  { id: 30, name: "Varsha Menon", role: "ML Researcher", company: "Ola AI", pkg: 8.0, course: "Machine Learning", location: "Bengaluru", year: 2026 },
  { id: 31, name: "Sachin Bhatt", role: "VLSI Engineer", company: "Semiconductor Labs", pkg: 6.5, course: "VLSI Design", location: "Bengaluru", year: 2025 },
  { id: 32, name: "Chitra Anand", role: "Psychologist", company: "Apollo Hospitals", pkg: 4.5, course: "Psychology", location: "Chennai", year: 2026 },
  { id: 33, name: "Manish Yadav", role: "Android Developer", company: "Dream11", pkg: 7.0, course: "Android App Development", location: "Mumbai", year: 2025 },
  { id: 34, name: "Soundarya Venkat", role: "Data Analyst", company: "EXL Service", pkg: 5.2, course: "Data Analytics", location: "Noida", year: 2026 },
  { id: 35, name: "Praveen Kumar", role: "Cloud Solution Architect", company: "Hexaware Technologies", pkg: 7.8, course: "Cloud Computing", location: "Mumbai", year: 2025 },
  { id: 36, name: "Shalini Mishra", role: "HR Business Partner", company: "Zomato", pkg: 5.0, course: "Human Resource", location: "Delhi", year: 2026 },
  { id: 37, name: "Ashwin Nambiar", role: "IoT Developer", company: "Bosch India", pkg: 5.5, course: "IoT & Robotics", location: "Bengaluru", year: 2025 },
  { id: 38, name: "Bhavana Reddy", role: "Digital Strategist", company: "iProspect India", pkg: 4.8, course: "Digital Marketing", location: "Hyderabad", year: 2026 },
  { id: 39, name: "Siddharth Pillai", role: "Cybersecurity Consultant", company: "Quick Heal Technologies", pkg: 6.5, course: "Cyber Security", location: "Pune", year: 2025 },
  { id: 40, name: "Kirthika Selvam", role: "Finance Manager", company: "Sundaram Finance", pkg: 5.8, course: "Finance", location: "Chennai", year: 2026 },
  { id: 41, name: "Naveen Bhat", role: "Data Scientist", company: "Unison International", pkg: 7.2, course: "Data Science", location: "Bengaluru", year: 2025 },
  { id: 42, name: "Padmini Seshadri", role: "Medical Coder Lead", company: "Omega Healthcare", pkg: 5.0, course: "Medical Coding", location: "Chennai", year: 2026 },
  { id: 43, name: "Dinesh Srinivasan", role: "Backend Engineer", company: "Swiggy", pkg: 7.5, course: "Full Stack Development", location: "Bengaluru", year: 2025 },
  { id: 44, name: "Yamini Kumari", role: "Business Analyst", company: "Cognizant", pkg: 6.0, course: "Business Analytics", location: "Pune", year: 2026 },
  { id: 45, name: "Aditya Raj", role: "AutoCAD Designer", company: "Larsen & Toubro", pkg: 4.5, course: "AutoCAD", location: "Mumbai", year: 2025 },
  { id: 46, name: "Keerthana Balaji", role: "AI/ML Engineer", company: "Juspay Technologies", pkg: 7.8, course: "Artificial Intelligence", location: "Bengaluru", year: 2026 },
  { id: 47, name: "Sandeep Reddy", role: "DevOps Engineer", company: "Zynga India", pkg: 6.5, course: "DevOps", location: "Bengaluru", year: 2025 },
  { id: 48, name: "Renuka Verma", role: "Graphic Designer", company: "Publicis India", pkg: 4.2, course: "Graphics Designing", location: "Mumbai", year: 2026 },
  { id: 49, name: "Balaji Krishnan", role: "SQL Developer", company: "Ramco Systems", pkg: 5.5, course: "SQL", location: "Chennai", year: 2025 },
  { id: 50, name: "Madhuri Naidu", role: "Digital Marketing Executive", company: "InMobi", pkg: 5.0, course: "Digital Marketing", location: "Bengaluru", year: 2026 },
];

const alumniData2 = [
  { id: 51, name: "Rakesh Sharma", role: "VLSI Design Engineer", company: "Sankalp Semiconductor", pkg: 6.0, course: "VLSI Design", location: "Bengaluru", year: 2025 },
  { id: 52, name: "Janani Subramanian", role: "Android Developer", company: "PhonePe", pkg: 7.0, course: "Android App Development", location: "Bengaluru", year: 2026 },
  { id: 53, name: "Varun Bhargava", role: "Cloud Security Engineer", company: "Paysign India", pkg: 6.5, course: "Cyber Security", location: "Hyderabad", year: 2025 },
  { id: 54, name: "Divya Lakshmi", role: "UX Designer", company: "Flipkart", pkg: 6.2, course: "UI/UX Design", location: "Bengaluru", year: 2026 },
  { id: 55, name: "Sudarshan Murthy", role: "Embedded Engineer", company: "Continental India", pkg: 5.5, course: "Embedded Systems", location: "Bengaluru", year: 2025 },
  { id: 56, name: "Priyanka Shetty", role: "HR Generalist", company: "Byju's", pkg: 4.8, course: "Human Resource", location: "Bengaluru", year: 2026 },
  { id: 57, name: "Akash Tomar", role: "Stock Trader Analyst", company: "Sharekhan", pkg: 5.2, course: "Stock Market", location: "Mumbai", year: 2025 },
  { id: 58, name: "Nandita Rao", role: "Data Analyst", company: "Tiger Analytics", pkg: 6.5, course: "Data Analytics", location: "Chennai", year: 2026 },
  { id: 59, name: "Kiran Babu", role: "Full Stack Developer", company: "MakeMyTrip", pkg: 7.2, course: "Full Stack Development", location: "Delhi", year: 2025 },
  { id: 60, name: "Saranya Krishnan", role: "Finance Analyst", company: "Kotak Mahindra Bank", pkg: 5.8, course: "Finance", location: "Mumbai", year: 2026 },
  { id: 61, name: "Hemant Gupta", role: "ML Ops Engineer", company: "DataWeave", pkg: 7.5, course: "Machine Learning", location: "Bengaluru", year: 2025 },
  { id: 62, name: "Latha Vijayakumar", role: "Medical Coder", company: "Hirslanden India", pkg: 4.5, course: "Medical Coding", location: "Chennai", year: 2026 },
  { id: 63, name: "Prashanth Gowda", role: "IoT Solutions Architect", company: "Wipro", pkg: 6.8, course: "IoT & Robotics", location: "Bengaluru", year: 2025 },
  { id: 64, name: "Ramya Sundaram", role: "BI Developer", company: "Mu Sigma", pkg: 6.5, course: "Business Analytics", location: "Bengaluru", year: 2026 },
  { id: 65, name: "Jayakar Pillai", role: "AutoCAD Structural Engineer", company: "Shapoorji Pallonji", pkg: 5.0, course: "AutoCAD", location: "Mumbai", year: 2025 },
  { id: 66, name: "Amrita Singh", role: "AI Product Manager", company: "Zendesk India", pkg: 8.0, course: "Artificial Intelligence", location: "Pune", year: 2026 },
  { id: 67, name: "Sathish Kumar", role: "DevSecOps Engineer", company: "TCS", pkg: 7.0, course: "DevOps", location: "Chennai", year: 2025 },
  { id: 68, name: "Bhavya Reddy", role: "Digital Media Designer", company: "Ogilvy India", pkg: 4.8, course: "Graphics Designing", location: "Mumbai", year: 2026 },
  { id: 69, name: "Nagarajan S", role: "Database Engineer", company: "Syntel", pkg: 5.5, course: "SQL", location: "Pune", year: 2025 },
  { id: 70, name: "Aparna Krishnamurthy", role: "Content Marketing Manager", company: "HubSpot India", pkg: 5.8, course: "Digital Marketing", location: "Bengaluru", year: 2026 },
  { id: 71, name: "Venkat Subramanian", role: "Senior Data Scientist", company: "Licious", pkg: 7.8, course: "Data Science", location: "Bengaluru", year: 2025 },
  { id: 72, name: "Prathyusha Rao", role: "Cybersecurity Manager", company: "Sophos India", pkg: 7.2, course: "Cyber Security", location: "Bengaluru", year: 2026 },
  { id: 73, name: "Mukesh Anand", role: "Cloud Infrastructure Engineer", company: "Mastech Digital", pkg: 6.2, course: "Cloud Computing", location: "Pune", year: 2025 },
  { id: 74, name: "Tharani Devi", role: "Psychologist Counselor", company: "Fortis Healthcare", pkg: 4.5, course: "Psychology", location: "Delhi", year: 2026 },
  { id: 75, name: "Karthi Murugan", role: "Full Stack Developer", company: "Razorpay", pkg: 8.0, course: "Full Stack Development", location: "Bengaluru", year: 2025 },
  { id: 76, name: "Sunitha Narayanan", role: "UX Product Designer", company: "Meesho", pkg: 6.5, course: "UI/UX Design", location: "Bengaluru", year: 2026 },
  { id: 77, name: "Ramesh Babu", role: "VLSI Verification Engineer", company: "Broadcom India", pkg: 7.5, course: "VLSI Design", location: "Hyderabad", year: 2025 },
  { id: 78, name: "Gayathri Raman", role: "HR Operations Analyst", company: "UrbanClap", pkg: 4.5, course: "Human Resource", location: "Delhi", year: 2026 },
  { id: 79, name: "Yogesh Patil", role: "Android Lead Developer", company: "Nykaa", pkg: 7.0, course: "Android App Development", location: "Mumbai", year: 2025 },
  { id: 80, name: "Lavanya Mohan", role: "Business Analyst", company: "PwC India", pkg: 6.8, course: "Business Analytics", location: "Delhi", year: 2026 },
  { id: 81, name: "Shankar Prasad", role: "ML Engineer", company: "Ather Energy", pkg: 6.5, course: "Machine Learning", location: "Bengaluru", year: 2025 },
  { id: 82, name: "Chandana Reddy", role: "Data Analyst", company: "Lenskart", pkg: 5.5, course: "Data Analytics", location: "Delhi", year: 2026 },
  { id: 83, name: "Vivek Menon", role: "Site Reliability Engineer", company: "Zepto", pkg: 7.2, course: "DevOps", location: "Mumbai", year: 2025 },
  { id: 84, name: "Poornima Selvam", role: "Financial Planner", company: "HDFC Life", pkg: 5.8, course: "Finance", location: "Chennai", year: 2026 },
  { id: 85, name: "Balachandran KV", role: "Embedded Software Developer", company: "Ashok Leyland", pkg: 5.2, course: "Embedded Systems", location: "Chennai", year: 2025 },
  { id: 86, name: "Niranjana Subramani", role: "Digital Brand Strategist", company: "Pinstorm", pkg: 4.5, course: "Digital Marketing", location: "Mumbai", year: 2026 },
  { id: 87, name: "Sriram Venkatesan", role: "Cloud Platform Engineer", company: "Whatfix", pkg: 7.0, course: "Cloud Computing", location: "Bengaluru", year: 2025 },
  { id: 88, name: "Tamilarasi Ravi", role: "Medical Coding Specialist", company: "Hinduja Healthcare", pkg: 5.0, course: "Medical Coding", location: "Chennai", year: 2026 },
  { id: 89, name: "Anand Murugesan", role: "SQL Database Developer", company: "Minda Industries", pkg: 5.5, course: "SQL", location: "Pune", year: 2025 },
  { id: 90, name: "Kowsalya Suresh", role: "Graphic & Motion Designer", company: "BigBrainco", pkg: 4.2, course: "Graphics Designing", location: "Bengaluru", year: 2026 },
  { id: 91, name: "Praveen Annamalai", role: "AI Research Engineer", company: "IIT Madras Research Park", pkg: 7.8, course: "Artificial Intelligence", location: "Chennai", year: 2025 },
  { id: 92, name: "Suganya Perumal", role: "Stock Research Analyst", company: "Motilal Oswal", pkg: 5.5, course: "Stock Market", location: "Mumbai", year: 2026 },
  { id: 93, name: "Dhanush Rajaram", role: "Backend Developer", company: "Urban Ladder", pkg: 6.5, course: "Full Stack Development", location: "Bengaluru", year: 2025 },
  { id: 94, name: "Lakshana Sundaresan", role: "Cybersecurity Analyst", company: "Infowatch India", pkg: 6.0, course: "Cyber Security", location: "Bengaluru", year: 2026 },
  { id: 95, name: "Selva Ganesh", role: "AutoCAD Civil Engineer", company: "NCC Limited", pkg: 4.8, course: "AutoCAD", location: "Hyderabad", year: 2025 },
  { id: 96, name: "Vaishnavi Iyer", role: "Data Scientist Lead", company: "Dunzo Digital", pkg: 7.5, course: "Data Science", location: "Bengaluru", year: 2026 },
  { id: 97, name: "Kumaraswamy R", role: "IoT Product Engineer", company: "Microchip Technology India", pkg: 6.2, course: "IoT & Robotics", location: "Pune", year: 2025 },
  { id: 98, name: "Sowmiya Chandrasekhar", role: "Business Development Manager", company: "Freshworks", pkg: 6.8, course: "Business Analytics", location: "Chennai", year: 2026 },
  { id: 99, name: "Narayanan Subash", role: "ML Platform Engineer", company: "ShareChat", pkg: 7.5, course: "Machine Learning", location: "Bengaluru", year: 2025 },
  { id: 100, name: "Dharanya Krishnaswamy", role: "UX Lead Designer", company: "Swiggy", pkg: 7.0, course: "UI/UX Design", location: "Bengaluru", year: 2026 },
];

const allAlumni = [...alumniData, ...alumniData2];

const getInitials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const avatarPalette = [
  "#000F1B",
  "#11395B",
  "#0B4045",
  "#1D4463",
  "#5B274F",
  "#6E3514",
  "#325E75",
  "#4A3F25",
];
const getAvatarBg = (id) => avatarPalette[(id - 1) % avatarPalette.length];

const getPkgInfo = (pkg) => {
  if (pkg >= 7.5) {
    return {
      label: "Top Package",
      dot: "#0F766E",
      text: "#0B4045",
      bg: "#ECF7F5",
      border: "#CBE6E1",
      bar: "#0B4045",
    };
  }
  if (pkg >= 6.5) {
    return {
      label: "High Package",
      dot: "#1D4463",
      text: "#11395B",
      bg: "#EEF5FF",
      border: "#D6DCEE",
      bar: "#11395B",
    };
  }
  if (pkg >= 5.5) {
    return {
      label: "Good Package",
      dot: "#9D174D",
      text: "#5B274F",
      bg: "#F7ECF4",
      border: "#EBD6E6",
      bar: "#5B274F",
    };
  }
  return {
    label: "Package",
    dot: "#EA580C",
    text: "#6E3514",
    bg: "#FFF7F0",
    border: "#FFE5D1",
    bar: "#C2410C",
  };
};

const packageFilters = ["All", "4-5 LPA", "5-6 LPA", "6-7 LPA", "7-8 LPA"];
const yearFilters = ["All", "2026", "2025"];

const STATS = [
  { icon: FaUsers, value: "100+", label: "Alumni Placed", bg: "#ECF3F7", text: "#11395B" },
  { icon: FaBuilding, value: "50+", label: "Top Companies", bg: "#ECF7F5", text: "#0B4045" },
  { icon: FaRupeeSign, value: "8 LPA", label: "Highest Package", bg: "#F7ECF4", text: "#5B274F" },
  { icon: FaTrophy, value: "100%", label: "Placement Rate", bg: "#FFEADB", text: "#6E3514" },
];

const Alumni = () => {
  const [search, setSearch] = useState("");
  const [selectedPkg, setSelectedPkg] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");

  const hasActiveFilters =
    search.trim() !== "" || selectedPkg !== "All" || selectedYear !== "All";

  const resetFilters = () => {
    setSearch("");
    setSelectedPkg("All");
    setSelectedYear("All");
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allAlumni.filter((a) => {
      const matchSearch =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.company.toLowerCase().includes(q) ||
        a.role.toLowerCase().includes(q) ||
        a.course.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q);
      const matchPkg =
        selectedPkg === "All" ||
        (selectedPkg === "4-5 LPA" && a.pkg >= 4 && a.pkg < 5) ||
        (selectedPkg === "5-6 LPA" && a.pkg >= 5 && a.pkg < 6) ||
        (selectedPkg === "6-7 LPA" && a.pkg >= 6 && a.pkg < 7) ||
        (selectedPkg === "7-8 LPA" && a.pkg >= 7 && a.pkg <= 8);
      const matchYear = selectedYear === "All" || String(a.year) === selectedYear;
      return matchSearch && matchPkg && matchYear;
    });
  }, [search, selectedPkg, selectedYear]);

  return (
    <div className="mc-root min-h-screen w-full antialiased selection:bg-[#FF3838]/15 selection:text-[#000F1B]">
      {/* Hero Section */}
      <section className="mc-grid-light mc-grain relative overflow-hidden pt-[110px] pb-14 md:pt-[132px] md:pb-20">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />

        <div className="mc-container relative z-10">
          <div className="mc-halo-card rounded-[28px] bg-white/95 p-7 text-center backdrop-blur-sm sm:p-10 lg:rounded-[36px] lg:p-14">
            <div className="mb-4 flex items-center justify-center gap-2 text-[13px] font-semibold text-[#707070]">
              <Link to="/" className="transition hover:text-[#000000]">
                Home
              </Link>
              <span>/</span>
              <span className="font-bold text-[#11395B]">Alumni</span>
            </div>

            <SectionPill tone="ice">AccenLearn Alumni Network · 2025–2026</SectionPill>

            <h1 className="mx-auto mt-5 max-w-4xl text-[34px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#000000] sm:text-[46px] lg:text-[58px]">
              Our Proud{" "}
              <MarkerText variant="underline" color="#FF3838">
                Alumni Network
              </MarkerText>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#535353] sm:text-[18px]">
              100+ students placed at leading Indian companies after completing AccenLearn programs — packages ranging from 4 LPA to 8 LPA.
            </p>

            {/* 4 Pastel Outcome Stat Tiles */}
            <div className="mx-auto mt-9 grid max-w-4xl grid-cols-2 gap-3.5 sm:grid-cols-4">
              {STATS.map((st) => {
                const Icon = st.icon;
                return (
                  <div
                    key={st.label}
                    className="rounded-[20px] border-2 border-white px-4 py-5 shadow-[0_10px_24px_-16px_rgba(17,57,91,0.2)]"
                    style={{ backgroundColor: st.bg }}
                  >
                    <div
                      className="mx-auto mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/80"
                      style={{ color: st.text }}
                    >
                      <Icon className="text-[15px]" />
                    </div>
                    <p
                      className="text-[26px] font-extrabold leading-none sm:text-[30px]"
                      style={{ color: st.text }}
                    >
                      {st.value}
                    </p>
                    <p className="mt-1.5 text-[12px] font-bold text-[#242424]">
                      {st.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Midnight Bridge + Overlapping Directory Panel */}
      <section className="relative bg-white pb-16 sm:pb-24">
        <div className="mc-grid-dark relative overflow-hidden pt-16 pb-44 text-white sm:pt-20 sm:pb-52">
          <div className="mc-container text-center">
            <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#B8CFE7]">
              Placement Directory
            </span>
            <h2 className="mx-auto mt-4 max-w-3xl text-[28px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[42px]">
              Explore where our graduates work today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] text-[#D6DCEE] sm:text-[16px]">
              Search by name, company, role, course, or city — or filter by package range and batch year.
            </p>
          </div>
        </div>

        <div className="mc-container relative z-10 -mt-32 sm:-mt-36">
          <div className="mc-halo-card rounded-[28px] bg-white p-5 sm:rounded-[34px] sm:p-8 lg:p-10">
            {/* Search & Filters */}
            <div className="rounded-[22px] border border-[#E6ECF6] bg-[#F8FAFE] p-4 sm:p-6">
              <div className="relative">
                <RiSearchLine className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#707070]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, company, role, course, or city..."
                  className="w-full rounded-2xl border-[1.5px] border-[#D6DCEE] bg-white py-3.5 pl-12 pr-11 text-[14.5px] font-semibold text-[#070808] placeholder-[#707070]/80 outline-none transition focus:border-[#11395B] focus:ring-4 focus:ring-[#11395B]/10"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#EEF5FF] text-[#11395B] transition hover:bg-[#D6DCEE]"
                  >
                    <RiCloseLine className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="mt-4 flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#707070]">
                    Package:
                  </span>
                  {packageFilters.map((f) => {
                    const isActive = selectedPkg === f;
                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setSelectedPkg(f)}
                        className={`cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-bold transition ${
                          isActive
                            ? "bg-[#000F1B] text-white shadow-sm"
                            : "border border-[#D6DCEE] bg-white text-[#11395B] hover:border-[#11395B]/40 hover:bg-[#EEF5FF]"
                        }`}
                      >
                        {f}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#707070]">
                    Batch:
                  </span>
                  {yearFilters.map((f) => {
                    const isActive = selectedYear === f;
                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setSelectedYear(f)}
                        className={`cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-bold transition ${
                          isActive
                            ? "bg-[#FF3838] text-white shadow-sm"
                            : "border border-[#FFE1D9] bg-[#FFF3F0] text-[#C92121] hover:border-[#FF3838]/50"
                        }`}
                      >
                        {f}
                      </button>
                    );
                  })}

                  <span className="mc-mono ml-1 rounded-full border border-[#D6DCEE] bg-white px-3 py-1 text-[12px] font-bold text-[#11395B]">
                    {filtered.length} / {allAlumni.length}
                  </span>

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="cursor-pointer text-[12.5px] font-extrabold text-[#FF3838] underline-offset-2 transition hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Alumni Cards Grid */}
            {filtered.length > 0 ? (
              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map((alumni) => {
                  const pkgInfo = getPkgInfo(alumni.pkg);
                  return (
                    <article
                      key={alumni.id}
                      className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E6ECF6] bg-[#F8FAFE] transition duration-300 hover:-translate-y-1 hover:border-[#B8CFE7] hover:bg-white hover:shadow-[0_18px_38px_-20px_rgba(17,57,91,0.2)]"
                    >
                      {/* Subtle tier accent bar */}
                      <div
                        className="h-[3px] w-full"
                        style={{ backgroundColor: pkgInfo.bar }}
                      />

                      <div className="flex flex-grow flex-col p-5">
                        {/* Avatar + Identity + Batch */}
                        <div className="flex items-start gap-3">
                          <div
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] text-[14px] font-extrabold tracking-wide text-white shadow-sm"
                            style={{ backgroundColor: getAvatarBg(alumni.id) }}
                          >
                            {getInitials(alumni.name)}
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="truncate text-[15.5px] font-extrabold leading-tight text-[#070808]">
                              {alumni.name}
                            </h3>
                            <p className="mt-0.5 truncate text-[12.5px] font-semibold text-[#535353]">
                              {alumni.role}
                            </p>
                          </div>

                          <span className="mc-mono shrink-0 rounded-lg border border-[#D6DCEE] bg-white px-2 py-0.5 text-[11px] font-bold text-[#11395B]">
                            {alumni.year}
                          </span>
                        </div>

                        <div className="my-4 h-px w-full bg-[#E6ECF6]" />

                        {/* Placement Details */}
                        <div className="flex-grow space-y-2 text-[13px] text-[#535353]">
                          <p className="flex items-center gap-2 font-bold text-[#11395B]">
                            <FaBuilding className="h-3 w-3 shrink-0 text-[#325E75]" />
                            <span className="truncate">{alumni.company}</span>
                          </p>
                          <p className="flex items-start gap-2">
                            <FaGraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#325E75]" />
                            <span className="leading-snug">{alumni.course}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <FaMapMarkerAlt className="h-3 w-3 shrink-0 text-[#325E75]" />
                            <span>{alumni.location}</span>
                          </p>
                        </div>

                        {/* Package Footer */}
                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E6ECF6] pt-3.5">
                          <span
                            className="inline-flex items-center gap-1.5 text-[11.5px] font-bold"
                            style={{ color: pkgInfo.text }}
                          >
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: pkgInfo.dot }}
                            />
                            {pkgInfo.label}
                          </span>
                          <span
                            className="mc-mono rounded-full border px-3 py-1 text-[12.5px] font-extrabold"
                            style={{
                              backgroundColor: pkgInfo.bg,
                              borderColor: pkgInfo.border,
                              color: pkgInfo.text,
                            }}
                          >
                            ₹{alumni.pkg} LPA
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="mt-8 rounded-[24px] border border-dashed border-[#D6DCEE] bg-[#F8FAFE] py-16 text-center">
                <FaUsers className="mx-auto mb-3 text-4xl text-[#B8CFE7]" />
                <p className="text-[16px] font-bold text-[#11395B]">
                  No matching alumni found
                </p>
                <p className="mt-1 text-[14px] text-[#707070]">
                  Try adjusting your search keywords, package range, or batch year.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mc-btn-primary mt-5 inline-flex cursor-pointer items-center gap-2 px-7 py-3 text-[14px]"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Final Midnight CTA */}
      <section className="mc-grid-dark relative overflow-hidden py-20 text-white sm:py-24">
        <div className="mc-container-faq text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#B8CFE7]">
            <FaStar className="text-[#FFBD2E]" />
            Placement Driven Education
          </span>
          <h2 className="mt-5 text-[30px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[44px]">
            Be Our Next Success Story
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#D6DCEE] sm:text-[17px]">
            Join AccenLearn programs and land your dream job at top Indian companies with packages from 4 to 8 LPA.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="mc-btn-primary inline-flex w-full items-center justify-center gap-2.5 px-10 py-4 text-[16px] sm:w-auto"
              style={{ boxShadow: "0 0 26px rgba(254, 47, 47, 0.35)" }}
            >
              <span>Enroll Now</span>
              <FaArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/#programs"
              className="mc-btn-ghost-dark inline-flex w-full items-center justify-center gap-2 px-8 py-4 text-[15px] sm:w-auto"
            >
              Browse Programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Alumni;
