import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-stone-900/10 bg-sand-100">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-16 md:grid-cols-12 md:px-12 lg:px-20 lg:py-20">
        <div className="md:col-span-5">
          <p className="font-serif text-4xl font-light leading-tight text-stone-950 md:text-5xl">
            Calm precision.
            <br />
            <span className="italic text-stone-900/60">Lasting radiance.</span>
          </p>
        </div>

        <div className="flex flex-col gap-6 md:col-span-3 md:col-start-7">
          <p className="text-[10px] uppercase tracking-editorial text-stone-900/50">
            Visit
          </p>
          <address className="not-italic text-sm leading-relaxed text-stone-900/70">
            Strandvägen 12
            <br />
            114 56 Stockholm
            <br />
            +46 8 123 45 67
          </address>
        </div>

        <div className="flex flex-col gap-6 md:col-span-2">
          <p className="text-[10px] uppercase tracking-editorial text-stone-900/50">
            Hours
          </p>
          <p className="text-sm leading-relaxed text-stone-900/70">
            Mon – Fri · 8 – 19
            <br />
            Sat · 9 – 14
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 border-t border-stone-900/10 px-6 py-8 text-[11px] text-stone-900/40 md:flex-row md:items-center md:px-12 lg:px-20">
        <p>© {new Date().getFullYear()} Nordic Smile Dental Clinic</p>
        <div className="flex gap-10">
          <Link to="/services" className="hover:text-stone-900">
            Treatments
          </Link>
          <Link to="/booking" className="hover:text-stone-900">
            Book Appointment
          </Link>
        </div>
      </div>
    </footer>
  );
}
