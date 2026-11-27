"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MamopsMark } from "@/components/MamopsMark";
import { OrganicSystem } from "@/components/OrganicSystem";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { fadeUp } from "@/lib/motion";
import { CONTACT_EMAIL } from "@/lib/contact";

const approach = [
  {
    title: "Understand the problem",
    body: "We start with how your business actually runs — workshops, honest scope, no feature laundry list.",
  },
  {
    title: "Design and build as one team",
    body: "Engineering, QA, and design in the same loop. Fewer handoffs, faster learning, sharper product.",
  },
  {
    title: "Ship it and own it",
    body: "We deploy what we build and keep improving it — client work and our own products at the same standard.",
  },
];

const pillars = [
  {
    headline: "Small by design",
    text: "We aim to stay 10–15 exceptional people. Depth beats headcount.",
  },
  {
    headline: "AI-assisted, quality-first",
    text: "Modern tools help us move faster — never an excuse to ship sloppy work.",
  },
  {
    headline: "Products and partnerships",
    text: "Client software and internal products that keep our craft sharp.",
  },
];

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-32">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <SectionLabel className="mb-6 text-navy">
                  We make custom software
                </SectionLabel>
              </motion.div>

              <motion.h1
                custom={0}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="editorial-display text-balance text-ink"
              >
                Difficult problems deserve a team that&apos;s{" "}
                <span className="text-navy">small</span>,{" "}
                <span className="text-orange">capable</span>, and a little{" "}
                <span className="italic font-medium text-sky">weird</span>.
              </motion.h1>

              <motion.p
                custom={1}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
              >
                Mamops works with established businesses to modernize operations,
                improve processes, and build software that lasts. Not agency
                theatre — a calm, senior team you&apos;ll want in the room.
              </motion.p>

              <motion.div
                custom={2}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="mt-10 flex flex-wrap gap-4"
              >
                <ButtonLink href="/contact/">Talk to us</ButtonLink>
                <ButtonLink href="/about/" variant="ghost">
                  How we work
                </ButtonLink>
              </motion.div>
            </div>

            <div className="relative lg:col-span-5 lg:mb-20 xl:mb-28">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative flex justify-center lg:justify-end"
              >
                <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-yellow/40 blur-3xl" />
                <div className="absolute -right-4 bottom-0 h-40 w-40 rounded-full bg-sky/30 blur-3xl" />
                <MamopsMark
                  className="relative z-10 h-56 w-auto sm:h-64 md:h-80 lg:h-[min(42vh,22rem)] xl:h-[min(46vh,26rem)]"
                  animated
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/15 py-20 lg:py-28">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
          <div className="max-w-3xl">
            <SectionLabel>How we partner</SectionLabel>
            <p className="mt-4 text-2xl font-medium leading-snug text-ink md:text-3xl">
              You should leave conversations feeling clearer — not sold to.
            </p>
          </div>

          <ul className="mt-14 divide-y divide-ink/15">
            {approach.map((item, i) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.05 }}
                className="grid gap-4 py-10 md:grid-cols-12 md:gap-8 md:py-12"
              >
                <span className="text-sm font-semibold text-orange md:col-span-2 md:pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-semibold md:col-span-4 md:text-2xl">
                  {item.title}
                </h3>
                <p className="text-muted leading-relaxed md:col-span-6 md:text-lg">
                  {item.body}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy py-24 text-cream lg:py-32">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <SectionLabel className="!text-yellow">Our vision</SectionLabel>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl lg:text-[2.75rem]">
                Custom software built to last — never a factory.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-cream/85">
                A handful of strong clients. Meaningful internal products. A
                reputation for solving problems others avoid.
              </p>
              <div className="mt-10">
                <ButtonLink href="/about/" variant="cream">
                  Meet the team
                </ButtonLink>
              </div>
            </div>
            <OrganicSystem className="max-w-[14rem] md:max-w-xs lg:ml-auto" />
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid gap-12 lg:grid-cols-12 lg:gap-16"
          >
            <div className="lg:col-span-5">
              <SectionLabel>How we show up</SectionLabel>
              <p className="mt-6 text-2xl font-medium leading-snug md:text-3xl">
                Intelligent, never pretentious. Playful, slightly rebellious.
              </p>
            </div>
            <ul className="space-y-8 lg:col-span-7">
              {pillars.map((p) => (
                <li key={p.headline} className="border-l-4 border-orange pl-6">
                  <h3 className="text-lg font-semibold">{p.headline}</h3>
                  <p className="mt-2 text-muted leading-relaxed">{p.text}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-sky/15 py-24 lg:py-32">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
          <SectionLabel>Proof in production</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold md:text-4xl">
            Tablabaki, Rendalone, Mebelmaster — live, maintained, still ours.
          </h2>
          <p className="mt-4 max-w-xl text-muted leading-relaxed">
            The same end-to-end discipline we bring to client roadmaps.
          </p>
          <Link
            href="/work/"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-navy hover:text-orange transition-colors"
          >
            See the work
            <span aria-hidden>→</span>
          </Link>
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
            <MamopsMark
              className="absolute -right-8 -top-8 h-40 opacity-20 md:h-56"
              variant="cream"
            />
            <h2 className="relative max-w-2xl text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">
              Ready to modernize something that actually matters?
            </h2>
            <p className="relative mt-4 max-w-lg text-lg text-ink/80">
              Tell us what&apos;s stuck. We&apos;ll reply like humans, not a ticket queue.
            </p>
            <div className="relative mt-10">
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