import { createBrowserRouter, Navigate, useParams } from "react-router-dom";

const RedirectToPrograms = () => {
  const { category, slug } = useParams();
  return <Navigate to={`/programs/${category}/${slug}`} replace />;
};


import Layout from "../layout/Layout.jsx";
import Home from "../pages/Home/Home.jsx";
import Aboutindex from "../pages/About/Aboutindex.jsx";
import Mentor from "../pages/Mentor/Mentor.jsx";
import MentorDashboardAccessForm from "../pages/Mentor/mentoronboading.jsx";
import MentorLogin from "../pages/Mentor/MentorLogin.jsx";
import Workshopindex from "../pages/workshop/Workshop.jsx";
import Workshop2 from "../pages/workshop/Workshop2.jsx";
import MasterclassCoursePage from "../pages/workshop/MasterclassCoursePage.jsx";
import Contact from "../pages/contact/Contact.jsx";
import Leadership from "../pages/Leadership/Leadership.jsx";
import Collaboration from "../pages/Collaboration/Collaboration.jsx";
import Internship from "../pages/Internship/Internship.jsx";
import InternshipApply from "../pages/Internship/InternshipApply.jsx";
import DocumentPreview from "../pages/Home/DocumentPreview.jsx";
import Blogs from "../pages/Resources/Blogs/Blogs.jsx"
import BlogDetails from "../pages/Resources/BlogDetails/BlogDetails.jsx";
import FAQ from "../pages/Resources/FAQ/FAQ.jsx";
import ResumeTemplates from "../pages/Resources/ResumeTemplates/ResumeTemplates.jsx";
import ServicesPage from "../pages/Services/ServicesPage";
import CoursesPage from "../pages/Courses/CoursesPage.jsx";
import CourseDetailsPage from "../pages/Courses/CourseDetailsPage.jsx";
import Alumni from "../pages/Alumni/Alumni.jsx";
import IotipPage from "../marketingiotip/IotipPage.jsx";
import Terms from "../pages/Terms/Terms.jsx";
import HiringPartners from "../pages/HiringPartners/HiringPartners.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/preview",
        element: <DocumentPreview />,
      },
      {
        path: "/about",
        element: <Aboutindex />,
      },
      {
        path: "/mentor",
        element: <Mentor />,
      },
      {
        path: "/workshops/:category/:slug",
        element: <RedirectToPrograms />,
      },
      {
        path: "/workshops/:category",
        element: <Navigate to="/programs" replace />,
      },
      {
        path: "/workshops",
        element: <Navigate to="/programs" replace />,
      },
      {
        path: "/programs/tech/artificial-intelligence",
        element: <MasterclassCoursePage title="Artificial Intelligence" />
      },
      {
        path: "/programs/tech/data-structures-and-algorithms",
        element: <MasterclassCoursePage title="Data Structures and Algorithms" />
      }, {
        path: "/programs/tech/full-stack-software-development",
        element: <MasterclassCoursePage title="Full Stack Software Development" />
      }, {
        path: "/programs/tech/machine-learning",
        element: <MasterclassCoursePage title="Machine Learning" />
      }, {
        path: "/programs/tech/data-science",
        element: <MasterclassCoursePage title="Data Science" />
      }, {
        path: "/programs/tech/cloud-computing",
        element: <MasterclassCoursePage title="Cloud Computing" />
      }, {
        path: "/programs/tech/cyber-security",
        element: <MasterclassCoursePage title="Cyber Security" />
      }, {
        path: "/programs/tech/data-analytics",
        element: <MasterclassCoursePage title="Data Analytics" />
      }, {
        path: "/programs/tech/devops",
        element: <MasterclassCoursePage title="DevOps" />
      }, {
        path: "/programs/tech/sql",
        element: <MasterclassCoursePage title="SQL" />
      }, {
        path: "/programs/tech/ui-ux-design",
        element: <MasterclassCoursePage title="UI/UX Design" />
      }, {
        path: "/programs/tech/embedded-systems",
        element: <MasterclassCoursePage title="Embedded Systems" />
      }, {
        path: "/programs/tech/vlsi-design",
        element: <MasterclassCoursePage title="VLSI Design" />
      }, {
        path: "/programs/tech/android-app-development",
        element: <MasterclassCoursePage title="Android App Development" />
      }, {
        path: "/programs/tech/iot-robotics",
        element: <MasterclassCoursePage title="IoT & Robotics" />
      }, {
        path: "/programs/tech/autocad",
        element: <MasterclassCoursePage title="AutoCAD" />
      }, {
        path: "/programs/management/digital-marketing",
        element: <MasterclassCoursePage title="Digital Marketing" />
      }, {
        path: "/programs/management/human-resource",
        element: <MasterclassCoursePage title="Human Resource" />
      }, {
        path: "/programs/management/finance",
        element: <MasterclassCoursePage title="Finance" />
      }, {
        path: "/programs/management/business-analytics",
        element: <MasterclassCoursePage title="Business Analytics" />
      }, {
        path: "/programs/management/stock-market",
        element: <MasterclassCoursePage title="Stock Market" />
      }, {
        path: "/programs/management/graphics-designing",
        element: <MasterclassCoursePage title="Graphics Designing" />
      }, {
        path: "/programs/medical/psychology",
        element: <MasterclassCoursePage title="Psychology" />
      }, {
        path: "/programs/medical/medical-coding",
        element: <MasterclassCoursePage title="Medical Coding" />
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
         path: "/leadership",
         element: <Leadership />,
       },
       {
         path: "/collaboration",
         element: <Collaboration />,
       },
       {
         path: "/internship",
         element: <Internship />,
       },
       {
         path: "/internship-apply",
         element: <InternshipApply />,
       },{
        path:"/resources/blogs",
        element:<Blogs />
       },{
        path:"/resources/blog/:slug",
        element:<BlogDetails />
       },{
        path:"/resources/faq",
        element:<FAQ />
       },{
        path:"/resources/resume-templates",
        element:<ResumeTemplates />
       },
       {
  path: "/services",
  element: <ServicesPage />,
},
{
  path: "/courses",
  element: <CoursesPage />,
},
{
  path: "/courses/:slug",
  element: <CourseDetailsPage />,
},
{
  path: "/alumni",
  element: <Alumni />,
},
{
  path: "/terms",
  element: <Terms />,
},
{
  path: "/terms-and-conditions",
  element: <Terms />,
},
{
  path: "/hiring-partners",
  element: <HiringPartners />,
},
{
  path: "/hiringpartners",
  element: <Navigate to="/hiring-partners" replace />,
}
    ],
  },
  {
    path: "/iotip",
    element: <IotipPage />,
  }
]);
