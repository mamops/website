"use client";

import { motion } from "framer-motion";
import { MamopsMark } from "@/components/brand/MamopsMark";
import { ApproachBlobs } from "@/components/ApproachBlobs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { fadeUp } from "@/lib/motion";
import { CONTACT_EMAIL } from "@/lib/contact";

const approach = [
  {
    title: "Map the handoffs",
    body: "We trace a real order and a product record end to end: inbox, spreadsheet, ERP, and out the door, with the people who do the work.",
  },
  {
    title: "Fix the data spine",
    body: "One model for products, pricing, and customers, wired into the systems you already run. No rip-and-replace, no big-bang migration.",
  },
  {
    title: "Automate the repetitive work",
    body: "Order intake, catalog updates, and status syncs run without re-keying. We ship, measure, and keep improving it.",
  },
];

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-32">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="w-full lg:col-span-7">
              <motion.h1
                custom={0}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="editorial-display text-balance text-ink"
              >
                Automation for {" "}
                <span className="text-orange">distributors</span> and{" "}
                <span className="italic font-medium text-sky">manufacturers</span>.
              </motion.h1>

              <motion.p
                custom={1}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
              >
                We build it, test it, and keep it running, and we also build
                custom software when the problem doesn&apos;t fit an off-the-shelf
                tool.
              </motion.p>

              <motion.div
                custom={2}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start"
              >
                <ButtonLink href="/contact/">Book a call</ButtonLink>
                <ButtonLink href="/about/" variant="ghost">
                  How we work
                </ButtonLink>
              </motion.div>
            </div>

            <div className="relative w-full max-lg:flex max-lg:justify-center lg:col-span-5 lg:mb-20 xl:mb-28">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative w-fit max-lg:mx-auto lg:ml-auto"
              >
                <div className="absolute left-1/2 top-0 h-32 w-32 -translate-x-1/2 rounded-full bg-yellow/40 blur-3xl lg:left-0 lg:translate-x-0 lg:-left-8 lg:-top-8" />
                <div className="absolute bottom-0 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-sky/30 blur-3xl lg:left-auto lg:translate-x-0 lg:-right-4" />
                <MamopsMark
                  className="relative z-10 h-56 w-auto sm:h-64 md:h-80 lg:h-[min(42vh,22rem)] xl:h-[min(46vh,26rem)]"
                  animated
                  centerOnMobile
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/15 py-20 lg:py-28">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-2xl font-medium leading-snug text-ink md:text-3xl">
              We start with the order that keeps going wrong, not a slide deck.
            </p>
          </div>

          <ApproachBlobs steps={approach} />
        </div>
      </section>

      <section className="bg-navy py-24 text-cream lg:py-32">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold leading-tight md:text-4xl lg:text-[2.75rem] text-balance">
              Two industries in.{" "}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/85">
              We&apos;ve built ecommerce and operations software in two
              industries so far, live and maintained. Yours could be next.
            </p>
            <div className="mt-10">
              <ButtonLink href="/about/" variant="cream">
                How we work
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2.5rem] bg-orange px-8 py-16 md:px-16 md:py-20"
          >
            <div
              className="pointer-events-none absolute bottom-0 right-0 translate-x-[20%] translate-y-[22%] sm:translate-x-[22%] sm:translate-y-[24%] md:bottom-auto md:right-auto md:translate-x-0 md:translate-y-0 md:-bottom-[28%] md:-right-[14%] lg:-bottom-[26%] lg:-right-[12%]"
              aria-hidden
            >
              <MamopsMark
                className="h-[clamp(9.5rem,38vw,13.5rem)] w-auto max-w-none opacity-[0.24] sm:h-[clamp(11rem,40vw,16rem)] sm:opacity-[0.22] md:h-[clamp(14rem,42vw,32rem)] md:translate-x-[8%] lg:h-[clamp(18rem,38vw,36rem)]"
                variant="cream"
              />
            </div>
            <h2 className="relative z-10 max-w-2xl max-sm:max-w-[calc(100%-4.5rem)] text-3xl font-semibold leading-tight md:max-w-2xl md:text-4xl lg:text-5xl">
              Ready to stop re-keying orders?
            </h2>
            <p className="relative z-10 mt-4 max-w-lg max-sm:max-w-[calc(100%-4.5rem)] text-lg text-ink/80 md:max-w-lg">
              Tell us where orders and product data break. We&apos;ll reply like
              humans, not a ticket queue.
            </p>
            <div className="relative z-10 mt-10">
              <ButtonLink href="/contact/" variant="primary" className="!bg-ink !text-cream">
                {CONTACT_EMAIL}
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}