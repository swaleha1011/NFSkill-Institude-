import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import FAQs from "./pages/FAQs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Trainers from "./pages/Trainers";
import WhyChooseUs from "./pages/WhyChooseUs";
import Login from "./pages/Login";
import AdminLogin from "./pages/AdminLogin";
import Contact from "./pages/Contact";

// Student LMS Imports
import StudentLayout from "./LMS/layout/StudentLayout";
import StudentDashboard from "./LMS/layout/StudentDashboard";
import MyCourses from "./LMS/student/MyCourses";
import VideoLectures from "./LMS/student/VideoLectures";

import "./App.css";

function App() {
  const location = useLocation();

  const isStudentPage = location.pathname.startsWith("/student");

  return (
    <>
      <ScrollToTop />

      {!isStudentPage && <Navbar />}

      <main>
        <Routes>

          {/* Public Website Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/why-choose-us" element={<WhyChooseUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          {/* Student LMS Routes */}
          <Route path="/student" element={<StudentLayout />}>

            <Route index element={<StudentDashboard />} />

            <Route
              path="dashboard"
              element={<StudentDashboard />}
            />

            <Route
              path="courses"
              element={<MyCourses />}
            />

            <Route
              path="lectures"
              element={<Navigate to="/student/video-lectures" replace />}
            />

            <Route
              path="video-lectures"
              element={<VideoLectures />}
            />

          </Route>

          {/* Default Route */}
          <Route path="*" element={<Home />} />

        </Routes>
      </main>

      {!isStudentPage && <Footer />}
    </>
  );
}

export default App;