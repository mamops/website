import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Selected Mamops projects: client products like Mebelmajstor and our own platforms Tablabaki and Rendalone — proof of shipping custom software end to end.",
  path: "/work/",
});

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}