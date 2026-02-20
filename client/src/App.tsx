// client/src/App.tsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import ManpowerServices from './pages/ManpowerServices';
import Training from './pages/Training';
// import HotJobs from './pages/Careers';
import Blogs from './pages/Blogs';
import ContactUs from './pages/ContactUs';
import FAQ from './pages/FAQ';
import './App.scss';
import CourseInfo from './pages/CourseInfo';
import WhatsAppBubble from './components/WhatsAppBubble/WhatsAppBubble';
import { AuthProvider } from './context/AuthContext';
import AdminLogin from './pages/AdminLogin';
import ProtectedRoute from './routes/ProtectedRoute';
import AdminDashboard from './pages/admin/AdminDashboard';
import BlogDetail from './pages/BlogDetail';
import Gallery from './pages/Gallery';
import Careers from './pages/Careers';
import JobInfo from './pages/JobInfo';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import StudyAbroad from './pages/StudyAbroad'
const App = () => {
  return (
    <div className="appWrapper">

<>
 <ScrollToTop />
      <Navbar />
      <AuthProvider >
      <WhatsAppBubble/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/manpower-services" element={<ManpowerServices />} />
        <Route path="/training" element={<Training />} />
        <Route path="/study-abroad" element={<StudyAbroad />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:id" element={<JobInfo />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blogs/:id" element={<BlogDetail />} />
        <Route path="/course-info/:id" element={<CourseInfo />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin/*" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
      </Routes>
      </AuthProvider>
      <Footer />
    </>
    </div>
    
  );
};

export default App;
