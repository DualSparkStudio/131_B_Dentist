import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "../ui/Reveal";

const testimonials = [
  {
    quote:
      "It felt less like a dental visit and more like being welcomed into a private gallery. Every detail whispered care.",
    name: "Sofia Lindberg",
    detail: "Veneers · Stockholm",
  },
  {
    quote:
      "I've never experienced dentistry with such quiet confidence. Dr. Nordström understood exactly what I wanted before I could articulate it.",
    name: "Marcus Berg",
    detail: "Smile Makeover · Oslo",
  },
  {
    quote:
      "The space alone dissolves anxiety. The result exceeded anything I imagined — luminous, natural, entirely mine.",
    name: "Amelia Chen",
    detail: "Whitening & Contouring · Copenhagen",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative overflow-hidden bg-stone-950 py-16 text-sand-50 md:py-24 lg:py-32">
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, sand 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
        <Reveal>
          <p className="mb-10 text-[10px] uppercase tracking-editorial text-sand-200/40">
            Patient Reflections
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-10">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-3xl font-light leading-snug md:text-5xl lg:text-6xl"
              >
                &ldquo;{testimonials[index].quote}&rdquo;
              </motion.blockquote>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-16 flex flex-col gap-2 md:flex-row md:items-center md:gap-8"
              >
                <p className="text-sm font-medium text-sand-100">
                  {testimonials[index].name}
                </p>
                <span className="hidden h-px w-8 bg-sand-200/20 md:block" />
                <p className="text-[11px] uppercase tracking-editorial text-sand-200/40">
                  {testimonials[index].detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex gap-4 lg:col-span-2 lg:justify-end">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-14 w-14 items-center justify-center border border-sand-200/20 transition-colors duration-500 hover:border-sand-200/50 hover:bg-sand-200/5"
            >
              <span className="text-lg">←</span>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-14 w-14 items-center justify-center border border-sand-200/20 transition-colors duration-500 hover:border-sand-200/50 hover:bg-sand-200/5"
            >
              <span className="text-lg">→</span>
            </button>
          </div>
        </div>

        <div className="mt-20 flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-px transition-all duration-500 ${
                i === index ? "w-12 bg-sand-200" : "w-6 bg-sand-200/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
