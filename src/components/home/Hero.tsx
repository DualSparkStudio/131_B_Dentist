import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Button from "../ui/Button";
import Image from "../ui/Image";
import { images } from "../../data/images";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -80]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-end overflow-hidden"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <Image
          src={images.hero}
          alt="Serene dental studio interior with natural light"
          className="h-[120%] w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sand-50 via-sand-50/40 to-transparent" />
        <div className="absolute inset-0 bg-stone-950/10" />
      </motion.div>

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-24 pt-40 md:px-12 md:pb-32 lg:px-20 lg:pb-40"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 text-[10px] font-medium uppercase tracking-[0.35em] text-stone-900/60"
        >
          Premium Dental Clinic
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl font-serif text-[clamp(3.5rem,10vw,8.5rem)] font-light leading-[0.92] tracking-tight text-stone-950"
        >
          Where silence
          <br />
          <span className="italic text-stone-900/50">meets smile.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 flex flex-col gap-8 md:mt-24 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-base font-light leading-relaxed text-stone-900/70 md:text-lg">
            A sanctuary of understated luxury — where every treatment is
            choreographed with the calm of a Nordic spa and the precision of
            fine craftsmanship.
          </p>
          <Button to="/booking">Book Appointment</Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-stone-900/40">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="block h-12 w-px bg-stone-900/20"
        />
      </motion.div>
    </section>
  );
}
