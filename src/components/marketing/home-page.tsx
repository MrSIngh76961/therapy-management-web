"use client";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Building2,
  CalendarClock,
  Check,
  CreditCard,
  Flower2,
  Heart,
  HeartHandshake,
  Lock,
  Monitor,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  UserCheck,
  Users,
  Video,
} from "lucide-react";
import Link from "next/link";
import { Fragment, useState } from "react";
import { DashboardMockup } from "@/components/marketing/dashboard-mockup";
import { PublicShell } from "@/components/marketing/public-shell";
import { StepsTherapyVisual } from "@/components/marketing/therapy-visuals";
import { Button } from "@/components/ui/button";
import { Avatar, Card } from "@/components/ui/card";
import { TESTIMONIALS } from "@/data/marketing";

const ease = [0.22, 1, 0.36, 1] as const;

const sectionFade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease },
};

const gridContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const gridItem = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } },
};

const benefits = [
  {
    icon: Users,
    title: "Manage Your Clinic",
    desc: "Appointments, therapists, clients and more in one calm workspace.",
    tone: "rose" as const,
    iconCls: "bg-[#F4DCE6] text-[#98143F]",
  },
  {
    icon: CalendarClock,
    title: "Support Client Progress",
    desc: "Track goals, clinical sessions and measurable outcomes effortlessly.",
    tone: "lavender" as const,
    iconCls: "bg-[#EADCFF] text-[#5B21B6]",
  },
  {
    icon: ShieldCheck,
    title: "Stay Compliant & Secure",
    desc: "Built with DPDPA 2023 consent, privacy and data protection in mind.",
    tone: "mint" as const,
    iconCls: "bg-[#D0F3E5] text-[#065F46]",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Practice",
    desc: "Streamline daily operations and improve clinic utilization.",
    tone: "ivory" as const,
    iconCls: "bg-[#FFDBDF] text-[#9F1239]",
  },
];

const keyFeatures = [
  {
    icon: CalendarClock,
    title: "Appointment Management",
    desc: "Schedule, reschedule and manage sessions effortlessly.",
    variant: "rose" as const,
    iconBg: "bg-[#F4DCE6] text-[#98143F]",
  },
  {
    icon: Users,
    title: "Client Records",
    desc: "Secure, centralized client profiles, notes and documents.",
    variant: "lavender" as const,
    iconBg: "bg-[#EADCFF] text-[#5B21B6]",
  },
  {
    icon: UserCheck,
    title: "Therapist Workspace",
    desc: "Tools for assessments, care plans, homework and progress.",
    variant: "ivory" as const,
    iconBg: "bg-[#F4DCE6] text-[#71102F]",
  },
  {
    icon: CreditCard,
    title: "Billing & Payments",
    desc: "Invoices, UPI payments and financial reports in one place.",
    variant: "mint" as const,
    iconBg: "bg-[#D0F3E5] text-[#065F46]",
  },
  {
    icon: BarChart3,
    title: "Reports & Insights",
    desc: "Track outcomes, measure progress and make informed decisions.",
    variant: "blue" as const,
    iconBg: "bg-[#D8EAFF] text-[#1E40AF]",
  },
  {
    icon: Lock,
    title: "Secure & Compliant",
    desc: "Built with privacy, security and DPDPA 2023 best practices.",
    variant: "coral" as const,
    iconBg: "bg-[#FFDBDF] text-[#9F1239]",
  },
];

const audiences = [
  {
    icon: Building2,
    title: "Clinic Owners & Admins",
    desc: "Oversee therapists, service catalogs, GST billing, staff permissions, and multi-channel clinic analytics.",
    href: "/login?role=admin",
    cta: "Explore Admin Portal",
    variant: "rose" as const,
  },
  {
    icon: HeartHandshake,
    title: "Occupational Therapists",
    desc: "Run encrypted telehealth sessions, capture AI-assisted notes, assign home exercises, and track client milestones.",
    href: "/login?role=therapist",
    cta: "Explore Therapist Portal",
    variant: "lavender" as const,
  },
  {
    icon: Heart,
    title: "Clients & Families",
    desc: "Book appointments, join sessions via one-tap links, complete care exercises, and download receipts anytime.",
    href: "/login?role=client",
    cta: "Explore Client Portal",
    variant: "mint" as const,
  },
];

const steps = [
  {
    num: "1",
    icon: Monitor,
    title: "Create Your Clinic",
    desc: "Set up your practice in minutes.",
  },
  {
    num: "2",
    icon: Users,
    title: "Add Your Team & Clients",
    desc: "Invite therapists and manage client profiles.",
  },
  {
    num: "3",
    icon: Rocket,
    title: "Start Managing & Growing",
    desc: "Run your practice, deliver care and track outcomes — all in one place.",
  },
];

function BotanicalLeaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 180" className={className} aria-hidden="true">
      <path
        d="M60 175 C58 125 32 95 10 62 C36 66 54 90 60 120 C65 82 88 45 112 22 C104 65 82 104 64 140 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function HomePageClient() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <PublicShell>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#FFF9F7] pt-12 pb-24 sm:pt-16 sm:pb-32 min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Full-bleed HD Hero Background Image */}
        <img
          src="/images/modules/home%20hero.png"
          alt="Occupational therapist guiding a child in a sunlit therapy room"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right sm:object-center"
        />
        {/* Very light left-edge readability tint on mobile only; keeps HD therapy visual vivid */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFF9F7]/65 via-[#FFF9F7]/20 to-transparent lg:from-[#FFF9F7]/30 lg:via-transparent lg:to-transparent" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.08fr_1fr] lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            className="max-w-xl space-y-6"
          >
            <motion.div
              whileHover={{ scale: 1.04, y: -1 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#EBC3D3] bg-[#FDECF1]/95 px-3.5 py-1.5 text-xs font-bold text-[#98143F] shadow-xs cursor-default transition-colors hover:border-[#98143F]/40 hover:bg-[#F4DCE6]"
            >
              <Heart className="size-3.5 fill-[#98143F]" />
              For Occupational Therapy Clinics
            </motion.div>

            <h1 className="font-serif text-4xl font-bold tracking-tight text-[#1F191D] sm:text-5xl lg:text-[54px] lg:leading-[1.08] cursor-default">
              <span className="transition-colors duration-200 hover:text-[#71102F]">
                Therapy Care, Practice Management
              </span>{" "}
              <span className="block italic font-bold text-[#98143F] transition-colors duration-200 hover:text-[#71102F]">
                All in One Place
              </span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[#4A4348] transition-colors duration-200 hover:text-[#1F191D]">
              A secure, easy-to-use platform for occupational therapists and clinics to manage clients, sessions, documentation, billing and more — so you can focus on better outcomes.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link href="/book-demo" className="group">
                <Button
                  size="lg"
                  className="rounded-full px-7 transition-all duration-200 group-hover:scale-[1.03] group-hover:shadow-[0_10px_28px_-4px_rgba(152,20,63,0.5)]"
                  iconRight={<ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />}
                >
                  Book a Demo
                </Button>
              </Link>
              <Link href="/features" className="group">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-7 bg-white/95 transition-all duration-200 group-hover:scale-[1.03] group-hover:bg-[#FDECF1] group-hover:border-[#98143F]/50"
                  icon={<Play className="size-3.5 fill-[#98143F] text-[#98143F] transition-transform duration-200 group-hover:scale-110" />}
                >
                  Explore Features
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-bold text-[#4A4348]">
              {["Clinic Management", "Client Care", "Secure & Compliant"].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 -ml-2.5 transition-all duration-200 hover:bg-[#FDECF1] hover:text-[#98143F] hover:-translate-y-0.5 cursor-default"
                >
                  <Check className="size-4 text-[#98143F]" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right column: keeps therapist & child visible with the 2 animated floating badges */}
          <div className="relative hidden lg:block min-h-[380px]">
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.06 }}
              className="flex items-center gap-2.5 rounded-2xl border border-[#B5E9D5] bg-white/95 backdrop-blur-sm px-4 py-2.5 shadow-card absolute top-2 right-0 cursor-default"
            >
              <div className="grid size-8 place-items-center rounded-xl bg-[#D0F3E5] text-[#065F46]">
                <ShieldCheck className="size-4.5" />
              </div>
              <div>
                <div className="text-[11px] font-extrabold text-[#1F191D]">Secure &amp; Encrypted</div>
                <div className="text-[9.5px] text-[#6E686F]">DPDPA 2023 Compliant</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.06 }}
              className="flex items-center gap-2.5 rounded-2xl border border-[#EBC3D3] bg-white/95 backdrop-blur-sm px-4 py-2.5 shadow-card absolute bottom-4 left-4 cursor-default"
            >
              <div className="grid size-8 place-items-center rounded-xl bg-[#F4DCE6] text-[#98143F]">
                <Video className="size-4.5" />
              </div>
              <div>
                <div className="text-[11px] font-extrabold text-[#1F191D]">Hybrid Telehealth</div>
                <div className="text-[9.5px] text-[#6E686F]">In-clinic, Video &amp; Audio</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. KEY BENEFITS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <motion.div
          variants={gridContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-x-4 gap-y-8 pt-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {benefits.map((b) => (
            <motion.div key={b.title} variants={gridItem}>
              <Card
                variant={b.tone}
                className="group relative h-full overflow-visible px-5 pb-5 pt-7 hover:-translate-y-1.5 hover:border-[#98143F]/30 hover:shadow-[0_14px_30px_-8px_rgba(113,16,47,0.16)] cursor-default"
              >
                <div
                  className={`absolute -top-5 left-4 z-10 grid size-11 place-items-center rounded-2xl border border-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${b.iconCls}`}
                >
                  <b.icon className="size-5" />
                </div>
                <h2 className="absolute -top-3.5 left-[4.3rem] z-10 rounded-full border border-[#EBC3D3] bg-white px-3 py-0.5 text-xs font-extrabold text-[#1F191D] shadow-xs transition-colors group-hover:border-[#98143F]/40 group-hover:text-[#98143F]">
                  {b.title}
                </h2>
                <p className="text-xs leading-relaxed text-[#6E686F] transition-colors group-hover:text-[#3F393D]">
                  {b.desc}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. PURPOSE-BUILT FOR OCCUPATIONAL THERAPY + DASHBOARD PREVIEW */}
      <section className="relative overflow-hidden bg-[#FFF9F7] py-16 sm:py-22 border-y border-[#EDE4E8]">
        {/* Sunlit Occupational Therapy Shelf Scene Background */}
        <img
          src="/images/modules/Sunlit%20Occupational%20Therapy%20Shelf%20Scene.png"
          alt="Sunlit occupational therapy clinic environment"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFF9F7]/50 via-transparent to-transparent lg:from-[#FFF9F7]/25 lg:via-transparent lg:to-transparent" />
        <motion.div
          {...sectionFade}
          className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.2fr] lg:px-8"
        >
          <div className="space-y-5">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#EBC3D3] bg-white px-3.5 py-1 text-xs font-bold text-[#98143F] shadow-xs cursor-default"
            >
              <Sparkles className="size-3.5" />
              A Complete Solution
            </motion.div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1F191D] sm:text-4xl transition-colors duration-200 hover:text-[#71102F] cursor-default">
              Purpose-Built for Occupational Therapy
            </h2>
            <p className="text-sm leading-relaxed text-[#575056] transition-colors hover:text-[#1F191D]">
              TheraFlow combines clinical care and practice management in one powerful platform, designed for occupational therapists, multi-therapy clinics and growing practices.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="#how-it-works" className="group">
                <Button
                  size="lg"
                  className="rounded-full px-6 transition-all duration-200 group-hover:scale-[1.03]"
                  iconRight={<ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />}
                >
                  See How It Works
                </Button>
              </Link>
              <Link href="/services" className="group">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-6 bg-white transition-all duration-200 group-hover:scale-[1.03] group-hover:bg-[#FDECF1]"
                >
                  View Solutions
                </Button>
              </Link>
            </div>
          </div>

          <DashboardMockup />
        </motion.div>
      </section>

      {/* 4. KEY FEATURES (6-Column Row on Desktop matching PNG) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <motion.div {...sectionFade} className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#EBC3D3] bg-[#FDECF1] px-3.5 py-1 text-xs font-extrabold text-[#98143F] transition-transform hover:scale-105 cursor-default">
            Key Features
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#1F191D] sm:text-4xl">
            Everything You Need to Run a Modern Therapy Practice
          </h2>
          <p className="mt-2.5 text-sm text-[#6E686F]">
            From effortless scheduling to encrypted clinical notes and GST-compliant billing.
          </p>
        </motion.div>

        <motion.div
          variants={gridContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid gap-x-4 gap-y-9 pt-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
        >
          {keyFeatures.map((f) => (
            <motion.div key={f.title} variants={gridItem}>
              <Card
                variant={f.variant}
                className="group relative h-full overflow-visible px-4 pb-5 pt-9 text-center hover:-translate-y-1.5 hover:border-[#98143F]/30 hover:shadow-[0_16px_34px_-10px_rgba(113,16,47,0.16)] cursor-default"
              >
                <div
                  className={`absolute -top-6 left-1/2 -translate-x-1/2 z-10 grid size-12 place-items-center rounded-2xl border border-white ${f.iconBg} shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-md`}
                >
                  <f.icon className="size-5" />
                </div>
                <h3 className="text-sm font-extrabold text-[#1F191D] transition-colors group-hover:text-[#98143F]">
                  {f.title}
                </h3>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#6E686F] transition-colors group-hover:text-[#3F393D]">
                  {f.desc}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 5. HOW IT WORKS (With Connecting Step Arrows & Misty Sunrise Mountain Path BG) */}
      <section id="how-it-works" className="relative overflow-hidden border-y border-[#EDE4E8] py-16 sm:py-22">
        <img
          src="/images/modules/Misty%20Sunrise%20Mountain%20Path.png"
          alt="Misty sunrise mountain path representing step-by-step clinic growth"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        <motion.div {...sectionFade} className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.25fr] lg:px-8">
          <StepsTherapyVisual />

          <div className="space-y-6">
            <div>
              <span className="inline-block rounded-full border border-[#EBC3D3] bg-[#FDECF1] px-3.5 py-1 text-xs font-extrabold text-[#98143F] transition-transform hover:scale-105 cursor-default">
                How It Works
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#1F191D] sm:text-4xl">
                Get Started in 3 Simple Steps
              </h2>
            </div>

            <motion.div
              variants={gridContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col gap-3 sm:flex-row sm:items-stretch"
            >
              {steps.map((s, idx) => (
                <Fragment key={s.num}>
                  <motion.div variants={gridItem} className="flex-1">
                    <Card
                      variant="ivory"
                      className="group h-full p-4 hover:-translate-y-1.5 hover:border-[#98143F]/35 hover:bg-gradient-to-br hover:from-[#FFF8F5] hover:to-[#FDECF1] hover:shadow-card-hover cursor-default"
                    >
                      <div className="flex items-center gap-2.5 mb-3">
                        <span className="grid size-7 place-items-center rounded-full bg-[#98143F] text-xs font-black text-white transition-transform duration-200 group-hover:scale-110">
                          {s.num}
                        </span>
                        <s.icon className="size-5 text-[#98143F] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6" />
                      </div>
                      <h3 className="text-sm font-extrabold text-[#1F191D] transition-colors group-hover:text-[#98143F]">
                        {s.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#6E686F] transition-colors group-hover:text-[#3F393D]">
                        {s.desc}
                      </p>
                    </Card>
                  </motion.div>
                  {idx < steps.length - 1 && (
                    <div className="hidden sm:flex items-center justify-center text-[#98143F]/75" aria-hidden="true">
                      <ArrowRight className="size-5" />
                    </div>
                  )}
                </Fragment>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 6. THREE CONNECTED PORTALS */}
      <section className="bg-gradient-to-b from-[#FFF3EF] to-[#FFF9F7] border-b border-[#EDE4E8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...sectionFade} className="mx-auto max-w-2xl text-center mb-10">
            <span className="inline-block rounded-full border border-[#DAC2FF] bg-[#F3EAFF] px-3.5 py-1 text-xs font-extrabold text-[#5B21B6] transition-transform hover:scale-105 cursor-default">
              Three Connected Portals
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#1F191D]">
              Who Can Use TheraFlow?
            </h2>
          </motion.div>

          <motion.div
            variants={gridContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 md:grid-cols-3"
          >
            {audiences.map((a) => (
              <motion.div key={a.title} variants={gridItem}>
                <Card
                  variant={a.variant}
                  className="group h-full p-6 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#98143F]/35 hover:shadow-[0_16px_34px_-10px_rgba(113,16,47,0.16)]"
                >
                  <div>
                    <div className="mb-4 grid size-11 place-items-center rounded-2xl bg-white text-[#98143F] shadow-xs border border-[#EBC3D3] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <a.icon className="size-5" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#1F191D] transition-colors group-hover:text-[#98143F]">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#575056] transition-colors group-hover:text-[#1F191D]">
                      {a.desc}
                    </p>
                  </div>
                  <Link
                    href={a.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#98143F] hover:underline"
                  >
                    <span>{a.cta}</span>
                    <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                  </Link>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="relative overflow-hidden border-t border-[#EDE4E8] py-16 sm:py-20">
        <img
          src="/images/modules/Elegant%20Burgundy%20Wave%20and%20Lotus%20Background.png"
          alt="Elegant burgundy wave and lotus background"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <motion.div {...sectionFade} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.65fr] items-center">
            <div className="space-y-4 rounded-3xl border border-white/80 bg-[#FFF9F7]/88 p-6 shadow-[0_14px_38px_-10px_rgba(113,16,47,0.18)] backdrop-blur-md">
              <span className="inline-block rounded-full border border-[#EBC3D3] bg-[#FDECF1] px-3.5 py-1 text-xs font-extrabold text-[#98143F] cursor-default">
                Trusted by Therapy Professionals
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1F191D]">What Our Users Say</h2>
              <p className="text-xs leading-relaxed text-[#6E686F]">
                Clinics and occupational therapists rely on TheraFlow every day to keep care calm and organized.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() => setActiveTestimonial((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  className="grid size-9 place-items-center rounded-full border border-[#DECED5] bg-white text-[#71102F] hover:bg-[#98143F] hover:text-white hover:border-[#98143F] transition-colors"
                >
                  <ArrowLeft className="size-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => setActiveTestimonial((i) => (i + 1) % TESTIMONIALS.length)}
                  className="grid size-9 place-items-center rounded-full border border-[#DECED5] bg-white text-[#71102F] hover:bg-[#98143F] hover:text-white hover:border-[#98143F] transition-colors"
                >
                  <ArrowRight className="size-4" />
                </motion.button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {TESTIMONIALS.map((t, idx) => (
                <motion.div key={t.name} whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
                  <Card
                    variant={idx === activeTestimonial ? "rose" : "default"}
                    onClick={() => setActiveTestimonial(idx)}
                    className="group h-full p-5 flex flex-col justify-between hover:border-[#98143F]/40 hover:shadow-card-hover cursor-pointer"
                  >
                    <div>
                      <div className="text-2xl font-serif text-[#98143F] leading-none transition-transform duration-200 group-hover:scale-110 inline-block">
                        “
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A4348] transition-colors group-hover:text-[#1F191D]">
                        {t.quote}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#EDE4E8]">
                      <div className="flex gap-0.5 mb-2">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="size-3.5 fill-amber-400 text-amber-400 transition-transform duration-200 group-hover:scale-110"
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Avatar name={t.name} size={30} className="transition-transform group-hover:scale-110" />
                        <div>
                          <div className="text-xs font-extrabold text-[#1F191D] group-hover:text-[#98143F] transition-colors">
                            {t.name}
                          </div>
                          <div className="text-[10px] text-[#6E686F]">{t.role}</div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 8. FINAL BOOK A DEMO CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.div
          {...sectionFade}
          whileHover={{ y: -3 }}
          className="group relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#71102F] via-[#98143F] to-[#861237] px-6 py-10 text-white shadow-[0_20px_50px_-12px_rgba(113,16,47,0.4)] transition-shadow duration-300 hover:shadow-[0_28px_60px_-12px_rgba(152,20,63,0.55)] sm:px-12"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-12 -bottom-12 size-64 rounded-full bg-white blur-2xl"
          />
          <Flower2 className="pointer-events-none absolute -right-6 -bottom-6 size-44 text-white/10 rotate-12" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl transition-transform duration-200 group-hover:translate-x-1">
                Ready to Simplify Your Therapy Practice?
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-white/85 max-w-xl">
                See how TheraFlow can help you deliver better care, stay organized and grow your clinic.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/book-demo" className="group/btn">
                <Button
                  size="lg"
                  className="rounded-full bg-[#FFF9F7] text-[#71102F] hover:bg-white shadow-md px-7 transition-all duration-200 group-hover/btn:scale-105"
                  iconRight={<ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1" />}
                >
                  Book a Demo
                </Button>
              </Link>
              <Link href="/login" className="group/btn2">
                <Button
                  size="lg"
                  variant="ghost"
                  className="rounded-full border border-white/30 text-white hover:bg-white/15 px-6 transition-all duration-200 group-hover/btn2:scale-105"
                >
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
