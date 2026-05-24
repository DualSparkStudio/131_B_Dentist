import { motion } from "framer-motion";
import Hero from "../components/home/Hero";
import Philosophy from "../components/home/Philosophy";
import Transformations from "../components/home/Transformations";
import TreatmentExperience from "../components/home/TreatmentExperience";
import DoctorStory from "../components/home/DoctorStory";
import Testimonials from "../components/home/Testimonials";
import AppointmentCTA from "../components/home/AppointmentCTA";

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Hero />
      <Philosophy />
      <Transformations />
      <TreatmentExperience />
      <DoctorStory />
      <Testimonials />
      <AppointmentCTA />
    </motion.main>
  );
}
