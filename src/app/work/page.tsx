"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LaptopFrame } from "@/components/work/LaptopFrame";
import { ButtonLink } from "@/components/ui/ButtonLink";

const projects = [
  {
    name: "Mebelmajstor",
    tagline: "Furniture cleaning — booking and ops in one product.",
    description:
      "Booking, admin, profit tracking, and notifications — one product instead of scattered spreadsheets.",
    accent: "bg-yellow",
    span: "lg:col-span-7 lg:row-span-2",
    link: { label: "mebelmajstor.com", href: "https://www.mebelmajstor.com/" },
    ownProduct: false,
    preview: "/work/mebelmajstor-preview.jpg",
  },
  {
    name: "Tablabaki",
    tagline: "Regional backgammon online — rules engine included.",
    description:
      "A fully web-based platform with variants that aren’t documented anywhere else. Real-time play, profiles, and backends built to stay consistent under load.",
    accent: "bg-sky",
    span: "lg:col-span-5",
    link: { label: "tablabaki.com", href: "https://tablabaki.com" },
    ownProduct: true,
  },
  {
    name: "Rendalone",
    tagline: "Browser-based video editing.",
    description:
      "Composition, frames, and rendering kept aligned across every layer of the product — that spine came first.",
    accent: "bg-orange",
    span: "lg:col-span-5",
    link: { label: "rendalone.com", href: "https://rendalone.com" },
    ownProduct: true,
  },
];

export default function Work() {
  return (
    <div className="overflow-x-hidden pt-32 pb-24 lg:pt-40">
      <section className="mx-auto max-w-[90rem] px-6 lg:px-10 mb-14">
        <h1 className="editorial-display max-w-3xl">
          Live products.
          <br />
          <span className="text-orange">Still ours to run.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-muted leading-relaxed">
          Mebelmajstor is live work we built for a client and still maintain.
          Tablabaki and Rendalone are our own products — same end-to-end
          discipline, still running in production.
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
                i === 0 ? "min-h-[22rem] lg:min-h-0" : ""
              }`}
            >
              <div>
                <div className="mb-6 flex flex-wrap items-center gap-3">
                  <div
                    aria-hidden
                    className={`h-1.5 w-12 rounded-full ${project.accent}`}
                  />
                  {project.ownProduct && (
                    <span className="rounded-full border border-ink/15 bg-cream/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-navy">
                      Our own product
                    </span>
                  )}
                </div>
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

              {"preview" in project && project.preview && (
                <div className="my-10 flex flex-1 items-center justify-center px-2 md:my-12">
                  <LaptopFrame
                    src={project.preview}
                    alt={`${project.name} website`}
                    className="w-full max-w-[19rem] sm:max-w-xs md:max-w-sm lg:max-w-md"
                  />
                </div>
              )}

              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 font-semibold text-navy hover:text-orange"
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
            href="/about/"
            className="inline-flex items-center rounded-full px-6 py-3 font-semibold text-navy hover:text-orange"
          >
            How we work
          </Link>
        </div>
      </section>
    </div>
  );
}