import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import ScrollToHash from "./components/layout/ScrollToHash";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Booking from "./pages/Booking";

export default function App() {
  const location = useLocation();

  return (
    <>
      <ScrollToHash />
      <Header />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
}
