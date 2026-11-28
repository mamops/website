import Link from "next/link";
import { MamopsMark } from "@/components/brand/MamopsMark";

type BrandLogoProps = {
  variant: "light" | "dark";
  size?: "nav" | "footer";
  linkToHome?: boolean;
};

export function BrandLogo({
  variant,
  size = "nav",
  linkToHome = false,
}: BrandLogoProps) {
  const markSize =
    size === "nav"
      ? "h-9 w-auto sm:h-10 md:h-11"
      : "h-11 w-auto sm:h-12 md:h-14";

  const wordmarkSize =
    size === "nav"
      ? "text-[1.65rem] sm:text-[1.85rem] md:text-[2rem]"
      : "text-[2rem] sm:text-[2.15rem] md:text-[2.35rem]";

  const textClass =
    variant === "light"
      ? "text-ink"
      : "text-cream";

  const markVariant = variant === "light" ? "duo" : "dark";

  const lockup = (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 py-0.5">
      <MamopsMark className={`${markSize} shrink-0`} variant={markVariant} />
      <span
        className={`${wordmarkSize} font-semibold leading-[1.12] tracking-tight ${textClass}`}
      >
        mamops<span className={variant === "light" ? "text-orange" : "text-yellow"}>.</span>
      </span>
    </span>
  );

  if (linkToHome) {
    return (
      <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Mamops home">
        {lockup}
      </Link>
    );
  }

  return lockup;
}