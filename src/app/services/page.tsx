import type { Metadata } from "next";
import { ServicesPageClient } from "@/components/marketing/services-page";

export const metadata: Metadata = {
  title: "Solutions & Services — TheraFlow",
  description: "Explore TheraFlow solutions for occupational therapy, clinic management, client portals, billing, and progress tracking.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
