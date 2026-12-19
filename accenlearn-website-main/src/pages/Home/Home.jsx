import React from "react";
import "../workshop/masterclass/masterclassTheme.css";
import HomeAboutSection from "./redesign/HomeAboutSection";
import HomeProgramsSection from "./redesign/HomeProgramsSection";
import HomeWhyEnrollSection from "./redesign/HomeWhyEnrollSection";
import HomeProofSection from "./redesign/HomeProofSection";

const Home = () => {
  return (
    <div className="mc-root w-full antialiased selection:bg-[#FF3838]/15 selection:text-[#000F1B]">
      <HomeAboutSection />
      <HomeProgramsSection />
      <HomeWhyEnrollSection />
      <HomeProofSection />
    </div>
  );
};

export default Home;
