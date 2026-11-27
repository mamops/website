"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { fadeUp } from "@/lib/motion";

const services = [
  {
    id: "product-software",
    title: "Product & platform development",
    subtitle: "Modern software that fits how you work.",
    desc: "Web apps, internal tools, and customer-facing products — shaped around your operations, not a template.",
    features: [
      "Greenfield products and legacy modernization",
      "Integrations with the tools you already use",
      "Architecture that can evolve without a rewrite every year",
      "Delivery with clear milestones and demos",
    ],
    tone: "bg-sky",
  },
  {
    id: "ai-integration",
    title: "Thoughtful AI integration",
    subtitle: "Useful intelligence, not demo glitter.",
    desc: "We embed models and agents where they remove real friction — with safety, evaluation, and cost designed in from day one.",
    features: [
      "Features tied to outcomes your users care about",
      "Search, knowledge, and workflow assistance",
      "Human oversight where decisions matter",
      "Spend and risk kept visible",
    ],
    tone: "bg-orange",
  },
  {
    id: "experience-design",
    title: "Experience & visual systems",
    subtitle: "Design that ships, not slides that stall.",
    desc: "Research-informed UX and visual systems — including motion and 3D when the product needs more dimension.",
    features: [
      "Journey mapping and prototyping",
      "Accessible interfaces and design systems",
      "Design and build in one team",
      "Brand-consistent product surfaces",
    ],
    tone: "bg-yellow",
  },
  {
    id: "cloud-infrastructure",
    title: "Cloud & reliability",
    subtitle: "Infrastructure you can sleep through.",
    desc: "Hosting, deployments, and operations chosen for your product — monitoring, backups, and sensible scaling.",
    features: [
      "Architecture and cost governance",
      "Automated delivery and rollback paths",
      "Security hardening",
      "Observability when something goes wrong",
    ],
    tone: "bg-navy text-cream",
  },
  {
    id: "consulting",
    title: "Advisory & discovery",
    subtitle: "Clarity before commitment.",
    desc: "Workshops, audits, and roadmaps from people who still ship. For modernization, vendor choices, or teams that feel stuck.",
    features: [
      "Process and systems discovery",
      "Due diligence on software and vendors",
      "Roadmapping and prioritization",
      "Build vs. buy guidance",
    ],
    tone: "bg-cream-deep",
  },
];

const process = [
  { step: "01", title: "Listen", desc: "Workshops and honest discovery — your operations, not our template." },
  { step: "02", title: "Shape", desc: "Clear scope, milestones, and trade-offs you can defend internally." },
  { step: "03", title: "Build", desc: "Weekly momentum, demos, and direct access to the people doing the work." },
  { step: "04", title: "Evolve", desc: "Launch, measure, improve. We stay accountable after go-live." },
];

export default function Services() {
  return (
    <div className="pt-32 pb-24 lg:pt-40">
      <section className="mx-auto max-w-[90rem] px-6 lg:px-10 mb-20">
        <SectionLabel>What we do</SectionLabel>
        <h1 className="mt-4 editorial-display text-balance max-w-4xl">
          One accountable team from problem to production.
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-muted leading-relaxed">
          We help established businesses improve processes, launch products, and
          adopt what&apos;s new — without agency theatre or generic playbooks.
        </p>
      </section>

      <section className="mx-auto max-w-[90rem] px-6 lg:px-10 space-y-20">
        {services.map((service) => (
          <motion.article
            key={service.id}
            id={service.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="scroll-mt-32 grid gap-10 rounded-[2.5rem] border border-ink/10 bg-cream-deep/35 p-8 md:p-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <div className={`mb-6 h-2 w-20 rounded-full ${service.tone}`} />
              <h2 className="text-2xl font-semibold md:text-3xl">{service.title}</h2>
              <p className="mt-2 font-medium text-navy">{service.subtitle}</p>
              <p className="mt-4 text-muted leading-relaxed">{service.desc}</p>
            </div>
            <ul className="space-y-3 lg:col-span-7">
              {service.features.map((f, j) => (
                <motion.li
                  key={f}
                  custom={j}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="flex gap-3 border-b border-ink/10 py-4 text-sm md:text-base last:border-0"
                >
                  <span className="font-bold text-orange">·</span>
                  {f}
                </motion.li>
              ))}
            </ul>
          </motion.article>
        ))}
      </section>

      <section className="mt-28 border-y border-ink/10 bg-navy py-24 text-cream">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
          <SectionLabel className="!text-yellow">How we partner</SectionLabel>
          <div className="mt-12 grid gap-10 md:grid-cols-4">
            {process.map((item, i) => (
              <motion.div
                key={item.step}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <p className="text-4xl font-semibold text-yellow/50">{item.step}</p>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/80">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[90rem] px-6 lg:px-10 py-24 text-center">
        <h2 className="text-3xl font-semibold">Not sure where to start?</h2>
        <p className="mx-auto mt-4 max-w-lg text-muted">
          Describe the problem. We&apos;ll help you sort whether it&apos;s build,
          buy, fix, or rethink.
        </p>
        <div className="mt-10">
          <ButtonLink href="/contact/">Let&apos;s talk</ButtonLink>
        </div>
      </section>
    </div>
  );
}