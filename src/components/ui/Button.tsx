import { Link } from "react-router-dom";
import { motion } from "framer-motion";

type ButtonProps = {
  to?: string;
  href?: string;
  variant?: "primary" | "ghost" | "outline";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

const variants = {
  primary:
    "bg-stone-950 text-sand-50 px-10 py-4 text-xs tracking-editorial uppercase hover:bg-stone-850",
  ghost:
    "text-stone-900 px-0 py-2 text-xs tracking-editorial uppercase border-b border-stone-900/30 hover:border-stone-900",
  outline:
    "border border-stone-900/20 text-stone-900 px-10 py-4 text-xs tracking-editorial uppercase hover:bg-stone-950 hover:text-sand-50 hover:border-stone-950",
};

export default function Button({
  to,
  href,
  variant = "primary",
  children,
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center font-sans font-medium transition-all duration-700 ease-luxury ${variants[variant]} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
