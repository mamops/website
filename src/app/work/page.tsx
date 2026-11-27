"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/ButtonLink";

const projects = [
  {
    name: "Tablabaki",
    tagline: "Regional backgammon online — rules engine included.",
    description:
      "A fully web-based platform with variants that aren’t documented anywhere else. Real-time play, profiles, and backends built to stay consistent under load.",
    accent: "bg-sky",
    span: "lg:col-span-7 lg:row-span-2",
    link: { label: "tablabaki.com", href: "https://tablabaki.com" },
  },
  {
    name: "Rendalone",
    tagline: "Browser-based video editing.",
    description:
      "Composition, frames, and rendering kept aligned across every layer of the product — that spine came first.",
    accent: "bg-orange",
    span: "lg:col-span-5",
    link: { label: "rendalone.com", href: "https://rendalone.com" },
  },
  {
    name: "Mebelmaster",
    tagline: "Operations for a dry-cleaning business.",
    description:
      "Booking, admin, profit tracking, and notifications — one product instead of scattered spreadsheets.",
    accent: "bg-yellow",
    span: "lg:col-span-5",
    link: null,
  },
];

export default function Work() {
  return (
    <div className="overflow-x-hidden pt-32 pb-24 lg:pt-40">
      <section className="mx-auto max-w-[90rem] px-6 lg:px-10 mb-14">
        <SectionLabel>Work</SectionLabel>
        <h1 className="mt-4 editorial-display max-w-3xl">
          Live products.
          <br />
          <span className="text-orange">Still ours to run.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-muted leading-relaxed">
          Deployed systems we still maintain — the same discipline we bring to
          client work.
        </p>
      </section>

      <section className="mx-auto max-w-[90rem] px-6 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8 lg:auto-rows-auto">
          {projects.map((project, i) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`flex flex-col justify-between rounded-[2rem] border border-ink/10 bg-cream-deep/40 p-8 md:p-10 ${project.span} ${
                i === 0 ? "min-h-[22rem] lg:min-h-[28rem]" : ""
              }`}
            >
              <div>
                <div className={`mb-6 h-1.5 w-12 rounded-full ${project.accent}`} />
                <h2
                  className={`font-semibold text-ink ${
                    i === 0 ? "text-3xl md:text-4xl lg:text-5xl" : "text-2xl md:text-3xl"
                  }`}
                >
                  {project.name}
                </h2>
                <p className="mt-3 font-medium text-navy">{project.tagline}</p>
                <p
                  className={`mt-5 text-muted leading-relaxed ${
                    i === 0 ? "text-lg max-w-xl" : "text-base"
                  }`}
                >
                  {project.description}
                </p>
              </div>
              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-navy hover:text-orange"
                >
                  {project.link.label}
                  <span aria-hidden>↗</span>
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[90rem] px-6 lg:px-10 mt-24 text-center">
        <p className="text-muted">Your product could be next.</p>
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <ButtonLink href="/contact/">Start a project</ButtonLink>
          <Link
            href="/services/"
            className="inline-flex items-center rounded-full px-6 py-3 font-semibold text-navy hover:text-orange"
          >
            Our capabilities
          </Link>
        </div>
      </section>
    </div>
  );
}