import { motion } from "framer-motion";
import Reveal from "../ui/Reveal";
import Image from "../ui/Image";
import { images } from "../../data/images";

export default function Philosophy() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-sand-50 py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:col-start-1">
            <Reveal>
              <p className="mb-6 text-[10px] uppercase tracking-editorial text-stone-900/50">
                About Our Clinic
              </p>
              <h2 className="font-serif text-5xl font-light leading-[1.05] text-stone-950 md:text-6xl lg:text-7xl">
                Less noise.
                <br />
                <span className="italic text-stone-900/45">More intention.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.15} className="mt-12 space-y-8">
              <p className="text-lg font-light leading-relaxed text-stone-900/65">
                We believe exceptional dentistry should feel like entering a
                quiet gallery — unhurried, considered, and deeply personal.
              </p>
              <p className="text-base font-light leading-relaxed text-stone-900/50">
                Every surface, every instrument, every moment of care is
                designed to dissolve anxiety and restore confidence. No
                clinical clutter. No rushed appointments. Only the art of
                restoring natural beauty.
              </p>
              <div className="editorial-line" />
              <p className="font-serif text-2xl font-light italic text-stone-900/40">
                "Precision is a form of kindness."
              </p>
            </Reveal>
          </div>

          <div className="relative lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.2}>
              <div className="image-reveal relative">
                <motion.div
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                  className="aspect-[4/5] overflow-hidden shadow-soft"
                >
                  <Image
                    src={images.clinical}
                    alt="Minimal Scandinavian treatment room"
                    className="h-full w-full object-cover"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.4 }}
                  className="glass-panel absolute -bottom-12 -left-6 max-w-xs p-8 md:-left-12 lg:-left-20"
                >
                  <p className="text-[10px] uppercase tracking-editorial text-stone-900/50">
                    Since 2008
                  </p>
                  <p className="mt-3 font-serif text-3xl font-light text-stone-950">
                    4,200+
                  </p>
                  <p className="mt-1 text-sm text-stone-900/60">
                    smiles restored with quiet excellence
                  </p>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
