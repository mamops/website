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

/** Shared organic silhouette: smooth cubic curves, no notches. */
const BLOB_PATH =
  "M 150 48 C 214 40 258 76 262 124 C 266 168 222 204 150 200 C 78 196 36 156 38 104 C 40 64 86 56 150 48 Z";

const DESKTOP_CENTERS = [150, 480, 810] as const;

function MobileBlob({ index }: { index: number }) {
  const meta = blobMeta[index] ?? blobMeta[0];
  const strokeProps =
    "stroke" in meta
      ? {
          stroke: meta.stroke,
          strokeWidth: 3,
          strokeMiterlimit: 10,
          strokeLinejoin: "round" as const,
        }
      : {};
  const numFill = index === 0 ? "#FFCB5F" : index === 1 ? "#F59024" : "#FFCB5F";

  return (
    <svg
      viewBox="0 0 300 220"
      className="h-[5.25rem] w-full"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(0, 10)">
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
          {String(index + 1).padStart(2, "0")}
        </text>
      </g>
    </svg>
  );
}

/**
 * Horizontal triad: three organic blobs (ink / stroked cream / navy)
 * with long flowing links between them, same language as the M mark.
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

          {DESKTOP_CENTERS.map((cx, i) => {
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

      <ol className="grid grid-cols-[4.75rem_1fr] items-start gap-x-5 gap-y-10 sm:grid-cols-[5rem_1fr] sm:gap-y-12 lg:hidden">
        {steps.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-24px" }}
            transition={{ delay: i * 0.06 }}
            className="contents"
          >
            <div className="w-full self-start" aria-hidden>
              <MobileBlob index={i} />
            </div>
            <article className="min-w-0 self-start">
              <span className={`text-sm font-semibold ${blobMeta[i].numClass}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted leading-relaxed">{step.body}</p>
            </article>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}