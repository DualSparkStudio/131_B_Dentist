import { motion } from "framer-motion";
import { services } from "../data/services";
import ServiceSection from "../components/services/ServiceSection";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";

export default function Services() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="scroll-mt-24 pt-32"
    >
      <section className="mx-auto max-w-[1600px] px-6 pb-12 md:px-12 md:pb-16 lg:px-20 lg:pb-24">
        <Reveal>
          <p className="mb-8 text-[10px] uppercase tracking-[0.35em] text-stone-900/50">
            Treatments
          </p>
          <h1 className="max-w-4xl font-serif text-[clamp(3rem,8vw,7rem)] font-light leading-[0.95] text-stone-950">
            Curated care,
            <br />
            <span className="italic text-stone-900/45">composed like art.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.2} className="mt-16 max-w-xl">
          <p className="text-lg font-light leading-relaxed text-stone-900/60">
            Five specialist treatments. Each service is an immersive
            editorial experience — image-first, story-led, and designed for those
            who expect the exceptional.
          </p>
        </Reveal>

        <nav className="mt-20 flex flex-wrap gap-x-10 gap-y-4 border-t border-stone-900/10 pt-10">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="text-[11px] uppercase tracking-editorial text-stone-900/40 transition-colors duration-500 hover:text-stone-950"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </section>

      {services.map((service, index) => (
        <ServiceSection key={service.slug} service={service} index={index} />
      ))}

      <section className="bg-stone-950 py-16 text-sand-50 md:py-24">
        <div className="mx-auto max-w-[1600px] px-6 text-center md:px-12 lg:px-20">
          <Reveal>
            <h2 className="font-serif text-4xl font-light md:text-6xl">
              Not sure where to begin?
            </h2>
            <p className="mx-auto mt-8 max-w-md text-base font-light text-sand-200/60">
              A private aesthetic consultation will guide you — unhurried,
              insightful, and complimentary.
            </p>
            <div className="mt-12">
              <Button
                to="/booking"
                className="!bg-sand-50 !text-stone-950 hover:!bg-white"
              >
                Book Consultation
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </motion.main>
  );
}
