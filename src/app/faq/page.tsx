"use client";
import { ChevronDown, HelpCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PublicShell } from "@/components/marketing/public-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FAQS } from "@/data/marketing";
import { cn } from "@/lib/cn";

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <PublicShell>
      <section className="bg-gradient-to-b from-[#FDF1F5] to-[#FFF9F7] py-14 border-b border-[#EDE4E8]">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EBC3D3] bg-white px-3.5 py-1 text-xs font-extrabold text-[#98143F]">
            <HelpCircle className="size-3.5" /> Help & FAQ
          </span>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-[#1F191D]">Frequently Asked Questions</h1>
          <p className="mt-2 text-sm text-[#575056]">
            Answers about occupational therapy workflows, DPDPA security, billing, and onboarding.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-3">
        {FAQS.map((f, idx) => {
          const open = openIdx === idx;
          return (
            <Card key={f.q} hover={false} variant={open ? "rose" : "default"} className="overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIdx(open ? null : idx)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left"
                aria-expanded={open}
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#98143F]">{f.category}</span>
                  <div className="text-sm font-extrabold text-[#1F191D] mt-0.5">{f.q}</div>
                </div>
                <ChevronDown className={cn("size-4 shrink-0 text-[#98143F] transition-transform", open && "rotate-180")} />
              </button>
              {open && <div className="px-5 pb-5 text-xs leading-relaxed text-[#4A4348]">{f.a}</div>}
            </Card>
          );
        })}

        <div className="pt-8 text-center">
          <p className="text-xs text-[#6E686F] mb-3">Still have questions?</p>
          <Link href="/contact">
            <Button className="rounded-full px-7">Contact Our Team</Button>
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
