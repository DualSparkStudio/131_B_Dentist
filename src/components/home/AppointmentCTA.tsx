import { motion } from "framer-motion";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import Image from "../ui/Image";
import { images } from "../../data/images";

export default function AppointmentCTA() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
        <div className="relative min-h-[70vh] overflow-hidden">
          <motion.div
            initial={{ scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={images.hero}
              alt="Nordic Smile studio"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-stone-950/50" />
          </motion.div>

          <div className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center md:px-20">
            <Reveal>
              <p className="mb-8 text-[10px] uppercase tracking-[0.35em] text-sand-100/60">
                Begin Your Journey
              </p>
              <h2 className="max-w-4xl font-serif text-5xl font-light leading-tight text-sand-50 md:text-7xl lg:text-8xl">
                Your most
                <br />
                <span className="italic text-sand-100/70">considered smile.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2} className="mt-12">
              <p className="mx-auto max-w-md text-base font-light text-sand-100/70">
                Private consultations available Tuesday through Saturday.
                Book your appointment for unhurried, personal care.
              </p>
            </Reveal>

            <Reveal delay={0.35} className="mt-14">
              <Button
                to="/booking"
                className="!bg-sand-50 !text-stone-950 hover:!bg-white"
              >
                Book Consultation
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
