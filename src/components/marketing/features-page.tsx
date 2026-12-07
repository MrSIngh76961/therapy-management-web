"use client";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarDays,
  CheckCircle2,
  FileLock2,
  Flower2,
  Heart,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DashboardMockup } from "@/components/marketing/dashboard-mockup";
import { PublicShell } from "@/components/marketing/public-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease },
};

const featureGroups = [
  {
    icon: Building2,
    title: "Clinic Admin Portal",
    tone: "rose" as const,
    iconCls: "bg-[#F4DCE6] text-[#98143F]",
    points: ["Multi-therapist caseload & revenue KPIs", "Service catalog & GST tax configuration", "Staff role-permission matrix & audit logs"],
  },
  {
    icon: UserCheck,
    title: "Therapist Portal",
    tone: "lavender" as const,
    iconCls: "bg-[#EADCFF] text-[#5B21B6]",
    points: ["Encrypted video & audio consultation room", "AI-assisted live transcription & session notes", "7-step client care journey & homework builder"],
  },
  {
    icon: Heart,
    title: "Client Portal",
    tone: "mint" as const,
    iconCls: "bg-[#D0F3E5] text-[#065F46]",
    points: ["Self-service therapist discovery & booking", "Tokenized one-click session join without signup", "Homework reflections, receipts & DPDPA control"],
  },
  {
    icon: CalendarDays,
    title: "Scheduling and Calendar",
    tone: "blue" as const,
    iconCls: "bg-[#D8EAFF] text-[#1E40AF]",
    points: ["Interactive weekly schedule grid", "Configurable working hours & time-off blocks", "Automated multi-channel session reminders"],
  },
  {
    icon: FileLock2,
    title: "Secure Documentation",
    tone: "ivory" as const,
    iconCls: "bg-[#F4DCE6] text-[#71102F]",
    points: ["PDF, Word, Excel & PowerPoint vault", "Expiring signed URLs for every file", "DPDPA 2023 bilateral consent audit trail"],
  },
  {
    icon: MessageSquare,
    title: "Communication",
    tone: "coral" as const,
    iconCls: "bg-[#FFDBDF] text-[#9F1239]",
    points: ["Encrypted in-session live chat", "Shared vs. private post-session clinician remarks", "Client feedback threads & clinic announcements"],
  },
  {
    icon: BarChart3,
    title: "Payments and Reports",
    tone: "mint" as const,
    iconCls: "bg-[#D0F3E5] text-[#065F46]",
    points: ["UPI, Card & Netbanking checkout modal", "Automatic CGST/SGST tax invoices & receipts", "7d / 30d / 90d analytics with CSV export"],
  },
  {
    icon: ShieldCheck,
    title: "Privacy & Governance",
    tone: "lavender" as const,
    iconCls: "bg-[#EADCFF] text-[#5B21B6]",
    points: ["Role-isolated access across all 45+ routes", "One-click DPDPA data export & deletion", "Zero-recording default for audio/video rooms"],
  },
];

export function FeaturesPageClient() {
  const [portalTab, setPortalTab] = useState<"admin" | "therapist" | "client">("therapist");

  return (
    <PublicShell>
      {/* SECTION 1: ORIGINAL HERO DESIGN WITH FEATURED HERO BG */}
      <section className="relative overflow-hidden py-16 border-b border-[#EDE4E8]">
        <img
          src="/images/modules/featured%20hero.png"
          alt="TheraFlow platform capabilities across admin, therapist, and client portals"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center -scale-x-100"
        />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-4">
            <span className="inline-block rounded-full border border-[#EBC3D3] bg-white px-3.5 py-1 text-xs font-extrabold text-[#98143F]">
              Platform Capabilities
            </span>
            <h1 className="text-4xl font-black tracking-tight text-[#1F191D] sm:text-5xl">
              Built for Every Role in Your <span className="text-[#98143F]">Therapy Practice</span>
            </h1>
            <p className="max-w-xl rounded-2xl border border-white/80 bg-[#FFF9F7]/88 px-4 py-2.5 text-sm font-medium leading-relaxed text-[#1F191D] shadow-xs backdrop-blur-sm">
              Dedicated portals for Clinic Owners, Therapists, and Clients synchronized in real time with scheduling, encrypted documents, and GST billing.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/book-demo">
                <Button size="lg" className="rounded-full px-7" iconRight={<ArrowRight className="size-4" />}>
                  Book a Demo
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="rounded-full px-7 bg-white">
                  Try Live Demo Portal
                </Button>
              </Link>
            </div>
          </div>

          <DashboardMockup />
        </div>
      </section>

      {/* SECTION 2: 8 FEATURE GROUP CARDS WITH BORDER-SEAM ICONS & HOVER GLOW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-block rounded-full border border-[#EBC3D3] bg-[#FDECF1] px-3.5 py-1 text-xs font-extrabold text-[#98143F]">
            Core Capabilities
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#1F191D]">
            Everything Built Into One Unified System
          </h2>
        </motion.div>

        <div className="grid gap-x-5 gap-y-9 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {featureGroups.map((g) => (
            <Card
              key={g.title}
              variant={g.tone}
              className="group relative overflow-visible px-5 pb-5 pt-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#98143F]/45 hover:bg-gradient-to-br hover:from-[#FDF1F5] hover:via-[#F4DCE6] hover:to-[#EADCFF] hover:shadow-[0_18px_42px_-8px_rgba(152,20,63,0.3),0_0_24px_rgba(152,20,63,0.18)] cursor-default"
            >
              <div
                className={`absolute -top-5 left-4 z-10 grid size-10 place-items-center rounded-xl border border-white shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[#98143F] group-hover:bg-[#98143F] group-hover:text-white group-hover:shadow-[0_0_18px_rgba(152,20,63,0.45)] ${g.iconCls}`}
              >
                <g.icon className="size-5" />
              </div>
              <h3 className="absolute -top-3.5 left-[4rem] z-10 rounded-full border border-[#EBC3D3] bg-white px-3 py-0.5 text-xs font-extrabold text-[#1F191D] shadow-xs transition-all duration-300 group-hover:border-[#71102F] group-hover:bg-[#71102F] group-hover:text-white group-hover:shadow-md">
                {g.title}
              </h3>
              <ul className="space-y-2 text-xs text-[#575056] group-hover:text-[#1F191D] transition-colors">
                {g.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 rounded-lg px-1.5 py-0.5 -mx-1.5 transition-colors hover:bg-white/80"
                  >
                    <CheckCircle2 className="size-3.5 text-[#065F46] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE PORTAL PREVIEW */}
      <section className="relative overflow-hidden border-y border-[#EDE4E8] py-16 sm:py-22">
        <img
          src="/images/modules/Sunlit%20Occupational%20Therapy%20Shelf%20Scene.png"
          alt="Sunlit occupational therapy clinic environment"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <motion.div {...fadeUp} className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.2fr] lg:px-8">
          <div className="space-y-4 rounded-3xl border border-white/80 bg-[#FFF9F7]/85 p-6 shadow-card backdrop-blur-md sm:p-7">
            <span className="inline-block rounded-full border border-[#DAC2FF] bg-[#F3EAFF] px-3.5 py-1 text-xs font-extrabold text-[#5B21B6]">
              Live Interface Preview
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#1F191D]">
              One Workspace Across Desktop &amp; Mobile
            </h2>
            <p className="text-sm leading-relaxed text-[#4A4348]">
              Monitor active clients, today&apos;s consultations, therapist schedules, and goal progress in real time from any device.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/login">
                <Button size="lg" className="rounded-full px-6" iconRight={<ArrowRight className="size-4" />}>
                  Try Interactive Portal
                </Button>
              </Link>
            </div>
          </div>
          {/* Interactive 3-Portal Switcher Card (distinct from Hero DashboardMockup) */}
          <div className="rounded-[24px] border border-white/90 bg-white/92 p-5 shadow-pop backdrop-blur-md">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE4E8] pb-3">
              <div className="flex gap-1.5">
                {[
                  { id: "therapist", label: "Therapist Room" },
                  { id: "client", label: "Client Journey" },
                  { id: "admin", label: "Clinic Finance" },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setPortalTab(t.id as "admin" | "therapist" | "client")}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-[11px] font-extrabold transition-all",
                      portalTab === t.id
                        ? "bg-[#98143F] text-white shadow-xs"
                        : "bg-[#FFF3EF] text-[#575056] hover:bg-[#F4DCE6] hover:text-[#98143F]"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#D0F3E5] px-2.5 py-0.5 text-[10px] font-bold text-[#065F46]">
                <span className="size-1.5 rounded-full bg-[#059669] animate-pulse" />
                Live Sync
              </span>
            </div>

            {portalTab === "therapist" && (
              <div className="space-y-3">
                <div className="rounded-2xl bg-gradient-to-br from-[#23191E] to-[#3B1D29] p-4 text-white">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1.5 font-bold">
                      <Video className="size-3.5 text-[#F4DCE6]" /> Telehealth Room · Emma Carter
                    </span>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold">24:15 Live</span>
                  </div>
                  <div className="mt-3 rounded-xl bg-white/10 p-3 text-[11px] text-white/90">
                    <span className="font-bold text-[#F4DCE6]">AI Live Caption:</span> “Let&apos;s practice the 3-step grip transfer with the wooden blocks…”
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-[#EBC3D3] bg-[#FDF1F5] p-3">
                    <div className="text-[10px] font-bold uppercase text-[#98143F]">Private Clinical Note</div>
                    <div className="mt-1 font-semibold text-[#1F191D]">Improved bilateral coordination</div>
                  </div>
                  <div className="rounded-xl border border-[#B5E9D5] bg-[#E6FAF2] p-3">
                    <div className="text-[10px] font-bold uppercase text-[#065F46]">Homework Assigned</div>
                    <div className="mt-1 font-semibold text-[#1F191D]">Sensory Putty · 10 min/day</div>
                  </div>
                </div>
              </div>
            )}

            {portalTab === "client" && (
              <div className="space-y-3">
                <div className="rounded-2xl border border-[#DAC2FF] bg-gradient-to-r from-[#F3EAFF] to-[#FFF9F7] p-4">
                  <div className="flex items-center justify-between text-xs font-extrabold text-[#1F191D]">
                    <span>7-Step Care Journey</span>
                    <span className="text-[#5B21B6]">Step 5 of 7</span>
                  </div>
                  <div className="mt-2.5 flex gap-1.5">
                    {[1, 2, 3, 4, 5, 6, 7].map((step) => (
                      <span
                        key={step}
                        className={cn(
                          "h-2 flex-1 rounded-full",
                          step <= 5 ? "bg-[#7C3AED]" : "bg-[#EADCFF]"
                        )}
                      />
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-[#B5E9D5] bg-[#E6FAF2] p-3">
                    <div className="text-[10px] font-bold uppercase text-[#065F46]">DPDPA Consent</div>
                    <div className="mt-1 font-bold text-[#1F191D]">Verified &amp; Active ✓</div>
                  </div>
                  <div className="rounded-xl border border-[#EBC3D3] bg-[#FDF1F5] p-3">
                    <div className="text-[10px] font-bold uppercase text-[#98143F]">Latest Receipt</div>
                    <div className="mt-1 font-bold text-[#1F191D]">INV-2026-104 · PAID</div>
                  </div>
                </div>
              </div>
            )}

            {portalTab === "admin" && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-[#EBC3D3] bg-[#FDF1F5] p-3">
                    <div className="text-[10px] font-bold text-[#6E686F]">Monthly Revenue</div>
                    <div className="mt-1 font-serif text-lg font-bold text-[#98143F]">₹1,84,500</div>
                  </div>
                  <div className="rounded-xl border border-[#B5E9D5] bg-[#E6FAF2] p-3">
                    <div className="text-[10px] font-bold text-[#6E686F]">Utilization</div>
                    <div className="mt-1 font-serif text-lg font-bold text-[#065F46]">94.2%</div>
                  </div>
                  <div className="rounded-xl border border-[#DAC2FF] bg-[#F3EAFF] p-3">
                    <div className="text-[10px] font-bold text-[#6E686F]">GST Invoices</div>
                    <div className="mt-1 font-serif text-lg font-bold text-[#5B21B6]">100% Synced</div>
                  </div>
                </div>
                <div className="rounded-xl border border-[#EDE4E8] bg-[#FFF9F7] p-3 text-xs font-semibold text-[#1F191D] flex items-center justify-between">
                  <span>Role-Permission Matrix &amp; DPDPA Audit Logs</span>
                  <span className="rounded-full bg-[#D0F3E5] px-2.5 py-0.5 text-[10px] font-bold text-[#065F46]">Active</span>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {/* SECTION 4: BURGUNDY FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp}
          className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#71102F] via-[#98143F] to-[#861237] px-6 py-10 text-white shadow-pop sm:px-12"
        >
          <Flower2 className="pointer-events-none absolute -right-6 -bottom-6 size-40 text-white/10 rotate-12" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold sm:text-3xl">Ready to Experience Every Feature Live?</h2>
              <p className="mt-1.5 text-xs sm:text-sm text-white/85 max-w-xl">
                Book a guided demo or sign in to the demo sandbox for Clinic Owner, Therapist, and Client roles.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/book-demo">
                <Button size="lg" className="rounded-full bg-[#FFF9F7] text-[#71102F] hover:bg-white px-7" iconRight={<ArrowRight className="size-4" />}>
                  Book a Demo
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="ghost" className="rounded-full border border-white/30 text-white hover:bg-white/15 px-6">
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </PublicShell>
  );
}
