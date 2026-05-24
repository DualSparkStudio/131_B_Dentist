import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "../ui/Reveal";
import Image from "../ui/Image";
import { images, withWidth } from "../../data/images";

const cases = [
  {
    id: "01",
    title: "Natural Veneers",
    subtitle: "Stockholm · 2024",
    before: withWidth(images.dental, 800),
    after: withWidth(images.smile, 800),
    story:
      "Subtle porcelain layers restored symmetry without altering her natural character — the smile she always imagined, finally at rest.",
  },
  {
    id: "02",
    title: "Smile Renewal",
    subtitle: "Oslo · 2024",
    before: withWidth(images.portrait, 800),
    after: withWidth(images.interior, 800),
    story:
      "A comprehensive makeover guided by facial harmony — whitening, contouring, and micro-adjustments composed like a portrait.",
  },
  {
    id: "03",
    title: "Invisalign Journey",
    subtitle: "Copenhagen · 2023",
    before: withWidth(images.portraitAlt, 800),
    after: withWidth(images.doctor, 800),
    story:
      "Invisible alignment over fourteen months — discreet, disciplined, and transformative without a single visible bracket.",
  },
];

export default function Transformations() {
  const [active, setActive] = useState(0);
  const current = cases[active];

  return (
    <section className="bg-sand-100 py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <div>
              <p className="mb-6 text-[10px] uppercase tracking-editorial text-stone-900/50">
                Transformations
              </p>
              <h2 className="max-w-2xl font-serif text-5xl font-light leading-tight text-stone-950 md:text-6xl lg:text-7xl">
                Stories written
                <span className="italic text-stone-900/45"> in light.</span>
              </h2>
            </div>
            <div className="flex gap-6">
              {cases.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`text-[11px] uppercase tracking-editorial transition-colors duration-500 ${
                    active === i
                      ? "text-stone-950"
                      : "text-stone-900/30 hover:text-stone-900/60"
                  }`}
                >
                  {c.id}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-2 gap-4 md:gap-6"
              >
                <div className="image-reveal relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={current.before}
                    alt="Before treatment"
                    className="h-full w-full object-cover grayscale"
                  />
                  <span className="absolute bottom-6 left-6 text-[10px] uppercase tracking-editorial text-white/80">
                    Before
                  </span>
                </div>
                <div className="image-reveal relative -mt-16 aspect-[3/4] overflow-hidden md:-mt-24">
                  <Image
                    src={current.after}
                    alt="After treatment"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-6 left-6 text-[10px] uppercase tracking-editorial text-white/80">
                    After
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-center lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[10px] uppercase tracking-editorial text-stone-900/50">
                  {current.subtitle}
                </p>
                <h3 className="mt-4 font-serif text-4xl font-light text-stone-950">
                  {current.title}
                </h3>
                <p className="mt-8 text-base font-light leading-relaxed text-stone-900/60">
                  {current.story}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
