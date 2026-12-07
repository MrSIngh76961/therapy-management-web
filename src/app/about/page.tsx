import type { Metadata } from "next";
import { AboutPageClient } from "@/components/marketing/about-page";

export const metadata: Metadata = {
  title: "About TheraFlow — Occupational Therapy & Clinic Software",
  description: "Learn about TheraFlow's mission, vision, clinical approach, and why occupational therapy practices choose us.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
