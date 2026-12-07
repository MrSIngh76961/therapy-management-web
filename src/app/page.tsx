import type { Metadata } from "next";
import { HomePageClient } from "@/components/marketing/home-page";

export const metadata: Metadata = {
  title: "TheraFlow — Occupational Therapy & Clinic Management Software",
  description:
    "Therapy care and practice management all in one place. Purpose-built for occupational therapists, multi-therapy clinics, and clients.",
  openGraph: {
    title: "TheraFlow — Therapy Care, Practice Management All in One Place",
    description:
      "A secure, easy-to-use platform for occupational therapists and clinics to manage clients, sessions, documentation, billing, and outcomes.",
    type: "website",
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
