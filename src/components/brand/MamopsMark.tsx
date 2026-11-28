"use client";

import { motion } from "framer-motion";

type MamopsMarkProps = {
  className?: string;
  variant?: "navy" | "cream" | "duo" | "dark";
  animated?: boolean;
  /** When animated, center the floating wrapper on small screens. */
  centerOnMobile?: boolean;
};

/** Organic M mark extracted from brand SVGs */
export function MamopsMark({
  className = "h-24 w-auto",
  variant = "duo",
  animated = false,
  centerOnMobile = false,
}: MamopsMarkProps) {
  const fillSolid =
    variant === "cream" || variant === "dark" ? "#FFF1E1" : "#282538";
  const strokeAccent =
    variant === "navy"
      ? "#00557D"
      : variant === "dark"
        ? "#F59024"
        : "#F59024";
  const fillInner =
    variant === "cream" || variant === "dark"
      ? "#FFF1E1"
      : variant === "navy"
        ? "#00557D"
        : "#282538";

  const svg = (
    <svg
      viewBox="55 92 195 198"
      className={`overflow-visible ${className}`}
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M157.354 133.197 C161.19 133.822 165.363 135.852 168.624 138.252 C177.146 144.524 179.492 153.518 188.559 174.699 C194.855 189.408 187.982 172.905 207.507 218.801 C222.266 253.495 203.502 266.032 193.611 268.439 C171.548 273.81 165.337 257.876 162.429 250.223 C158.642 240.257 158.95 225.017 155.247 215.534 C152.52 208.554 142.811 206.714 138.399 211.934 C133.581 217.635 130.866 230.025 126.016 235.767 C112.803 251.41 90.846 228.736 93.04 217.262 C94.791 208.109 101.039 204.083 110.362 200.458 C125.287 194.655 134.274 189.279 131.957 174.737 C130.311 164.406 126.913 152.126 133.228 143.433 C139.461 134.853 151.285 132.208 157.354 133.197 Z"
        fill={variant === "duo" || variant === "dark" ? fillSolid : fillInner}
      />
      <path
        d="M120.189 186.276 C118.64 187.928 117.537 189.826 103.899 194.978 C98.699 196.942 95.211 199.389 91.085 203.25 C80.827 212.85 80.181 231.225 78.471 245.015 C74.015 280.96 20.308 275.33 26.52 243.851 C26.553 243.683 36.432 207.263 36.473 207.097 C39.777 193.731 43.96 180.932 48.521 168.121 C51.136 160.775 53.552 152.924 57.969 146.722 C85.482 108.102 142.178 162.849 120.189 186.276 Z"
        fill="none"
        stroke={variant === "duo" ? strokeAccent : fillSolid}
        strokeWidth={3}
        strokeMiterlimit={10}
      />
    </svg>
  );

  if (!animated) return svg;

  return (
    <motion.div
      className={
        centerOnMobile
          ? "mx-auto block w-fit max-lg:translate-x-7"
          : "inline-block"
      }
      animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    >
      {svg}
    </motion.div>
  );
}