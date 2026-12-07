"use client";
import { ArrowRight, Check, HelpCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PublicShell } from "@/components/marketing/public-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FAQS } from "@/data/marketing";
import { cn } from "@/lib/cn";

const plans = [
  {
    name: "Solo Practice",
    badge: "Independent OT",
    monthly: 1499,
    annual: 1199,
    desc: "Everything an individual occupational therapist needs to run hybrid care.",
    variant: "ivory" as const,
    features: ["1 Therapist + Unlimited Clients", "Video & Audio Consultation Room", "DPDPA Consent & Client Portal", "UPI Checkout & Payment Receipts"],
    cta: "Get Started",
    href: "/signup?role=therapist",
  },
  {
    name: "Growing Clinic",
    badge: "Most Popular",
    monthly: 3999,
    annual: 3199,
    desc: "Built for multi-therapist practices scaling bookings, billing, and outcomes.",
    variant: "rose" as const,
    popular: true,
    features: [
      "Up to 10 Therapists + Admin Portal",
      "Automated WhatsApp & Email Reminders",
      "GST Split Tax Invoices & Series",
      "Reports, Analytics & CSV Exports",
      "Homework Plans & Document Vault",
    ],
    cta: "Book a Demo",
    href: "/book-demo",
  },
  {
    name: "Enterprise Clinic",
    badge: "Multi-Location",
    monthly: 7999,
    annual: 6499,
    desc: "Custom permissions, dedicated onboarding, and multi-branch reporting.",
    variant: "lavender" as const,
    features: [
      "Unlimited Therapists & Staff Roles",
      "Custom Role-Permission Matrix",
      "Priority Onboarding & Data Migration",
      "Dedicated Account Manager & SLA",
    ],
    cta: "Contact Sales",
    href: "/contact",
  },
];

const comparison = [
  { feature: "Therapist & Client Portals", solo: "✓", clinic: "✓", ent: "✓" },
  { feature: "Clinic Owner Admin Portal", solo: "—", clinic: "✓", ent: "✓" },
  { feature: "Encrypted Video & Audio Sessions", solo: "✓", clinic: "✓", ent: "✓" },
  { feature: "DPDPA 2023 Consent & Audit Trail", solo: "✓", clinic: "✓", ent: "✓" },
  { feature: "GST Tax Invoices & UPI Payments", solo: "Receipts", clinic: "Full GST", ent: "Multi-GSTIN" },
  { feature: "Analytics & Revenue Reports", solo: "Basic", clinic: "Full + CSV", ent: "Custom" },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);
  const billingFaqs = FAQS.filter((f) => f.category === "Billing & Pricing" || f.category === "Setup");

  return (
    <PublicShell>
      <section className="relative overflow-hidden py-16 sm:py-20 border-b border-[#EDE4E8]">
        <img
          src="/images/modules/Misty%20Sunrise%20Mountain%20Path.png"
          alt="Misty sunrise mountain path background"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EBC3D3] bg-white/95 px-3.5 py-1 text-xs font-extrabold text-[#98143F] shadow-xs">
            <Sparkles className="size-3.5" /> Transparent Pricing
          </span>
          <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#1F191D] sm:text-5xl">
            Simple Plans That <span className="italic text-[#98143F]">Grow With Your Clinic</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl rounded-2xl border border-white/80 bg-[#FFF9F7]/85 px-4 py-2 text-xs sm:text-sm font-medium text-[#1F191D] shadow-xs backdrop-blur-sm">
            No hidden setup fees. Switch plans anytime or request a custom walkthrough for multi-center clinics.
          </p>

          <div className="mt-6 inline-flex items-center gap-1 rounded-full border border-[#EBC3D3] bg-white p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-bold transition-colors",
                !annual ? "bg-[#98143F] text-white" : "text-[#6E686F]"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-bold transition-colors",
                annual ? "bg-[#98143F] text-white" : "text-[#6E686F]"
              )}
            >
              Annual <span className="ml-1 text-[10px] opacity-85">(Save 20%)</span>
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <Card
              key={p.name}
              variant={p.variant}
              className={cn("p-7 flex flex-col justify-between", p.popular && "ring-2 ring-[#98143F]")}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-black text-[#1F191D]">{p.name}</h2>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-[#98143F] border border-[#EBC3D3]">
                    {p.badge}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#6E686F]">{p.desc}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-3xl font-black text-[#71102F]">
                    ₹{(annual ? p.annual : p.monthly).toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-[#6E686F]">/ month</span>
                </div>
                <ul className="mt-6 space-y-2.5 text-xs text-[#4A4348]">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 font-medium">
                      <Check className="size-4 text-[#065F46] shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href={p.href} className="mt-7 block">
                <Button
                  className="w-full rounded-full"
                  variant={p.popular ? "primary" : "outline"}
                  iconRight={<ArrowRight className="size-3.5" />}
                >
                  {p.cta}
                </Button>
              </Link>
            </Card>
          ))}
        </div>

      </section>

      {/* Feature Comparison with footer bg.png */}
      <section className="relative overflow-hidden border-y border-[#EDE4E8] py-14 sm:py-16">
        <img
          src="/images/modules/footer%20bg.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Card hover={false} className="overflow-hidden border-white/85 bg-white/92 backdrop-blur-md shadow-pop">
            <div className="border-b border-[#EDE4E8] bg-gradient-to-r from-[#FDF1F5] via-[#FFF3EF] to-[#F3EAFF] px-6 py-4">
              <h2 className="font-serif text-lg font-bold text-[#1F191D]">Feature Comparison</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[#EDE4E8] text-left text-[11px] font-extrabold uppercase text-[#6E686F]">
                    <th className="px-6 py-3.5">Capability</th>
                    <th className="px-6 py-3.5">Solo Practice</th>
                    <th className="px-6 py-3.5 text-[#98143F]">Growing Clinic</th>
                    <th className="px-6 py-3.5">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4ECF0]">
                  {comparison.map((row) => (
                    <tr key={row.feature} className="transition-colors hover:bg-[#FDF1F5]/70">
                      <td className="px-6 py-3.5 font-bold text-[#1F191D]">{row.feature}</td>
                      <td className="px-6 py-3.5 text-[#6E686F]">{row.solo}</td>
                      <td className="px-6 py-3.5 font-bold text-[#98143F]">{row.clinic}</td>
                      <td className="px-6 py-3.5 text-[#6E686F]">{row.ent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* Plan FAQs with Gradient Backgrounds */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-bold text-[#1F191D] mb-5 flex items-center gap-2">
          <HelpCircle className="size-5 text-[#98143F]" /> Billing &amp; Setup FAQs
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {billingFaqs.map((f) => (
            <Card
              key={f.q}
              variant="burgundy"
              className="group relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_-8px_rgba(152,20,63,0.45),0_0_26px_rgba(152,20,63,0.3)] cursor-default"
            >
              <h3 className="text-sm font-extrabold text-white">
                {f.q}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/85">
                {f.a}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
