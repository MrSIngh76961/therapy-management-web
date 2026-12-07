import type { Metadata } from "next";
import { FeaturesPageClient } from "@/components/marketing/features-page";

export const metadata: Metadata = {
  title: "Features — TheraFlow Clinic, Therapist & Client Portals",
  description: "Explore Clinic Admin Portal, Therapist Portal, Client Portal, scheduling, secure documentation, communication, and reports.",
};

export default function FeaturesPage() {
  return <FeaturesPageClient />;
}
