import type { Metadata } from "next";
import { PublicShell } from "@/components/marketing/public-shell";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Privacy Policy — TheraFlow",
  description: "TheraFlow Privacy Policy and DPDPA 2023 data handling practices.",
};

export default function PrivacyPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h1 className="text-3xl font-black text-[#1F191D]">Privacy Policy</h1>
        <p className="mt-1 text-xs text-[#6E686F]">Effective Date: November 1, 2026</p>
        <Card hover={false} className="mt-6 p-6 sm:p-8 space-y-5 text-xs leading-relaxed text-[#4A4348]">
          <section>
            <h2 className="text-sm font-extrabold text-[#1F191D]">1. Purpose of Data Collection</h2>
            <p className="mt-1">
              TheraFlow processes personal and clinical information solely to deliver occupational therapy services, appointment coordination, invoicing, and patient-therapist communication.
            </p>
          </section>
          <section>
            <h2 className="text-sm font-extrabold text-[#1F191D]">2. Consent & DPDPA 2023 Rights</h2>
            <p className="mt-1">
              Clients provide explicit consent prior to clinical documentation or live transcription and may access, export, correct, or withdraw consent anytime from their Client Portal or profile settings.
            </p>
          </section>
          <section>
            <h2 className="text-sm font-extrabold text-[#1F191D]">3. Data Security & Retention</h2>
            <p className="mt-1">
              Data is encrypted in transit and at rest, stored within India, and shared only with authorized clinicians selected by the client or clinic. For inquiries, contact privacy@theraflow.in.
            </p>
          </section>
        </Card>
      </div>
    </PublicShell>
  );
}
