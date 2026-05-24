import { motion } from "framer-motion";
import BookingFlow from "../components/booking/BookingFlow";
import Reveal from "../components/ui/Reveal";
import Image from "../components/ui/Image";
import { images } from "../data/images";

export default function Booking() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen pt-28"
    >
      <div className="absolute inset-0">
        <Image
          src={images.hero}
          alt=""
          className="h-full w-full object-cover"
          aria-hidden
        />
        <div className="absolute inset-0 bg-sand-50/85 backdrop-blur-sm" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-6 py-16 md:px-12 md:py-24 lg:px-20">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="mb-6 text-[10px] uppercase tracking-[0.35em] text-stone-900/50">
                Book Appointment
              </p>
              <h1 className="font-serif text-5xl font-light leading-tight text-stone-950 md:text-6xl">
                An hour of
                <br />
                <span className="italic text-stone-900/45">unhurried care.</span>
              </h1>
              <p className="mt-8 text-base font-light leading-relaxed text-stone-900/60">
                Private consultations are complimentary. Select your treatment,
                choose a time, and we will prepare the studio for your arrival.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-12 hidden lg:block">
              <div className="space-y-6 border-t border-stone-900/10 pt-10">
                {[
                  "Complimentary aesthetic consultation",
                  "Same-week availability for new patients",
                  "Discreet, private treatment suites",
                ].map((item) => (
                  <p
                    key={item}
                    className="flex items-start gap-4 text-sm font-light text-stone-900/55"
                  >
                    <span className="mt-2 block h-px w-6 shrink-0 bg-stone-900/20" />
                    {item}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.15}>
              <BookingFlow />
            </Reveal>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
