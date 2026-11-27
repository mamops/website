"use client";

import { motion } from "framer-motion";
import { MamopsMark } from "@/components/MamopsMark";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { fadeUp } from "@/lib/motion";

const traits = [
  "Intelligent, never pretentious",
  "Playful, slightly weird",
  "Exacting and precise",
  "Calm and reliable",
  "Bold and confident",
  "Minimal and sophisticated",
  "Experimental and creative",
  "Friendly and human",
  "A little rebellious",
  "Pragmatic and grounded",
];

const team = [
  {
    name: "Mario",
    role: "Senior Software Engineer",
    bio: "Turns messy business logic into systems that deploy cleanly — architecture, backend, and the integrations everyone else avoids.",
  },
  {
    name: "Ana",
    role: "UI/UX · 3D & Motion",
    bio: "Makes complex software feel approachable — research-led interface design, 3D, and motion when the product needs more than flat screens.",
  },
  {
    name: "Mihail",
    role: "Senior QA Engineer",
    bio: "Stress-tests what we ship before your users do. Process discipline that protects quality without slowing momentum.",
  },
];

export default function About() {
  return (
    <div className="pt-32 pb-24 lg:pt-40">
      <section className="mx-auto max-w-[90rem] px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <SectionLabel>We make custom software</SectionLabel>
            <h1 className="mt-4 editorial-display text-balance">
              Not an agency. Not an incubator. A team that ships.
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-muted md:text-xl">
              We understand real business problems — improving processes,
              modernizing operations, and shipping software that holds up. We
              embrace AI-assisted building without trading away craftsmanship.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              For clients, that means direct access to the people doing the work.
              For us, it means staying intentionally small: 10–15 exceptional
              people, a few deep partnerships, and products we&apos;re proud to
              own.
            </p>
            <motion.div custom={2} initial="hidden" animate="visible" variants={fadeUp} className="mt-10">
              <ButtonLink href="/contact/">Work with us</ButtonLink>
            </motion.div>
          </motion.div>
          <CoreMark />
        </div>
      </section>

      <section className="mt-28 border-y border-ink/10 bg-navy py-20 text-cream">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
          <SectionLabel className="!text-yellow">Personality</SectionLabel>
          <div className="mt-8 flex flex-wrap gap-3">
            {traits.map((t) => (
              <span
                key={t}
                className="rounded-full border border-cream/25 bg-cream/5 px-4 py-2 text-sm font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[90rem] px-6 lg:px-10 py-24 lg:py-32">
        <SectionLabel>The humans</SectionLabel>
        <h2 className="mt-4 text-3xl font-semibold md:text-4xl">In the room with you.</h2>
        <p className="mt-4 max-w-2xl text-muted">
          Every engagement gets engineering, quality, and design thinking — not a
          sales layer in between.
        </p>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {team.map((person, i) => (
            <motion.article
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card-lift rounded-[2rem] border border-ink/10 bg-cream-deep/35 p-8"
            >
              <div className="mb-6 h-12 w-12 rounded-2xl bg-sky/30 flex items-center justify-center text-lg font-bold text-navy">
                {person.name[0]}
              </div>
              <h3 className="text-xl font-semibold">{person.name}</h3>
              <p className="mt-1 text-sm font-medium text-orange">{person.role}</p>
              <p className="mt-4 text-muted leading-relaxed">{person.bio}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-cream-deep/60 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <p className="text-2xl font-medium leading-snug md:text-3xl">
            &ldquo;Futuristic, raw, and warm — sophisticated without going
            corporate.&rdquo;
          </p>
          <p className="mt-6 text-muted">That&apos;s the bar we hold ourselves to.</p>
        </div>
      </section>
    </div>
  );
}

function CoreMark() {
  return (
    <motion.div
      className="flex items-center justify-center lg:col-span-5"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.15 }}
    >
      <MamopsMark className="h-64 md:h-80" animated />
    </motion.div>
  );
}