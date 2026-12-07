import Link from "next/link";
import { MamopsMark } from "@/components/brand/MamopsMark";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { CONTACT_EMAIL } from "@/lib/contact";

const footerLinks = {
  explore: [
    { href: "/about/", label: "About" },
    { href: "/work/", label: "Work" },
    { href: "/contact/", label: "Contact" },
  ],
};

const footerMarkMobile = (
  <MamopsMark
    className="h-[clamp(18rem,54vw,26rem)] w-auto max-w-none translate-x-[26%] opacity-[0.12] sm:h-[clamp(20rem,50vw,28rem)]"
    variant="cream"
  />
);

const footerMarkDesktop = (
  <MamopsMark
    className="h-[clamp(14rem,34vw,32rem)] w-auto max-w-none translate-x-[8%] opacity-[0.12] xl:h-[clamp(18rem,28vw,36rem)]"
    variant="cream"
  />
);

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-cream">
      <div
        className="pointer-events-none absolute bottom-0 right-0 hidden translate-x-[18%] translate-y-[20%] lg:block lg:translate-x-0 lg:translate-y-0 lg:-bottom-[26%] lg:-right-[6%]"
        aria-hidden
      >
        {footerMarkDesktop}
      </div>

      <div className="relative z-10 mx-auto max-w-[90rem] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="mb-8">
              <BrandLogo variant="dark" size="footer" linkToHome />
            </div>
            <p className="max-w-md text-lg leading-relaxed text-cream/80">
              Order and product-data automation for distributors and
              manufacturers, built by a calm, senior team you&apos;ll want in
              the room.
            </p>
          </div>

          <div className="relative lg:col-span-2">
            <div className="relative z-10 max-lg:max-w-[56%] sm:max-lg:max-w-[60%]">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-yellow">
                Explore
              </h3>
              <ul className="space-y-2">
                {footerLinks.explore.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-cream/75 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="pointer-events-none absolute top-0 right-0 translate-x-[24%] lg:hidden"
              aria-hidden
            >
              {footerMarkMobile}
            </div>
          </div>

          <div className="relative z-10 lg:col-span-3">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-yellow">
              Say hello
            </h3>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-xl font-semibold transition-colors hover:text-yellow"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="mt-4 text-sm text-cream/60">Based in Ljubljana & Skopje</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-cream/50">
            © {new Date().getFullYear()} Mamops
          </p>
          <div className="flex gap-3">
            <a
              href="https://linkedin.com/company/mamops"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-cream/20 p-2.5 text-cream/70 transition-colors hover:border-yellow hover:text-yellow"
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