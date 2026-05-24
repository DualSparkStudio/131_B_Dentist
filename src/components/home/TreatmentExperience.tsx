import { motion } from "framer-motion";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import Image from "../ui/Image";
import { images } from "../../data/images";

const steps = [
  {
    num: "01",
    title: "Arrival",
    text: "Warm linen, herbal tea, and a moment of stillness before your consultation begins.",
  },
  {
    num: "02",
    title: "Discovery",
    text: "Digital scanning and aesthetic mapping — understanding your smile as architecture.",
  },
  {
    num: "03",
    title: "Craft",
    text: "Treatments performed with microscope precision in our light-filled atelier.",
  },
  {
    num: "04",
    title: "Afterglow",
    text: "Personalized care rituals and follow-up designed to preserve your radiance.",
  },
];

export default function TreatmentExperience() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="grid lg:min-h-screen lg:grid-cols-2">
        <div className="relative order-2 flex items-center bg-sand-50 px-6 py-16 md:px-12 lg:order-1 lg:px-20 lg:py-0">
          <div className="max-w-lg">
            <Reveal>
              <p className="mb-6 text-[10px] uppercase tracking-editorial text-stone-900/50">
                The Experience
              </p>
              <h2 className="font-serif text-5xl font-light leading-tight text-stone-950 md:text-6xl">
                A ritual,
                <br />
                <span className="italic text-stone-900/45">not a procedure.</span>
              </h2>
            </Reveal>

            <div className="mt-10 space-y-8">
              {steps.map((step, i) => (
                <Reveal key={step.num} delay={i * 0.1}>
                  <motion.div
                    className="group flex gap-8 border-t border-stone-900/10 pt-8"
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="font-serif text-2xl font-light text-stone-900/25">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-light text-stone-950">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm font-light leading-relaxed text-stone-900/55">
                        {step.text}
                      </p>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.4} className="mt-16">
              <Button to="/services" variant="ghost">
                Explore Treatments
              </Button>
            </Reveal>
          </div>
        </div>

        <div className="relative order-1 min-h-[60vh] lg:order-2 lg:min-h-screen">
          <motion.div
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={images.clinic}
              alt="Premium dental treatment experience"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-stone-950/15" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
