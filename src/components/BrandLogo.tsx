import { Link } from "react-router-dom";

type Props = { onClick?: () => void; className?: string };

const BrandLogo = ({ onClick, className = "" }: Props) => (
  <Link
    to="/"
    onClick={onClick}
    aria-label="Abay Technologies home"
    className={`group inline-flex items-center gap-2 leading-none whitespace-nowrap ${className}`}
  >
    <span
      className="text-[2rem] sm:text-[2.2rem] pr-1 bg-gradient-to-r from-primary via-orange-300 to-primary bg-clip-text text-transparent drop-shadow-[0_2px_10px_hsl(var(--primary)/0.45)]"
      style={{ fontFamily: "'Great Vibes', 'Pinyon Script', 'Dancing Script', cursive" }}
    >
      Abay
    </span>
    <span className="flex items-baseline font-heading text-[0.7rem] sm:text-xs font-semibold uppercase tracking-[0.22em] text-foreground/85 transition-colors group-hover:text-foreground">
      Technologies
      <span className="text-primary text-base ml-0.5 tracking-normal">.</span>
    </span>
  </Link>
);

export default BrandLogo;
