import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { services } from "../../data/services";
import Button from "../ui/Button";

const steps = ["Treatment", "Schedule", "Details", "Confirm"];

const timeSlots = [
  "09:00",
  "10:30",
  "12:00",
  "14:00",
  "15:30",
  "17:00",
];

type FormData = {
  service: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction < 0 ? 80 : -80,
    opacity: 0,
  }),
};

export default function BookingFlow() {
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get("service") ?? "";

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({
    service: preselected,
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  const update = (field: keyof FormData, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const goNext = () => {
    setDirection(1);
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const goPrev = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectedService = services.find((s) => s.slug === form.service);

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel mx-auto max-w-lg p-12 text-center md:p-16"
      >
        <p className="text-[10px] uppercase tracking-editorial text-stone-900/50">
          Confirmed
        </p>
        <h2 className="mt-6 font-serif text-4xl font-light text-stone-950">
          Your visit awaits.
        </h2>
        <p className="mt-6 text-sm font-light leading-relaxed text-stone-900/60">
          A confirmation has been sent to {form.email}. We look forward to
          welcoming you to the studio.
        </p>
        {selectedService && (
          <p className="mt-8 font-serif text-xl italic text-stone-900/45">
            {selectedService.title} · {form.date} · {form.time}
          </p>
        )}
      </motion.div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-12 flex items-center justify-between">
        {steps.map((label, i) => (
          <div key={label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-[10px] transition-all duration-700 ${
                  i <= step
                    ? "bg-stone-950 text-sand-50"
                    : "border border-stone-900/15 text-stone-900/30"
                }`}
              >
                {i + 1}
              </div>
              <span
                className={`mt-2 hidden text-[9px] uppercase tracking-editorial md:block ${
                  i <= step ? "text-stone-950" : "text-stone-900/30"
                }`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`mx-2 h-px flex-1 transition-colors duration-700 ${
                  i < step ? "bg-stone-950" : "bg-stone-900/10"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="glass-panel overflow-hidden p-8 shadow-soft md:p-12">
          <AnimatePresence mode="wait" custom={direction}>
            {step === 0 && (
              <motion.div
                key="treatment"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[10px] uppercase tracking-editorial text-stone-900/50">
                  Select Treatment
                </p>
                <h3 className="mt-4 font-serif text-3xl font-light text-stone-950">
                  What brings you to us?
                </h3>
                <div className="mt-10 space-y-3">
                  {services.map((s) => (
                    <label
                      key={s.slug}
                      className={`flex cursor-pointer items-center justify-between border px-6 py-5 transition-all duration-500 ${
                        form.service === s.slug
                          ? "border-stone-950 bg-white/80"
                          : "border-stone-900/10 bg-white/30 hover:border-stone-900/25"
                      }`}
                    >
                      <span className="font-serif text-xl font-light">
                        {s.title}
                      </span>
                      <input
                        type="radio"
                        name="service"
                        value={s.slug}
                        checked={form.service === s.slug}
                        onChange={(e) => update("service", e.target.value)}
                        className="sr-only"
                      />
                      <span
                        className={`h-4 w-4 rounded-full border-2 transition-colors ${
                          form.service === s.slug
                            ? "border-stone-950 bg-stone-950"
                            : "border-stone-900/20"
                        }`}
                      />
                    </label>
                  ))}
                  <label
                    className={`flex cursor-pointer items-center justify-between border px-6 py-5 transition-all duration-500 ${
                      form.service === "consultation"
                        ? "border-stone-950 bg-white/80"
                        : "border-stone-900/10 bg-white/30 hover:border-stone-900/25"
                    }`}
                  >
                    <span className="font-serif text-xl font-light italic text-stone-900/60">
                      General Consultation
                    </span>
                    <input
                      type="radio"
                      name="service"
                      value="consultation"
                      checked={form.service === "consultation"}
                      onChange={(e) => update("service", e.target.value)}
                      className="sr-only"
                    />
                    <span
                      className={`h-4 w-4 rounded-full border-2 ${
                        form.service === "consultation"
                          ? "border-stone-950 bg-stone-950"
                          : "border-stone-900/20"
                      }`}
                    />
                  </label>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="schedule"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[10px] uppercase tracking-editorial text-stone-900/50">
                  Schedule
                </p>
                <h3 className="mt-4 font-serif text-3xl font-light text-stone-950">
                  Choose your moment.
                </h3>
                <div className="mt-10">
                  <label className="block text-[10px] uppercase tracking-editorial text-stone-900/50">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => update("date", e.target.value)}
                    className="glass-input mt-3 w-full px-5 py-4 text-stone-950"
                  />
                </div>
                <div className="mt-8">
                  <p className="text-[10px] uppercase tracking-editorial text-stone-900/50">
                    Available Times
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => update("time", slot)}
                        className={`py-3 text-sm transition-all duration-500 ${
                          form.time === slot
                            ? "bg-stone-950 text-sand-50"
                            : "glass-input text-stone-900/70 hover:bg-white/70"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="details"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[10px] uppercase tracking-editorial text-stone-900/50">
                  Your Details
                </p>
                <h3 className="mt-4 font-serif text-3xl font-light text-stone-950">
                  A few quiet particulars.
                </h3>
                <div className="mt-10 space-y-6">
                  <div>
                    <label className="text-[10px] uppercase tracking-editorial text-stone-900/50">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      className="glass-input mt-2 w-full px-5 py-4"
                      placeholder="Sofia Lindberg"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-editorial text-stone-900/50">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className="glass-input mt-2 w-full px-5 py-4"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-editorial text-stone-900/50">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      className="glass-input mt-2 w-full px-5 py-4"
                      placeholder="+46 ..."
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-editorial text-stone-900/50">
                      Notes <span className="normal-case">(optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => update("notes", e.target.value)}
                      className="glass-input mt-2 w-full resize-none px-5 py-4"
                      placeholder="Anything we should know before your visit..."
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="confirm"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[10px] uppercase tracking-editorial text-stone-900/50">
                  Review
                </p>
                <h3 className="mt-4 font-serif text-3xl font-light text-stone-950">
                  Your reservation.
                </h3>
                <dl className="mt-10 space-y-6 border-t border-stone-900/10 pt-10">
                  {[
                    {
                      label: "Treatment",
                      value:
                        selectedService?.title ??
                        (form.service === "consultation"
                          ? "General Consultation"
                          : "—"),
                    },
                    { label: "Date", value: form.date || "—" },
                    { label: "Time", value: form.time || "—" },
                    { label: "Name", value: form.name || "—" },
                    { label: "Email", value: form.email || "—" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex justify-between gap-4 border-b border-stone-900/5 pb-4"
                    >
                      <dt className="text-[10px] uppercase tracking-editorial text-stone-900/45">
                        {row.label}
                      </dt>
                      <dd className="text-right font-light text-stone-950">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-12 flex items-center justify-between gap-4">
            {step > 0 ? (
              <button
                type="button"
                onClick={goPrev}
                className="text-[11px] uppercase tracking-editorial text-stone-900/50 transition-colors hover:text-stone-950"
              >
                ← Back
              </button>
            ) : (
              <span />
            )}

            {step < steps.length - 1 ? (
              <Button
                type="button"
                onClick={goNext}
                className={!form.service && step === 0 ? "opacity-40 pointer-events-none" : ""}
              >
                Continue
              </Button>
            ) : (
              <Button type="submit">Confirm Reservation</Button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
