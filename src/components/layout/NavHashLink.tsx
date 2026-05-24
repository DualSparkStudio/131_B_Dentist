import { Link, useLocation, useNavigate } from "react-router-dom";

type NavHashLinkProps = {
  to: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

/** Handles same-page hash scroll and cross-page /#section navigation. */
export default function NavHashLink({
  to,
  className,
  children,
  onClick,
}: NavHashLinkProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.();

    const hashIndex = to.indexOf("#");
    if (hashIndex === -1) return;

    e.preventDefault();
    const path = to.slice(0, hashIndex) || "/";
    const id = to.slice(hashIndex + 1);

    if (location.pathname === path && location.hash === `#${id}`) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (location.pathname === path) {
      navigate({ pathname: path, hash: id });
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 0);
      return;
    }

    navigate(`${path}#${id}`);
  };

  return (
    <Link to={to} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
