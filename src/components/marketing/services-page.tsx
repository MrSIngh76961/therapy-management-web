"use client";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  FileText,
  Flower2,
  HeartHandshake,
  LineChart,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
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

const suites = [
  {
    id: "ot",
    label: "Occupational Therapy",
    headline: "Built Around Pediatric, Sensory & Rehab Care",
    desc: "Run structured evaluations, capture private vs. shared observations, and assign guided home exercises families actually complete.",
    tone: "rose" as const,
    bullets: [
      "Sensory integration & fine-motor session tracking",
      "Encrypted video & audio telehealth room with live captions",
      "7-step connected care journey from intake to completion",
    ],
    metric: { value: "2x", label: "Higher homework completion with Client Portal" },
  },
  {
    id: "ops",
    label: "Practice Operations",
    headline: "Run Multi-Therapist Schedules Without Friction",
    desc: "Coordinate working hours, buffer windows, time-off blocks, and multi-channel WhatsApp/SMS/email reminders from one place.",
    tone: "lavender" as const,
    bullets: [
      "Weekly calendar grid with instant rescheduling",
      "Automated 24h & 2h reminders to curb no-shows",
      "Granular staff permissions & clinic audit trails",
    ],
    metric: { value: "-42%", label: "Reduction in missed appointments" },
  },
  {
    id: "client",
    label: "Client & Family Portal",
    headline: "Zero-Friction Experience for Parents & Clients",
    desc: "First-time clients review DPDPA consent and join sessions via a single secure link—no account required upfront.",
    tone: "mint" as const,
    bullets: [
      "Tokenized session join links with auto record consolidation",
      "Shared clinical summaries, worksheets & exercise feedback",
      "Transparent DPDPA 2023 consent control & data export",
    ],
    metric: { value: "1-Tap", label: "Consent & virtual room entry" },
  },
  {
    id: "billing",
    label: "Billing & Analytics",
    headline: "Automated UPI Collections & GST Tax Invoices",
    desc: "Stop reconciling spreadsheets at month end. Every settled session issues a compliant receipt or CGST/SGST tax invoice.",
    tone: "blue" as const,
    bullets: [
      "UPI, card & netbanking checkout modal",
      "Configurable clinic GSTIN & sequential invoice series",
      "7d / 30d / 90d revenue & utilization reports with CSV export",
    ],
    metric: { value: "100%", label: "GST-compliant sequential invoicing" },
  },
];

const solutions = [
  {
    id: "occupational-therapy",
    icon: Stethoscope,
    image: "/images/modules/occupational-therapy.jpg",
    title: "Occupational Therapy",
    badge: "Clinical Care",
    desc: "Tailored workflows for sensory integration, fine motor programs, developmental milestones, and parent coaching.",
    points: ["Goal-oriented session summaries", "Caregiver homework plans", "Private clinician notes"],
    tone: "rose" as const,
  },
  {
    id: "practice-management",
    icon: Activity,
    image: "/images/modules/practice-management.jpg",
    title: "Therapy Practice Management",
    badge: "Clinic Owner",
    desc: "Centralize clinic services, clinician credentialing, staff permissions, and multi-location schedules.",
    points: ["Service catalog & GST setup", "Role-permission matrix", "Clinic-wide KPI dashboard"],
    tone: "lavender" as const,
  },
  {
    id: "appointments",
    icon: CalendarClock,
    image: "/images/modules/appointments.jpg",
    title: "Appointment Management",
    badge: "Scheduling",
    desc: "Weekly calendar views, buffer times, recurring sessions, and automated WhatsApp/SMS/email reminders.",
    points: ["In-clinic, video & audio modes", "One-click rescheduling", "Automated client reminders"],
    tone: "blue" as const,
  },
  {
    id: "patient-records",
    icon: FileText,
    image: "/images/modules/patient-records.jpg",
    title: "Patient Records",
    badge: "Vault",
    desc: "Encrypted session summaries, live AI transcripts, private clinician observations, and signed document sharing.",
    points: ["Expiring signed document URLs", "Speech-to-text transcripts", "DPDPA consent audit trail"],
    tone: "mint" as const,
  },
  {
    id: "therapist-management",
    icon: Users,
    image: "/images/modules/therapist-management.jpg",
    title: "Therapist Management",
    badge: "Team",
    desc: "Manage clinician caseloads, availability windows, vacation blocks, and session utilization metrics.",
    points: ["Credential verification", "Custom weekly hours", "Caseload distribution"],
    tone: "ivory" as const,
  },
  {
    id: "client-portal",
    icon: HeartHandshake,
    image: "/images/modules/client-portal.jpg",
    title: "Client Portal",
    badge: "Patient Experience",
    desc: "Empower families with self-service booking, tokenized no-login session entry, homework tasks, and feedback.",
    points: ["Therapist discovery & booking", "Homework reflection notes", "5-star session reviews"],
    tone: "coral" as const,
  },
  {
    id: "billing",
    icon: CreditCard,
    image: "/images/modules/billing.jpg",
    title: "Billing and Invoicing",
    badge: "Finance",
    desc: "Instant UPI, card, and netbanking checkout with automatic CGST/SGST tax invoices and sequential receipts.",
    points: ["UPI & card checkout", "PDF print-ready invoices", "Receipt-to-tax-invoice switch"],
    tone: "mint" as const,
  },
  {
    id: "progress-tracking",
    icon: LineChart,
    image: "/images/modules/progress-tracking.jpg",
    title: "Progress Tracking",
    badge: "Outcomes",
    desc: "Track homework completion, 7-step connected care journeys, and measurable clinical outcomes over time.",
    points: ["7-step care journey tracker", "Exercise completion bars", "Utilization & outcome charts"],
    tone: "lavender" as const,
  },
];

const journey = [
  { step: "01", title: "Intake & DPDPA Link", desc: "Send a secure tokenized link so clients review privacy terms and confirm their slot." },
  { step: "02", title: "Session Delivery", desc: "Meet in-clinic or in the encrypted telehealth room with live captions and chat." },
  { step: "03", title: "Notes & Home Plan", desc: "Save clinical summaries, share observations, and assign guided home exercises." },
  { step: "04", title: "UPI Billing & Insights", desc: "Collect payment seamlessly, issue GST invoices, and track clinic growth." },
];

export function ServicesPageClient() {
  const [activeSuite, setActiveSuite] = useState(suites[0].id);
  const current = suites.find((s) => s.id === activeSuite) ?? suites[0];

  return (
    <PublicShell>
      {/* SECTION 1: SOLUTIONS HERO + QUICK JUMP PILLS */}
      <section className="relative overflow-hidden bg-[#FFF9F7] py-10 lg:py-0 lg:aspect-[3/1] border-b border-[#EDE4E8] flex items-center">
        <img
          src="/images/modules/services%20hero.png"
          alt="TheraFlow occupational therapy and clinic solutions"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="max-w-2xl space-y-4"
          >
            <motion.span
              whileHover={{ scale: 1.04 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EBC3D3] bg-[#FDECF1]/95 px-4 py-1 text-xs font-extrabold text-[#98143F] shadow-xs cursor-default"
            >
              <Sparkles className="size-3.5" /> Solutions &amp; Services
            </motion.span>

            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#1F191D] sm:text-4xl lg:text-[46px] lg:leading-[1.08]">
              Complete Solutions for{" "}
              <span className="block italic text-[#98143F]">Modern Therapy Clinics</span>
            </h1>

            <p className="max-w-xl rounded-2xl border border-white/80 bg-[#FFF9F7]/85 px-4 py-2.5 text-xs sm:text-sm font-medium leading-relaxed text-[#1F191D] shadow-xs backdrop-blur-sm">
              Every module works together seamlessly—from first client inquiry and DPDPA consent to completed care plans and GST tax invoices.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/book-demo" className="group">
                <Button
                  size="md"
                  className="rounded-full px-6 transition-transform group-hover:scale-[1.03]"
                  iconRight={<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />}
                >
                  Book a Demo
                </Button>
              </Link>
              <a href="#occupational-therapy" className="group">
                <Button
                  size="md"
                  variant="outline"
                  className="rounded-full px-6 bg-white/95 group-hover:bg-[#FDECF1]"
                >
                  Explore 8 Modules
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Right column: floating animated solution badges over the hero visual */}
          <div className="relative hidden lg:block min-h-[280px]">
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.06 }}
              className="absolute top-4 right-0 flex items-center gap-3 rounded-2xl border border-[#EBC3D3] bg-white/95 px-4 py-3 shadow-card backdrop-blur-sm cursor-default"
            >
              <div className="grid size-9 place-items-center rounded-xl bg-[#F4DCE6] text-[#98143F]">
                <Stethoscope className="size-4.5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#1F191D]">4 Connected Suites</div>
                <div className="text-[10px] text-[#6E686F]">Clinical · Ops · Client · GST</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.06 }}
              className="absolute bottom-14 left-4 flex items-center gap-3 rounded-2xl border border-[#DAC2FF] bg-white/95 px-4 py-3 shadow-card backdrop-blur-sm cursor-default"
            >
              <div className="grid size-9 place-items-center rounded-xl bg-[#EADCFF] text-[#5B21B6]">
                <CalendarClock className="size-4.5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#1F191D]">42% Fewer No-Shows</div>
                <div className="text-[10px] text-[#6E686F]">Automated WhatsApp &amp; Email</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.06 }}
              className="absolute bottom-2 right-4 flex items-center gap-3 rounded-2xl border border-[#B5E9D5] bg-white/95 px-4 py-3 shadow-card backdrop-blur-sm cursor-default"
            >
              <div className="grid size-9 place-items-center rounded-xl bg-[#D0F3E5] text-[#065F46]">
                <ShieldCheck className="size-4.5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#1F191D]">100% DPDPA Ready</div>
                <div className="text-[10px] text-[#6E686F]">Signed Vault &amp; Consent</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick-jump solution pills overlapping bottom border of Hero (half inside, half outside) */}
      <div className="relative z-20 mx-auto -mt-5 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2.5">
          {solutions.slice(0, 6).map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-[#EBC3D3] bg-white px-4 py-2 text-xs font-extrabold text-[#71102F] shadow-card transition-all duration-200 hover:-translate-y-1 hover:bg-[#98143F] hover:text-white hover:border-[#98143F]"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* SECTION 2: INTERACTIVE SOLUTION SUITE EXPLORER */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mb-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-[#1F191D]">Explore by Workflow Suite</h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6E686F]">Select a suite to preview how TheraFlow streamlines daily operations.</p>
        </motion.div>

        <div className="relative z-20 -mb-5 flex flex-wrap justify-center gap-2.5 px-4">
          {suites.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSuite(s.id)}
              className={cn(
                "rounded-full px-5 py-2 text-xs font-extrabold transition-all duration-200 shadow-sm",
                activeSuite === s.id
                  ? "bg-[#71102F] text-white border-2 border-white shadow-md scale-105"
                  : "bg-white text-[#575056] border border-[#EBC3D3] hover:-translate-y-0.5 hover:border-[#98143F] hover:text-[#98143F]"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <Card variant="burgundy" className="relative overflow-hidden p-7 pt-10 sm:p-10 sm:pt-12">
          <Flower2 className="pointer-events-none absolute -right-8 -bottom-8 size-48 text-white/10 rotate-12" aria-hidden="true" />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.35fr_0.9fr]">
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white border border-white/25 backdrop-blur-sm">
                {current.label}
              </span>
              <h3 className="font-serif text-2xl font-bold text-white sm:text-3xl">{current.headline}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-white/85">{current.desc}</p>
              <ul className="space-y-2 pt-1">
                {current.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-xs font-semibold text-white/95">
                    <CheckCircle2 className="size-4 text-[#D0F3E5] shrink-0" /> {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/80 bg-[#FFF9F7] p-6 text-center shadow-pop">
              <div className="font-serif text-4xl font-bold text-[#98143F]">{current.metric.value}</div>
              <div className="mt-2 text-xs font-bold text-[#1F191D]">{current.metric.label}</div>
              <Link href="/book-demo" className="mt-5 inline-block">
                <Button size="sm" className="rounded-full px-5" iconRight={<ArrowRight className="size-3.5" />}>
                  See It Live
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </section>

      {/* SECTION 3: ALL 8 SOLUTIONS GRID */}
      <section className="bg-gradient-to-b from-[#FDF1F5]/75 to-[#FFF9F7] border-y border-[#EDE4E8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-10">
            <span className="inline-block rounded-full border border-[#EBC3D3] bg-white px-3.5 py-1 text-xs font-extrabold text-[#98143F]">
              Everything Included
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#1F191D]">8 Purpose-Built Modules</h2>
          </motion.div>

          <div className="grid gap-x-5 gap-y-9 pt-4 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s) => (
              <Card
                id={s.id}
                key={s.id}
                variant={s.tone}
                className="group relative overflow-visible scroll-mt-24 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#98143F]/45 hover:bg-gradient-to-br hover:from-[#FDF1F5] hover:via-[#F4DCE6] hover:to-[#EADCFF] hover:shadow-card-hover flex flex-col justify-between"
              >
                {/* Top-Left Icon: half above, half below top border */}
                <div className="absolute -top-5 left-4 z-20 grid size-10 place-items-center rounded-xl border border-[#EBC3D3] bg-white text-[#98143F] shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[#98143F] group-hover:bg-[#98143F] group-hover:text-white">
                  <s.icon className="size-5" />
                </div>

                {/* Top-Right Badge: half above, half below top border */}
                <span className="absolute -top-3 right-4 z-20 rounded-full border border-[#EBC3D3] bg-white px-3 py-0.5 text-[10px] font-extrabold text-[#71102F] shadow-sm transition-all duration-300 group-hover:border-[#71102F] group-hover:bg-[#71102F] group-hover:text-white">
                  {s.badge}
                </span>

                <div>
                  <div className="relative h-44 w-full overflow-hidden rounded-t-[17px] bg-[#F4DCE6]">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F191D]/35 via-transparent to-transparent transition-opacity duration-300 group-hover:from-[#71102F]/45" />
                  </div>

                  {/* Title card overlapping half on bottom edge of image */}
                  <div className="relative z-10 mx-4 -mt-5 rounded-xl border border-[#EBC3D3]/70 bg-white/95 px-3.5 py-2 text-center shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:border-[#71102F] group-hover:bg-gradient-to-r group-hover:from-[#98143F] group-hover:to-[#71102F] group-hover:shadow-md">
                    <h3 className="text-sm font-extrabold text-[#1F191D] transition-colors duration-300 group-hover:text-white">
                      {s.title}
                    </h3>
                  </div>

                  <div className="mx-3 mt-3 rounded-xl px-2.5 py-2 transition-colors duration-300 group-hover:bg-white/75">
                    <p className="text-xs leading-relaxed text-[#575056] transition-colors duration-300 group-hover:text-[#1F191D]">
                      {s.desc}
                    </p>
                  </div>
                </div>

                <ul className="m-3 mt-2 rounded-xl border-t border-[#EDE4E8]/70 p-2.5 pt-3 space-y-1.5 text-[11px] font-semibold text-[#4A4348] transition-colors duration-300 group-hover:bg-white/75 group-hover:border-[#EBC3D3]">
                  {s.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-1.5 rounded-lg px-1.5 py-0.5 transition-colors duration-200 hover:bg-[#F4DCE6]/70 group-hover:text-[#1F191D]"
                    >
                      <CheckCircle2 className="size-3 text-[#065F46] shrink-0" /> {pt}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: END-TO-END 4-STAGE CARE WORKFLOW */}
      <section className="relative overflow-hidden border-y border-[#EDE4E8] py-16 sm:py-20">
        <img
          src="/images/modules/footer%20bg.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-10">
            <div className="inline-block rounded-3xl border border-white/80 bg-[#FFF9F7]/85 px-7 py-4 shadow-card backdrop-blur-md">
              <span className="inline-block rounded-full border border-[#DAC2FF] bg-[#F3EAFF] px-3.5 py-1 text-xs font-extrabold text-[#5B21B6]">
                End-to-End Flow
              </span>
              <h2 className="mt-2.5 font-serif text-3xl font-bold text-[#1F191D]">
                From First Booking to Measurable Progress
              </h2>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((j, idx) => (
              <Card
                key={j.step}
                variant={idx === 0 ? "rose" : idx === 1 ? "blue" : idx === 2 ? "lavender" : "mint"}
                className="group p-5 transition-all duration-300 hover:-translate-y-2 hover:border-white hover:bg-gradient-to-br hover:from-white hover:via-[#FDF1F5] hover:to-[#F4DCE6] hover:shadow-[0_18px_40px_-8px_rgba(152,20,63,0.3),0_0_24px_rgba(255,255,255,0.4)] cursor-default"
              >
                <div className="font-serif text-2xl font-bold text-[#98143F] transition-colors group-hover:text-[#71102F]">{j.step}</div>
                <h3 className="mt-2 text-sm font-extrabold text-[#1F191D] transition-colors group-hover:text-[#98143F]">{j.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#575056] transition-colors group-hover:text-[#1F191D]">{j.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: BURGUNDY FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp}
          className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#71102F] via-[#98143F] to-[#861237] px-6 py-10 text-white shadow-pop sm:px-12"
        >
          <Flower2 className="pointer-events-none absolute -right-6 -bottom-6 size-40 text-white/10 rotate-12" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold sm:text-3xl">Ready to Transform Your Clinic Workflows?</h2>
              <p className="mt-1.5 text-xs sm:text-sm text-white/85 max-w-xl">
                Compare plans or book a 20-minute guided walkthrough with our onboarding specialists.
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
