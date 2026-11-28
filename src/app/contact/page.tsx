"use client";

import { motion } from "framer-motion";
import { MamopsMark } from "@/components/brand/MamopsMark";
import { fadeUp } from "@/lib/motion";
import { CONTACT_EMAIL } from "@/lib/contact";

export default function Contact() {
  return (
    <div className="pt-32 pb-24 lg:pt-40">
      <section className="mx-auto max-w-[90rem] px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <h1 className="editorial-display">
              Tell us what&apos;s
              <br />
              <span className="text-navy">stuck.</span>
            </h1>
            <p className="mt-8 text-lg text-muted leading-relaxed">
              Orders stuck in email, product data split across spreadsheets, or
              an ERP nobody wants to touch — we respond within a day, usually
              from the person who&apos;d actually build with you.
            </p>

            <motion.div custom={0} initial="hidden" animate="visible" variants={fadeUp} className="mt-12 space-y-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-navy">Email</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-2 block text-2xl font-semibold hover:text-orange transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-navy">Where</p>
                <p className="mt-2 text-muted">
                  Based in Ljubljana & Skopje · Workshops on-site when it helps
                </p>
              </div>
            </motion.div>

            <div className="mt-16 hidden translate-x-7 opacity-80 lg:block">
              <MamopsMark className="h-40" animated />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <form
              action={`mailto:${CONTACT_EMAIL}`}
              method="post"
              encType="text/plain"
              className="space-y-6 rounded-[2rem] border border-ink/10 bg-cream-deep/35 p-8 lg:p-10 shadow-[0_20px_60px_rgba(40,37,56,0.06)]"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-3 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-3 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full resize-none rounded-2xl border border-ink/15 bg-cream/50 px-4 py-3 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
                  placeholder="What should we know?"
                />
              </div>
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="w-full cursor-not-allowed rounded-full bg-navy/35 py-3.5 text-sm font-semibold text-cream/75"
              >
                Book a 20-minute call
              </button>
              <p className="text-center text-xs text-muted">
                Call booking coming soon — reach us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-navy hover:text-orange"
                >
                  {CONTACT_EMAIL}
                </a>
                . We typically reply within 24 hours.
              </p>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}