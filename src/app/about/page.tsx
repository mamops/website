"use client";

import { motion } from "framer-motion";
import { MamopsMark } from "@/components/brand/MamopsMark";
import { TeamBlob } from "@/components/team/TeamBlob";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { fadeUp } from "@/lib/motion";

const principles = [
  {
    title: "Start in the operation",
    body: "We follow a real order and SKU path first — inboxes, spreadsheets, ERP, exceptions — before we scope software.",
  },
  {
    title: "Small team, no relay",
    body: "Engineering, QA, and design in one loop. You talk to the people who build and maintain it.",
  },
  {
    title: "Fit what you run today",
    body: "Integrate and improve; no rip-and-replace theater unless the business truly needs it.",
  },
  {
    title: "Ship and stay",
    body: "We deploy, measure, and keep improving — client systems and our own products at the same standard.",
  },
];

const team = [
  {
    name: "Mario",
    role: "Senior Software Engineer · Azure",
    bio: "Turns messy business logic into systems that deploy cleanly — architecture, backend, and the integrations everyone else avoids.",
  },
  {
    name: "Ana",
    role: "UI/UX · 3D & Motion",
    bio: "Makes complex software feel approachable — research-led interface design, 3D, and motion when the product needs more than flat screens.",
  },
  {
    name: "Filip",
    role: "Senior Software Engineer · AWS",
    bio: "Same senior engineering bar as the rest of the team — cloud-native on AWS, reliable deployments, and backends built to stay operable.",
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
            <h1 className="editorial-display text-balance">
              Your core team.
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-muted md:text-xl">
            Mamops is a small team of curious thinkers obsessed with solving complex challenges.
            We build intuitive, reliable, and scalable digital products from the ground up.
            Handling everything from initial ideation and UX design to full-stack engineering,
            we create tools that simplify daily tasks and drive business growth.
            </p>
            <p className="mt-8 text-lg leading-relaxed text-muted md:text-xl">
              We specialize in understanding how orders, product data, and ERPs actually behave in
              distribution and manufacturing — the inboxes, spreadsheets, and
              exceptions that never make it into the demo.
            </p>
            <motion.div custom={2} initial="hidden" animate="visible" variants={fadeUp} className="mt-10">
              <ButtonLink href="/contact/">Work with us</ButtonLink>
            </motion.div>
          </motion.div>
          <CoreMark />
        </div>
      </section>

      <section className="mt-28 border-y border-ink/10 bg-navy py-20 text-cream lg:py-28">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-yellow">
            How we work
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight md:text-4xl text-balance">
            Operations first. Software that survives contact with reality.
          </h2>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {principles.map((item, i) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="border-l-2 border-yellow/80 pl-5"
              >
                <h3 className="text-lg font-semibold text-cream">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/80 md:text-base">
                  {item.body}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[90rem] px-6 lg:px-10 py-24 lg:py-32">
        <h2 className="text-3xl font-semibold md:text-4xl">In the room with you.</h2>
        <p className="mt-4 max-w-2xl text-muted">
          Every engagement gets engineering, quality, and design thinking.
        </p>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((person, i) => (
            <motion.article
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card-lift rounded-[2rem] border border-ink/10 bg-cream-deep/35 p-8"
            >
              <TeamBlob name={person.name} />
              <h3 className="text-xl font-semibold">{person.name}</h3>
              <p className="mt-1 text-sm font-medium text-orange">{person.role}</p>
              <p className="mt-4 text-muted leading-relaxed">{person.bio}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-cream-deep/60 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <i className="text-2xl font-medium leading-snug md:text-3xl">
            &ldquo;They transformed a complex, manual workflow into a reliable solution and continue to manage its 
            ongoing operations, giving us complete peace of mind&rdquo;
          </i>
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