import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const description =
  "We make custom software. We work with established businesses to modernize operations, improve processes, and ship work that holds up — with AI in the loop, not at the center.";

export const viewport: Viewport = {
  themeColor: "#FFF1E1",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mamops.com"),
  title: {
    default: "Mamops — We make custom software",
    template: "%s · Mamops",
  },
  description,
  openGraph: {
    title: "Mamops — We make custom software",
    description,
    siteName: "Mamops",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mamops",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mamops",
    description,
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml", sizes: "180x180" }],
    shortcut: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}