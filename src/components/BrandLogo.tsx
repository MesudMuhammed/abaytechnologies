import { Link } from "react-router-dom";

type Props = { onClick?: () => void; className?: string };

const BrandLogo = ({ onClick, className = "" }: Props) => (
  <Link
    to="/"
    onClick={onClick}
    aria-label="Abay Technologies home"
    className={`group inline-flex shrink-0 items-center gap-2 leading-none whitespace-nowrap ${className}`}
  >
    <span className="font-heading text-[1.25rem] sm:text-[1.4rem] font-black uppercase tracking-[-0.03em] text-foreground transition-colors group-hover:text-primary">
      Abay
      <span aria-hidden="true" className="block h-[2.5px] w-full rounded-full bg-primary mt-0.5" />
    </span>
    <span className="flex items-baseline font-heading text-[0.65rem] sm:text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-foreground/85 transition-colors group-hover:text-foreground">
      Technologies
      <span className="text-primary text-sm leading-none tracking-normal">.</span>
    </span>
  </Link>
);

export default BrandLogo;
