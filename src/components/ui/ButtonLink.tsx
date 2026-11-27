import Link from "next/link";

const variants = {
  primary:
    "bg-navy text-cream hover:bg-ink shadow-[0_8px_24px_rgba(0,85,125,0.25)]",
  secondary:
    "bg-orange text-ink hover:bg-yellow border border-transparent",
  ghost:
    "bg-transparent text-ink border border-ink/20 hover:border-navy hover:text-navy",
  cream: "bg-cream text-navy border border-navy/15 hover:bg-yellow/40",
};

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors duration-300 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}