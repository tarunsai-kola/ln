import React, { useEffect, useState } from "react";
import AdvancedApplyPopup from "../../components/AdvancedApplyPopup";
import { getMasterclassCourseData } from "../../shared/masterclassCourseData";
import Workshop2 from "./Workshop2";
import "./masterclass/masterclassTheme.css";
import MasterclassHero from "./masterclass/MasterclassHero";
import MasterclassBridge from "./masterclass/MasterclassBridge";
import MasterclassLiveProof from "./masterclass/MasterclassLiveProof";
import MasterclassCurriculum from "./masterclass/MasterclassCurriculum";
import MasterclassOffers from "./masterclass/MasterclassOffers";

const MasterclassCoursePage = ({ title = "Full Stack Software Development" }) => {
  const data = getMasterclassCourseData(title);
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const distFromBottom =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setShowDock(y > 540 && distFromBottom > 380);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Safe fallback for courses not yet migrated to the new masterclass template
  if (!data) {
    return <Workshop2 title={title} />;
  }

  const handleOpenApply = () => setIsApplyOpen(true);
  const handleCloseApply = () => setIsApplyOpen(false);

  const handleScrollToCurriculum = () => {
    const el = document.getElementById("curriculum");
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="mc-root min-h-screen w-full antialiased selection:bg-[#FF3838]/15 selection:text-[#000F1B]">
      <MasterclassHero
        data={data}
        onEnroll={handleOpenApply}
        onScrollToCurriculum={handleScrollToCurriculum}
      />

      <MasterclassBridge data={data} onEnroll={handleOpenApply} />

      <MasterclassLiveProof data={data} />

      <MasterclassCurriculum data={data} />

      <MasterclassOffers
        data={data}
        onEnroll={handleOpenApply}
        showDock={showDock}
      />

      {isApplyOpen && (
        <AdvancedApplyPopup
          onClose={handleCloseApply}
          initialDomain={data.title}
        />
      )}
    </div>
  );
};

export default MasterclassCoursePage;
