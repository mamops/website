import type { Metadata } from "next";
import { NotFoundContent } from "@/components/NotFoundContent";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Page not found",
  description: "That page is not on mamops.com — head home or contact us about order and product-data automation.",
  path: "/404/",
  noIndex: true,
});

export default function NotFound() {
  return <NotFoundContent />;
}