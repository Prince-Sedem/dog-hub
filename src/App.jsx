import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import HeroList from "./pages/HeroList";
import About from "./components/About";
import Services from "./components/Services";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import GallerySection from "./components/GallerySection";
import ScrollToTop from "./components/ScrollToTop";

import AvailableDogs from "./components/AvailableDogs";

import "./App.css";
import EmergencySupport from "./components/EmergencySupport";
import BlogSection from "./components/BlogSection";
import BookingSection from "./components/BookingSection";
import Testimonials from "./components/Testimonials";

function HomePage() {
  return (
    <>
      <HeroList />
      <Services />
      <About />
      <GallerySection />
      <BlogSection />
      <BookingSection />
      <Contact />
      <Testimonials />
      <EmergencySupport />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/available-dogs" element={<AvailableDogs />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;