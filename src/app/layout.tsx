import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["600", "700", "800"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "TheraFlow — Occupational Therapy & Clinic Management Software",
  description:
    "A secure, easy-to-use platform for occupational therapists and clinics to manage clients, sessions, documentation, billing, and outcomes.",
  openGraph: {
    title: "TheraFlow — Occupational Therapy & Clinic Management Software",
    description:
      "Therapy care and practice management all in one place. Purpose-built for occupational therapists and growing clinics.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full scroll-smooth`}>
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
