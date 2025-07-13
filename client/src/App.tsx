// client/src/App.tsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Dummy pages
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import ManpowerServices from './pages/ManpowerServices';
import Training from './pages/Training';
import HotJobs from './pages/HotJobs';
import Blogs from './pages/Blogs';
import ContactUs from './pages/ContactUs';
import FAQ from './pages/FAQ';
import './App.scss';
import CourseInfo from './pages/CourseInfo';
import WhatsAppBubble from './components/WhatsAppBubble/WhatsAppBubble';

const App = () => {
  return (
    <div className="appWrapper">

<>
      <Navbar />
      <WhatsAppBubble/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/manpower-services" element={<ManpowerServices />} />
        <Route path="/training" element={<Training />} />
        <Route path="/hot-jobs" element={<HotJobs />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/course-info/:id" element={<CourseInfo />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>
      <Footer />
    </>
    </div>
    
  );
};

export default App;
