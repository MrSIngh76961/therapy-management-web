import type { Metadata } from "next";
import { FileLock2, KeyRound, Lock, ShieldCheck } from "lucide-react";
import { PublicShell } from "@/components/marketing/public-shell";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Security & Privacy — TheraFlow",
  description: "How TheraFlow protects clinical records, telehealth sessions, and personal data under DPDPA 2023.",
};

const pillars = [
  {
    icon: ShieldCheck,
    title: "DPDPA 2023 Compliance",
    desc: "Explicit bilateral consent tracking, purpose limitation, and one-click data export or erasure requests built directly into the client portal.",
    variant: "mint" as const,
  },
  {
    icon: Lock,
    title: "Encrypted Clinical Vault",
    desc: "Worksheets, diagnostic reports, and assessments are protected by expiring signed URLs and role-scoped access control.",
    variant: "rose" as const,
  },
  {
    icon: KeyRound,
    title: "Role-Isolated Portals",
    desc: "Strict separation between Clinic Owner, Therapist, and Client permissions—plus private clinician notes never exposed to clients.",
    variant: "lavender" as const,
  },
  {
    icon: FileLock2,
    title: "Zero-Recording Default",
    desc: "Telehealth video and audio rooms do not record calls by default; optional live transcription requires active client consent.",
    variant: "blue" as const,
  },
];

export default function SecurityPage() {
  return (
    <PublicShell>
      <section className="bg-gradient-to-b from-[#FDF1F5] to-[#FFF9F7] py-14 border-b border-[#EDE4E8]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B5E9D5] bg-[#E6FAF2] px-3.5 py-1 text-xs font-extrabold text-[#065F46]">
            <ShieldCheck className="size-3.5" /> Security & Privacy
          </span>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-[#1F191D]">Built for Clinical Trust</h1>
          <p className="mt-2 text-sm text-[#575056]">
            Every consultation note, consent record, and document is protected by healthcare-grade privacy controls.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {pillars.map((p) => (
            <Card key={p.title} variant={p.variant} className="p-6">
              <div className="mb-3 grid size-11 place-items-center rounded-2xl bg-white text-[#98143F] border border-[#EDE4E8]">
                <p.icon className="size-5" />
              </div>
              <h2 className="text-base font-extrabold text-[#1F191D]">{p.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#575056]">{p.desc}</p>
            </Card>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
