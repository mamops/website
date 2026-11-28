"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MamopsMark } from "@/components/brand/MamopsMark";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { fadeUp } from "@/lib/motion";

const shortcuts = [
  { href: "/about/", label: "About" },
  { href: "/work/", label: "Work" },
  { href: "/contact/", label: "Contact" },
] as const;

export function NotFoundContent() {
  const [requested, setRequested] = useState<string | null>(null);

  useEffect(() => {
    const full =
      window.location.pathname +
      window.location.search +
      window.location.hash;
    if (full && full !== "/") {
      setRequested(full);
    }
  }, []);

  return (
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -right-32 top-24 h-72 w-72 rounded-full bg-sky/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-orange/20 blur-3xl"
        aria-hidden
      />

      <section className="relative px-6 pt-36 pb-24 lg:px-10 lg:pt-44 lg:pb-32">
        <div className="mx-auto max-w-[90rem]">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <motion.p
                custom={0}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="text-sm font-semibold uppercase tracking-[0.2em] text-navy"
              >
                404 · Page not found
              </motion.p>

              <motion.h1
                custom={1}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="editorial-display mt-5 text-balance text-ink"
              >
                This URL took a{" "}
                <span className="italic font-medium text-sky">wrong turn</span>.
              </motion.h1>

              <motion.p
                custom={2}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
              >
                We couldn&apos;t find what you asked for. It may have moved, or
                the link might be out of date — same as a product code that
                never made it into the catalog.
              </motion.p>

              {requested ? (
                <motion.div
                  custom={3}
                  initial="hidden"
                  animate="visible"
                  variants={fadeUp}
                  className="mt-8 max-w-full"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    You requested
                  </p>
                  <p className="mt-2 break-all rounded-2xl border border-ink/10 bg-cream-deep/50 px-4 py-3 text-sm text-ink">
                    {requested}
                  </p>
                </motion.div>
              ) : null}

              <motion.div
                custom={4}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <ButtonLink href="/">Back to home</ButtonLink>
                <ButtonLink href="/contact/" variant="ghost">
                  Get in touch
                </ButtonLink>
              </motion.div>

              <motion.nav
                custom={5}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                aria-label="Popular pages"
                className="mt-12 border-t border-ink/10 pt-8"
              >
                <p className="text-sm font-medium text-muted">
                  Or try one of these:
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {shortcuts.map(({ href, label }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="text-sm font-semibold text-navy underline decoration-navy/30 underline-offset-4 transition-colors hover:text-orange hover:decoration-orange/50"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.nav>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
              className="relative flex justify-center lg:col-span-5 lg:justify-end"
            >
              <div className="relative">
                <span
                  className="absolute -inset-8 -z-10 rounded-[3rem] bg-navy/8"
                  aria-hidden
                />
                <MamopsMark
                  className="h-44 w-auto lg:h-56"
                  variant="duo"
                  animated
                  centerOnMobile
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}