import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Email Mamops about order intake, product data, or ERP pain — we respond within a day, usually from the engineer who would build with you.",
  path: "/contact/",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}