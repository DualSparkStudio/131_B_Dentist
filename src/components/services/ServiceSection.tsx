import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Service } from "../../data/services";
import Reveal from "../ui/Reveal";
import Image from "../ui/Image";

type Props = {
  service: Service;
  index: number;
};

export default function ServiceSection({ service, index }: Props) {
  const isRight = service.alignment === "right";

  return (
    <section
      id={service.slug}
      className={`relative ${index % 2 === 0 ? "bg-sand-50" : "bg-sand-100"} py-16 md:py-24 lg:py-32`}
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
        <div
          className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-8 ${isRight ? "" : ""}`}
        >
          <div
            className={`lg:col-span-5 ${isRight ? "lg:col-start-8 lg:order-2" : "lg:col-start-1"}`}
          >
            <Reveal>
              <p className="mb-4 font-serif text-6xl font-light text-stone-900/10">
                {service.accent}
              </p>
              <p className="mb-6 text-[10px] uppercase tracking-editorial text-stone-900/50">
                {service.duration}
              </p>
              <h2 className="font-serif text-5xl font-light leading-tight text-stone-950 md:text-6xl lg:text-7xl">
                {service.title}
              </h2>
              <p className="mt-6 font-serif text-xl font-light italic text-stone-900/45">
                {service.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10 space-y-6">
              <p className="text-lg font-light leading-relaxed text-stone-900/65">
                {service.description}
              </p>
              {service.narrative.map((para) => (
                <p
                  key={para.slice(0, 24)}
                  className="text-base font-light leading-relaxed text-stone-900/50"
                >
                  {para}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.3} className="mt-12">
              <Link
                to={`/booking?service=${service.slug}`}
                className="inline-flex items-center gap-4 text-[11px] uppercase tracking-editorial text-stone-950 transition-all duration-500 hover:gap-6"
              >
                Book consultation
                <span>→</span>
              </Link>
            </Reveal>
          </div>

          <div
            className={`relative lg:col-span-6 ${isRight ? "lg:col-start-1 lg:order-1" : "lg:col-start-7"}`}
          >
            <Reveal delay={0.1}>
              <motion.div
                className="image-reveal relative"
                initial={{ opacity: 1, y: isRight ? 24 : -24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  className="aspect-[4/5] overflow-hidden shadow-soft"
                  initial={{ scale: 1.05 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: isRight ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className={`glass-panel absolute -bottom-10 max-w-[200px] p-6 ${isRight ? "-right-4 md:-right-10" : "-left-4 md:-left-10"}`}
                >
                  <p className="text-[9px] uppercase tracking-editorial text-stone-900/45">
                    Expert care
                  </p>
                  <p className="mt-2 font-serif text-lg font-light text-stone-950">
                    Bespoke to you
                  </p>
                </motion.div>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
