"use client";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileLock2,
  Flower2,
  Heart,
  HeartHandshake,
  Layers,
  Lock,
  Quote,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PublicShell } from "@/components/marketing/public-shell";
import { Button } from "@/components/ui/button";
import { Avatar as UserAvatar, Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

const stats = [
  { value: "3", label: "Connected Portals", sub: "Admin, Therapist & Client", icon: Users, tone: "rose" as const, iconCls: "bg-[#F4DCE6] text-[#98143F]" },
  { value: "8 min", label: "Average Setup", sub: "From signup to first booking", icon: Clock, tone: "lavender" as const, iconCls: "bg-[#EADCFF] text-[#5B21B6]" },
  { value: "100%", label: "DPDPA 2023 Ready", sub: "Consent & signed file vault", icon: ShieldCheck, tone: "mint" as const, iconCls: "bg-[#D0F3E5] text-[#065F46]" },
  { value: "Hybrid", label: "Care Delivery", sub: "In-clinic, video & audio", icon: HeartHandshake, tone: "ivory" as const, iconCls: "bg-[#FFDBDF] text-[#9F1239]" },
];

const values = [
  {
    icon: Heart,
    title: "Empathy First",
    desc: "Designed around calm therapeutic relationships—never cold, cluttered enterprise forms.",
    tone: "rose" as const,
    iconBg: "bg-[#F4DCE6] text-[#98143F]",
  },
  {
    icon: Award,
    title: "Clinical Rigor",
    desc: "Structured for sensory integration, pediatric OT goals, and longitudinal outcome tracking.",
    tone: "lavender" as const,
    iconBg: "bg-[#EADCFF] text-[#5B21B6]",
  },
  {
    icon: Lock,
    title: "Privacy by Design",
    desc: "Private clinician notes stay strictly separate from shared client reflections and receipts.",
    tone: "mint" as const,
    iconBg: "bg-[#D0F3E5] text-[#065F46]",
  },
  {
    icon: Layers,
    title: "Effortless Clarity",
    desc: "Every appointment, homework exercise, and GST invoice lives in one unified timeline.",
    tone: "blue" as const,
    iconBg: "bg-[#D8EAFF] text-[#1E40AF]",
  },
];

const standards = [
  {
    title: "RCI & OT Clinical Workflows",
    badge: "Clinical Standard",
    image: "/images/modules/practice-management.jpg",
    icon: Stethoscope,
    tone: "rose" as const,
    desc: "Supports initial evaluations, recurring therapy blocks, post-session summaries, and caregiver homework.",
    points: ["Sensory & fine-motor goals", "Private vs. shared clinical notes", "7-step connected care journey"],
  },
  {
    title: "DPDPA 2023 Data Governance",
    badge: "Privacy & Trust",
    image: "/images/modules/patient-records.jpg",
    icon: FileLock2,
    tone: "mint" as const,
    desc: "Bilateral consent logging, tokenized no-signup session entry, expiring signed URLs, and instant data export.",
    points: ["Zero-recording default rooms", "Expiring signed document URLs", "One-click client data export"],
  },
  {
    title: "Automated GST & Clinic Finance",
    badge: "Clinic Operations",
    image: "/images/modules/billing.jpg",
    icon: ShieldCheck,
    tone: "lavender" as const,
    desc: "Sequential tax invoice series, CGST/SGST splits, and instant UPI receipts without manual spreadsheets.",
    points: ["Instant UPI & card checkout", "CGST/SGST tax invoice PDFs", "7d / 30d / 90d revenue exports"],
  },
];

export function AboutPageClient() {
  const [shiftMode, setShiftMode] = useState<"with" | "before">("with");

  return (
    <PublicShell>
      {/* SECTION 1: EDITORIAL HERO WITH FULL-BLEED VISUAL */}
      <section className="relative overflow-hidden border-b border-[#EDE4E8] pt-14 pb-24 sm:pt-20 sm:pb-28">
        <img
          src="/images/modules/Sunlit%20Occupational%20Therapy%20Shelf%20Scene.png"
          alt="Sunlit occupational therapy clinic room"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFF9F7]/75 via-[#FFF9F7]/35 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="rounded-3xl border border-white/80 bg-[#FFF9F7]/85 p-7 shadow-[0_18px_45px_-12px_rgba(113,16,47,0.2)] backdrop-blur-md sm:p-9"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EBC3D3] bg-[#FDECF1] px-3.5 py-1 text-xs font-extrabold text-[#98143F]">
                <Sparkles className="size-3.5" /> About TheraFlow
              </span>
              <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#1F191D] sm:text-5xl lg:leading-[1.08]">
                Built with Clinicians,{" "}
                <span className="italic text-[#98143F]">for Compassionate Care</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A4348]">
                TheraFlow was created to remove administrative friction from occupational therapy and multidisciplinary clinics—giving therapists back their time for meaningful human connection.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/book-demo" className="group">
                  <Button
                    size="lg"
                    className="rounded-full px-7 transition-transform group-hover:scale-[1.03]"
                    iconRight={<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />}
                  >
                    Book a Demo
                  </Button>
                </Link>
                <Link href="/services" className="group">
                  <Button size="lg" variant="outline" className="rounded-full px-7 bg-white group-hover:bg-[#FDECF1]">
                    Explore Solutions
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Floating Trust Card on Right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease }}
              className="hidden lg:block"
            >
              <Card
                variant="rose"
                className="group p-6 shadow-pop border-white/90 bg-white/90 backdrop-blur-md space-y-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#98143F]/45 hover:bg-gradient-to-br hover:from-[#FDF1F5] hover:via-[#F4DCE6] hover:to-[#EADCFF] hover:shadow-[0_20px_50px_-8px_rgba(152,20,63,0.35),0_0_28px_rgba(152,20,63,0.22)]"
              >
                <div className="flex items-center justify-between border-b border-[#EBC3D3]/60 pb-3 transition-colors group-hover:border-[#98143F]/30">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#98143F]">Why Clinics Trust Us</span>
                  <span className="rounded-full bg-[#D0F3E5] px-2.5 py-0.5 text-[10px] font-bold text-[#065F46] transition-all duration-300 group-hover:bg-[#065F46] group-hover:text-white group-hover:shadow-[0_0_12px_rgba(6,95,70,0.4)]">
                    Verified
                  </span>
                </div>
                <div className="space-y-2.5 text-xs font-semibold text-[#1F191D]">
                  {[
                    "Purpose-built for Occupational & Pediatric Therapy",
                    "All 3 portals synchronized in real time",
                    "DPDPA 2023 consent & GST billing native",
                  ].map((pt) => (
                    <div
                      key={pt}
                      className="flex items-center gap-2 rounded-xl bg-[#FFF9F7] px-3 py-2 border border-[#EDE4E8] transition-all duration-200 hover:translate-x-1 hover:border-[#98143F]/40 hover:bg-white hover:shadow-[0_4px_16px_rgba(152,20,63,0.14)]"
                    >
                      <CheckCircle2 className="size-4 text-[#065F46] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4 Impact Stat Cards overlapping bottom border of Hero (half inside, half outside) */}
      <div className="relative z-20 mx-auto -mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid gap-x-4 gap-y-8 pt-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={item}>
              <Card
                variant={s.tone}
                className="group relative h-full overflow-visible px-5 pb-5 pt-7 shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-[#98143F]/50 hover:bg-gradient-to-br hover:from-[#FDF1F5] hover:via-[#F4DCE6] hover:to-[#EADCFF] hover:shadow-[0_20px_44px_-8px_rgba(152,20,63,0.32),0_0_26px_rgba(152,20,63,0.2)] cursor-default"
              >
                <div
                  className={`absolute -top-5 left-4 z-10 grid size-10 place-items-center rounded-xl border border-white shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[#98143F] group-hover:bg-[#98143F] group-hover:text-white group-hover:shadow-[0_0_18px_rgba(152,20,63,0.5)] ${s.iconCls}`}
                >
                  <s.icon className="size-4.5" />
                </div>
                <span className="absolute -top-3.5 left-[4rem] z-10 rounded-full border border-[#EBC3D3] bg-white px-3 py-0.5 text-[11px] font-extrabold text-[#1F191D] shadow-xs transition-all duration-300 group-hover:border-[#71102F] group-hover:bg-[#71102F] group-hover:text-white group-hover:shadow-md">
                  {s.label}
                </span>
                <div className="font-serif text-3xl font-bold text-[#98143F] transition-colors group-hover:text-[#71102F]">{s.value}</div>
                <div className="mt-1 text-xs text-[#575056] transition-colors group-hover:text-[#1F191D]">{s.sub}</div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* SECTION 2: OUR STORY + INTERACTIVE BEFORE/AFTER & PHOTO COLLAGE */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div className="space-y-5">
            <span className="inline-block rounded-full border border-[#DAC2FF] bg-[#F3EAFF] px-3.5 py-1 text-xs font-extrabold text-[#5B21B6]">
              Our Story & Philosophy
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1F191D] sm:text-4xl">
              Why We Reimagined Therapy Software from the Ground Up
            </h2>
            <p className="text-sm leading-relaxed text-[#575056]">
              Most clinics juggle five disconnected tools: one calendar app, a separate video link generator, paper or scattered PDF notes, manual WhatsApp reminders, and spreadsheets for GST invoices.
            </p>

            {/* Interactive Before vs. With TheraFlow Toggle */}
            <div className="pt-2">
              <div className="inline-flex rounded-full border border-[#EBC3D3] bg-[#FFF3EF] p-1 mb-4">
                <button
                  type="button"
                  onClick={() => setShiftMode("with")}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-extrabold transition-all",
                    shiftMode === "with" ? "bg-[#98143F] text-white shadow-xs" : "text-[#6E686F]"
                  )}
                >
                  With TheraFlow
                </button>
                <button
                  type="button"
                  onClick={() => setShiftMode("before")}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-extrabold transition-all",
                    shiftMode === "before" ? "bg-[#71102F] text-white shadow-xs" : "text-[#6E686F]"
                  )}
                >
                  Before TheraFlow
                </button>
              </div>

              {shiftMode === "with" ? (
                <Card
                  variant="mint"
                  className="group p-5 border-[#B5E9D5] transition-all duration-300 hover:-translate-y-1 hover:border-[#0D7A55]/50 hover:bg-gradient-to-br hover:from-[#D0F3E5] hover:via-[#E6FAF2] hover:to-white hover:shadow-[0_18px_42px_-8px_rgba(13,122,85,0.3),0_0_24px_rgba(13,122,85,0.18)]"
                >
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#065F46]">
                    One Calm, Synchronized Workspace
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs font-semibold text-[#1F191D]">
                    {[
                      "Automated WhatsApp & email reminders + 1-click telehealth room",
                      "DPDPA 2023 consent verified before every consultation",
                      "Instant UPI collection & GST tax invoice PDFs",
                    ].map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2 rounded-lg px-2 py-1 -mx-2 transition-all duration-200 hover:bg-white/85 hover:translate-x-1 hover:shadow-xs"
                      >
                        <CheckCircle2 className="size-4 text-[#065F46] shrink-0" /> {pt}
                      </li>
                    ))}
                  </ul>
                </Card>
              ) : (
                <Card
                  variant="coral"
                  className="group p-5 border-[#F8C3CB] transition-all duration-300 hover:-translate-y-1 hover:border-[#98143F]/45 hover:bg-gradient-to-br hover:from-[#FFDBDF] hover:to-[#FFF2F3] hover:shadow-[0_18px_42px_-8px_rgba(152,20,63,0.28),0_0_24px_rgba(152,20,63,0.18)]"
                >
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#9F1239]">
                    Scattered Tools &amp; Late-Night Admin
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A4348] group-hover:text-[#1F191D] transition-colors">
                    Fragmented WhatsApp threads, forgotten paper worksheets, missed appointments without reminders, and manual spreadsheet reconciliation for monthly GST invoices.
                  </p>
                </Card>
              )}
            </div>
          </div>

          {/* Right Editorial Photo Collage */}
          <div className="relative grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-6">
              <div className="overflow-hidden rounded-3xl border border-[#EBC3D3] shadow-card group">
                <img
                  src="/images/modules/occupational-therapy.jpg"
                  alt="Occupational therapy play blocks activity"
                  loading="lazy"
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <Card variant="rose" className="p-4 text-center">
                <div className="font-serif text-2xl font-bold text-[#98143F]">2x</div>
                <div className="text-[11px] font-bold text-[#4A4348]">Care Plan Completion</div>
              </Card>
            </div>
            <div className="space-y-4">
              <Card variant="lavender" className="p-4 text-center">
                <div className="font-serif text-2xl font-bold text-[#5B21B6]">-42%</div>
                <div className="text-[11px] font-bold text-[#4A4348]">Fewer Missed Sessions</div>
              </Card>
              <div className="overflow-hidden rounded-3xl border border-[#DAC2FF] shadow-card group">
                <img
                  src="/images/modules/therapist-management.jpg"
                  alt="Clinician consulting with patient"
                  loading="lazy"
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 3: MISSION, VISION & 4 CORE VALUES (With Elegant Lotus Backdrop) */}
      <section className="relative overflow-hidden border-y border-[#EDE4E8] py-16 sm:py-20">
        <img
          src="/images/modules/Elegant%20Burgundy%20Wave%20and%20Lotus%20Background.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="grid gap-6 md:grid-cols-2">
            <Card
              variant="rose"
              className="group p-7 bg-[#FDF1F5]/95 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-white hover:bg-gradient-to-br hover:from-white hover:via-[#FDF1F5] hover:to-[#F4DCE6] hover:shadow-[0_22px_50px_-8px_rgba(255,255,255,0.45),0_0_36px_rgba(244,220,230,0.45)] cursor-default"
            >
              <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-white text-[#98143F] border border-[#EBC3D3] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#98143F] group-hover:text-white group-hover:border-[#98143F] group-hover:shadow-[0_0_20px_rgba(152,20,63,0.5)]">
                <Target className="size-5" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#1F191D] group-hover:text-[#98143F] transition-colors">
                Our Mission
              </h2>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#4A4348] group-hover:text-[#1F191D] transition-colors">
                To empower occupational therapy practices of every size with calm, intuitive, and DPDPA-compliant technology that unites scheduling, clinical documentation, homework care plans, and billing in one place.
              </p>
            </Card>

            <Card
              variant="lavender"
              className="group p-7 bg-[#F3EAFF]/95 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-white hover:bg-gradient-to-br hover:from-white hover:via-[#F3EAFF] hover:to-[#EADCFF] hover:shadow-[0_22px_50px_-8px_rgba(255,255,255,0.45),0_0_36px_rgba(234,220,255,0.45)] cursor-default"
            >
              <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-white text-[#5B21B6] border border-[#DAC2FF] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#5B21B6] group-hover:text-white group-hover:border-[#5B21B6] group-hover:shadow-[0_0_20px_rgba(91,33,182,0.45)]">
                <HeartHandshake className="size-5" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#1F191D] group-hover:text-[#5B21B6] transition-colors">
                Our Vision
              </h2>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#4A4348] group-hover:text-[#1F191D] transition-colors">
                A world where every therapist spends zero late nights fighting spreadsheets, and every family feels supported between sessions with clear, trackable milestones.
              </p>
            </Card>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-12 grid gap-x-4 gap-y-8 pt-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map((v) => (
              <motion.div key={v.title} variants={item}>
                <Card
                  variant={v.tone}
                  className="group relative h-full overflow-visible px-5 pb-5 pt-8 transition-all duration-300 hover:-translate-y-2 hover:border-white hover:bg-gradient-to-br hover:from-white hover:via-[#FDF1F5] hover:to-[#F4DCE6] hover:shadow-[0_18px_42px_-8px_rgba(255,255,255,0.45),0_0_28px_rgba(244,220,230,0.4)] cursor-default"
                >
                  <div
                    className={`absolute -top-5 left-5 z-10 grid size-10 place-items-center rounded-xl border border-white shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[#98143F] group-hover:bg-[#98143F] group-hover:text-white group-hover:shadow-[0_0_18px_rgba(152,20,63,0.5)] ${v.iconBg}`}
                  >
                    <v.icon className="size-5" />
                  </div>
                  <h3 className="text-sm font-extrabold text-[#1F191D] group-hover:text-[#98143F] transition-colors">
                    {v.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#575056] group-hover:text-[#1F191D] transition-colors">
                    {v.desc}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: CLINICAL STANDARDS & QUALIFICATIONS (HD Photo Cards with Overlapping Border Badges) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-block rounded-full border border-[#B5E9D5] bg-[#E6FAF2] px-3.5 py-1 text-xs font-extrabold text-[#065F46]">
            Qualifications &amp; Standards
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#1F191D]">
            Engineered Around Real Clinical Standards
          </h2>
        </motion.div>

        <div className="grid gap-x-6 gap-y-10 pt-4 md:grid-cols-3">
          {standards.map((st) => (
            <Card
              key={st.title}
              variant={st.tone}
              className="group relative overflow-visible transition-all duration-300 hover:-translate-y-1.5 hover:border-[#98143F]/45 hover:bg-gradient-to-br hover:from-[#FDF1F5] hover:via-[#F4DCE6] hover:to-[#EADCFF] hover:shadow-card-hover flex flex-col justify-between"
            >
              <div className="absolute -top-5 left-4 z-20 grid size-10 place-items-center rounded-xl border border-[#EBC3D3] bg-white text-[#98143F] shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[#98143F] group-hover:bg-[#98143F] group-hover:text-white">
                <st.icon className="size-5" />
              </div>
              <span className="absolute -top-3 right-4 z-20 rounded-full border border-[#EBC3D3] bg-white px-3 py-0.5 text-[10px] font-extrabold text-[#71102F] shadow-sm transition-all duration-300 group-hover:border-[#71102F] group-hover:bg-[#71102F] group-hover:text-white">
                {st.badge}
              </span>

              <div>
                <div className="relative h-44 w-full overflow-hidden rounded-t-[17px] bg-[#F4DCE6]">
                  <img
                    src={st.image}
                    alt={st.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F191D]/30 via-transparent to-transparent transition-opacity duration-300 group-hover:from-[#71102F]/45" />
                </div>

                <div className="relative z-10 mx-4 -mt-5 rounded-xl border border-[#EBC3D3]/70 bg-white/95 px-3.5 py-2 text-center shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:border-[#71102F] group-hover:bg-gradient-to-r group-hover:from-[#98143F] group-hover:to-[#71102F] group-hover:shadow-md">
                  <h3 className="text-sm font-extrabold text-[#1F191D] transition-colors duration-300 group-hover:text-white">
                    {st.title}
                  </h3>
                </div>

                <div className="mx-3 mt-3 rounded-xl px-2.5 py-2 transition-colors duration-300 group-hover:bg-white/75">
                  <p className="text-xs leading-relaxed text-[#575056] transition-colors duration-300 group-hover:text-[#1F191D]">
                    {st.desc}
                  </p>
                </div>
              </div>

              <ul className="m-3 mt-2 rounded-xl border-t border-[#EDE4E8]/70 p-2.5 pt-3 space-y-1.5 text-[11px] font-semibold text-[#4A4348] transition-colors duration-300 group-hover:bg-white/75 group-hover:border-[#EBC3D3]">
                {st.points.map((pt) => (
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
      </section>

      {/* SECTION 5: CLINICAL ADVISORY QUOTE + BURGUNDY FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 space-y-10">
        <motion.div {...fadeUp}>
          <Card variant="ivory" className="p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2 max-w-2xl">
              <Quote className="size-6 text-[#98143F]" />
              <p className="font-serif text-lg sm:text-xl font-bold text-[#1F191D] leading-snug">
                “When clinicians aren’t buried under forms and billing spreadsheets, children and families receive calmer, more present care.”
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <UserAvatar name="Dr. Aisha Sharma" size={32} />
                <div>
                  <div className="text-xs font-extrabold text-[#1F191D]">Dr. Aisha Sharma</div>
                  <div className="text-[10px] text-[#6E686F]">Lead Pediatric Occupational Therapist &amp; Clinical Advisor</div>
                </div>
              </div>
            </div>
            <Link href="/features" className="shrink-0">
              <Button variant="outline" className="rounded-full bg-white" iconRight={<ArrowRight className="size-3.5" />}>
                Explore All Portals
              </Button>
            </Link>
          </Card>
        </motion.div>

        <motion.div
          {...fadeUp}
          className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#71102F] via-[#98143F] to-[#861237] px-6 py-10 text-white shadow-pop sm:px-12"
        >
          <Flower2 className="pointer-events-none absolute -right-6 -bottom-6 size-44 text-white/10 rotate-12" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold sm:text-3xl">Partner with TheraFlow for Your Practice</h2>
              <p className="mt-1.5 text-xs sm:text-sm text-white/85 max-w-xl">
                Schedule a personalized walkthrough or explore the live clinic, therapist, and client portals right away.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/book-demo">
                <Button size="lg" className="rounded-full bg-[#FFF9F7] text-[#71102F] hover:bg-white px-7" iconRight={<ArrowRight className="size-4" />}>
                  Book a Demo
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="ghost" className="rounded-full border border-white/30 text-white hover:bg-white/15 px-6">
                  Login to Portal
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </PublicShell>
  );
}
