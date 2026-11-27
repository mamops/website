import Link from "next/link";
import { MamopsMark } from "@/components/MamopsMark";
import { BrandLogo } from "@/components/BrandLogo";
import { CONTACT_EMAIL } from "@/lib/contact";

const footerLinks = {
  explore: [
    { href: "/about/", label: "About" },
    { href: "/services/", label: "What we do" },
    { href: "/work/", label: "Work" },
    { href: "/contact/", label: "Contact" },
  ],
};

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-x-clip bg-ink text-cream">
      <div
        className="pointer-events-none absolute -right-16 top-24 opacity-[0.1]"
        aria-hidden
      >
        <MamopsMark className="h-52 w-auto md:h-60" variant="cream" />
      </div>

      <div className="relative mx-auto max-w-[90rem] px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="mb-8">
              <BrandLogo variant="dark" size="footer" linkToHome />
            </div>
            <p className="max-w-md text-lg leading-relaxed text-cream/80">
              We make custom software — for clients who need clarity, craft,
              and people they actually want in the room.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-yellow">
              Explore
            </h3>
            <ul className="space-y-2">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/75 hover:text-cream transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-yellow">
              Say hello
            </h3>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-xl font-semibold hover:text-yellow transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="mt-4 text-sm text-cream/60">Remote-first · Worldwide</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-cream/50">
            © {new Date().getFullYear()} Mamops
          </p>
          <div className="flex gap-3">
            <a
              href="https://github.com/mamops"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-cream/20 p-2.5 text-cream/70 hover:border-yellow hover:text-yellow transition-colors"
              aria-label="GitHub"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/company/mamops"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-cream/20 p-2.5 text-cream/70 hover:border-yellow hover:text-yellow transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}