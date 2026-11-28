import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "A senior software team in Ljubljana and Skopje — we start in real operations, integrate with the ERP you already run, ship automation for distributors and manufacturers, and stay to improve it.",
  path: "/about/",
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}