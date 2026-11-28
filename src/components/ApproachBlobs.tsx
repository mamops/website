"use client";

import { motion } from "framer-motion";

export type ApproachStep = {
  title: string;
  body: string;
};

const blobMeta = [
  { fill: "#282538", numClass: "text-yellow" },
  { fill: "#FFF1E1", stroke: "#F59024", numClass: "text-orange" },
  { fill: "#00557D", numClass: "text-yellow" },
] as const;

/** Shared organic silhouette — smooth cubic curves, no notches. */
const BLOB_PATH =
  "M 150 48 C 214 40 258 76 262 124 C 266 168 222 204 150 200 C 78 196 36 156 38 104 C 40 64 86 56 150 48 Z";

const CENTERS = [150, 480, 810] as const;

/**
 * Horizontal triad: three organic blobs (ink / stroked cream / navy)
 * with long flowing links between them — same language as the M mark.
 */
export function ApproachBlobs({ steps }: { steps: ApproachStep[] }) {
  return (
    <div className="mt-14">
      <div className="hidden lg:block">
        <svg
          viewBox="0 0 960 228"
          className="mx-auto h-auto w-full max-w-5xl"
          aria-hidden
          xmlns="http://www.w3.org/2000/svg"
        >
          <g
            fill="none"
            stroke="#F59024"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
          >
            <path d="M 258 118 C 298 118 318 90 348 118 C 378 146 398 118 438 118" />
            <path d="M 588 118 C 628 118 648 146 678 118 C 708 90 728 118 768 118" />
          </g>

          {CENTERS.map((cx, i) => {
            const meta = blobMeta[i];
            const strokeProps =
              "stroke" in meta
                ? {
                    stroke: meta.stroke,
                    strokeWidth: 3,
                    strokeMiterlimit: 10,
                    strokeLinejoin: "round" as const,
                  }
                : {};
            const numFill =
              i === 0 ? "#FFCB5F" : i === 1 ? "#F59024" : "#FFCB5F";

            return (
              <g key={i} transform={`translate(${cx - 150}, 12)`}>
                <path d={BLOB_PATH} fill={meta.fill} {...strokeProps} />
                <text
                  x="150"
                  y="128"
                  textAnchor="middle"
                  fill={numFill}
                  fontSize="40"
                  fontWeight="600"
                  fontFamily="var(--font-poppins), system-ui, sans-serif"
                >
                  {String(i + 1).padStart(2, "0")}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-3 gap-10 xl:gap-14">
          {steps.map((step, i) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="px-2 xl:px-4"
            >
              <h3 className="text-xl font-semibold text-ink xl:text-2xl">
                {step.title}
              </h3>
              <p className="mt-3 text-left text-muted leading-relaxed md:text-lg">
                {step.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>

      <ol className="flex flex-col gap-12 lg:hidden">
        {steps.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-24px" }}
            transition={{ delay: i * 0.06 }}
            className="relative flex gap-5"
          >
            <BlobBadge index={i} />
            <div className="min-w-0 flex-1 pt-1">
              <span className={`text-sm font-semibold ${blobMeta[i].numClass}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted leading-relaxed">{step.body}</p>
            </div>
            {i < steps.length - 1 && (
              <svg
                className="absolute -bottom-8 left-6 h-8 w-8 text-orange/70"
                viewBox="0 0 32 48"
                aria-hidden
              >
                <path
                  d="M16 4 C16 16 16 24 16 36"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function BlobBadge({ index }: { index: number }) {
  const meta = blobMeta[index] ?? blobMeta[0];
  const stroke = "stroke" in meta ? meta.stroke : undefined;

  return (
    <svg
      viewBox="0 0 72 88"
      className="h-[4.25rem] w-12 shrink-0"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M36 10 C58 14 68 42 62 68 C56 82 42 86 28 82 C14 78 4 58 6 36 C8 18 20 8 36 10 Z"
        fill={meta.fill}
        stroke={stroke}
        strokeWidth={stroke ? 2.5 : 0}
        strokeLinejoin="round"
      />
    </svg>
  );
}