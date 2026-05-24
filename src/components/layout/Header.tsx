import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import NavHashLink from "./NavHashLink";

const navLinks = [
  { label: "About Us", href: "/#about" },
  { label: "Treatments", href: "/services" },
  { label: "Our Dentist", href: "/#dentist" },
  { label: "Book Appointment", href: "/booking" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-luxury ${
        scrolled || location.pathname !== "/"
          ? "glass-panel py-4"
          : "bg-transparent py-8"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-12 lg:px-20">
        <Link
          to="/"
          className="font-serif text-2xl font-light tracking-wide text-stone-950 md:text-3xl"
        >
          Nordic Smile
        </Link>

        <nav className="hidden items-center gap-12 lg:flex">
          {navLinks.map((link) =>
            link.href.includes("#") ? (
              <NavHashLink
                key={link.href}
                to={link.href}
                className="text-[11px] font-medium uppercase tracking-editorial text-stone-900/70 transition-colors duration-500 hover:text-stone-950"
              >
                {link.label}
              </NavHashLink>
            ) : (
              <Link
                key={link.href}
                to={link.href}
                className="text-[11px] font-medium uppercase tracking-editorial text-stone-900/70 transition-colors duration-500 hover:text-stone-950"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          className="flex flex-col gap-1.5 lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block h-px w-6 bg-stone-950 transition-all duration-500 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-stone-950 transition-all duration-500 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-stone-950 transition-all duration-500 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-panel mt-4 overflow-hidden lg:hidden"
          >
            <nav className="flex flex-col gap-8 px-8 py-12">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  {link.href.includes("#") ? (
                    <NavHashLink
                      to={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="font-serif text-3xl font-light text-stone-950"
                    >
                      {link.label}
                    </NavHashLink>
                  ) : (
                    <Link
                      to={link.href}
                      className="font-serif text-3xl font-light text-stone-950"
                    >
                      {link.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
