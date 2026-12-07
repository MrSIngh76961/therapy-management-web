import type { Metadata } from "next";
import { PublicShell } from "@/components/marketing/public-shell";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Terms & Conditions — TheraFlow",
  description: "Terms of Service governing the use of TheraFlow software and portals.",
};

export default function TermsPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h1 className="text-3xl font-black text-[#1F191D]">Terms & Conditions</h1>
        <p className="mt-1 text-xs text-[#6E686F]">Last Updated: November 1, 2026</p>
        <Card hover={false} className="mt-6 p-6 sm:p-8 space-y-5 text-xs leading-relaxed text-[#4A4348]">
          <section>
            <h2 className="text-sm font-extrabold text-[#1F191D]">1. Platform Scope</h2>
            <p className="mt-1">
              TheraFlow provides practice management, scheduling, billing, and telehealth coordination tools for clinics and therapists. Clinical care and medical decisions remain the responsibility of licensed practitioners.
            </p>
          </section>
          <section>
            <h2 className="text-sm font-extrabold text-[#1F191D]">2. Account & Security Responsibilities</h2>
            <p className="mt-1">
              Users are responsible for safeguarding portal credentials and ensuring authorized access within their clinic organization.
            </p>
          </section>
          <section>
            <h2 className="text-sm font-extrabold text-[#1F191D]">3. Subscriptions & Billing</h2>
            <p className="mt-1">
              Paid clinic plans renew monthly or annually per your selected subscription tier and applicable Indian GST regulations.
            </p>
          </section>
        </Card>
      </div>
    </PublicShell>
  );
}
