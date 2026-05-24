import { motion } from "framer-motion";
import Reveal from "../ui/Reveal";
import Image from "../ui/Image";
import { images } from "../../data/images";

export default function DoctorStory() {
  return (
    <section
      id="dentist"
      className="overflow-hidden bg-sand-50 py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <Reveal>
              <div className="image-reveal relative">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="aspect-[3/4] overflow-hidden shadow-soft"
                >
                  <Image
                    src={images.doctor}
                    alt="Dr. Elena Nordström"
                    className="h-full w-full object-cover object-top"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="absolute -right-8 top-1/4 hidden aspect-square w-48 overflow-hidden shadow-soft md:block lg:-right-16 lg:w-64"
                >
                  <Image
                    src={images.dentalProcedure}
                    alt="Dental craftsmanship detail"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="mb-6 text-[10px] uppercase tracking-editorial text-stone-900/50">
                Lead Dentist
              </p>
              <h2 className="font-serif text-5xl font-light leading-[1.05] text-stone-950 md:text-6xl">
                Dr. Elena
                <br />
                Nordström
              </h2>
            </Reveal>

            <Reveal delay={0.15} className="mt-12 space-y-8">
              <p className="text-lg font-light leading-relaxed text-stone-900/65">
                Trained in Stockholm and Milan, Dr. Nordström brings two decades
                of aesthetic dentistry to a practice rooted in Scandinavian
                restraint — where technology serves artistry, never the reverse.
              </p>
              <p className="text-base font-light leading-relaxed text-stone-900/50">
                Her philosophy is simple: the most beautiful smiles are the ones
                no one notices were designed. She leads a team of twelve
                specialists united by a shared devotion to calm, precise care.
              </p>

              <div className="grid grid-cols-3 gap-8 border-t border-stone-900/10 pt-12">
                {[
                  { value: "22", label: "Years practice" },
                  { value: "12", label: "Specialists" },
                  { value: "98%", label: "Patient satisfaction" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-4xl font-light text-stone-950">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[10px] uppercase tracking-editorial text-stone-900/45">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
