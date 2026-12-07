"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarCheck2, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { PublicShell } from "@/components/marketing/public-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/form";
import { useToast } from "@/components/ui/toast";

const schema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  clinic: z.string().min(2, "Enter your clinic or practice name"),
  size: z.string().min(1, "Select team size"),
  date: z.string().min(1, "Choose a preferred date"),
  notes: z.string().optional(),
});
type Values = z.infer<typeof schema>;

export default function BookDemoPage() {
  const { toast } = useToast();
  const [booked, setBooked] = useState<Values | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { size: "2-5" } });

  const onSubmit = async (v: Values) => {
    await new Promise((r) => setTimeout(r, 500));
    toast("Demo request confirmed!");
    setBooked(v);
  };

  return (
    <PublicShell>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.15fr] items-start">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EBC3D3] bg-[#FDECF1] px-3.5 py-1 text-xs font-extrabold text-[#98143F]">
              <Sparkles className="size-3.5" /> Personalized Walkthrough
            </span>
            <h1 className="text-4xl font-black tracking-tight text-[#1F191D]">
              Book a Live <span className="text-[#98143F]">TheraFlow Demo</span>
            </h1>
            <p className="text-sm leading-relaxed text-[#575056]">
              See how Clinic Owners, Occupational Therapists, and Clients work together in one calm, DPDPA-compliant platform.
            </p>
            <Card variant="rose" className="p-5 space-y-2.5 text-xs text-[#4A4348]">
              <div className="font-extrabold text-[#71102F]">What we cover in 20 minutes:</div>
              {[
                "Clinic scheduling, reminders & hybrid telehealth room",
                "Client care journey, homework & progress tracking",
                "Automated GST invoicing & UPI collections",
                "Migration & setup plan for your clinic",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="size-4 text-[#065F46] shrink-0" /> {item}
                </div>
              ))}
            </Card>
          </div>

          <Card hover={false} className="p-6 sm:p-8 shadow-card">
            {booked ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-3 grid size-14 place-items-center rounded-2xl bg-[#D0F3E5] text-[#065F46]">
                  <CalendarCheck2 className="size-7" />
                </div>
                <h2 className="text-xl font-black text-[#1F191D]">Demo Scheduled!</h2>
                <p className="mt-2 text-xs text-[#6E686F] max-w-sm mx-auto">
                  We&apos;ve sent a calendar invite for <b>{booked.date}</b> to <b>{booked.email}</b> for <b>{booked.clinic}</b>.
                </p>
                <div className="mt-6 flex justify-center gap-3">
                  <Link href="/login">
                    <Button className="rounded-full">Explore Demo Portal Now</Button>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <h2 className="text-lg font-black text-[#1F191D]">Request Your Demo</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Full Name" placeholder="Dr. Meera S." error={errors.name?.message} {...register("name")} />
                  <Input label="Work Email" type="email" placeholder="meera@clinic.in" error={errors.email?.message} {...register("email")} />
                </div>
                <Input label="Clinic / Practice Name" placeholder="BrightSteps OT Clinic" error={errors.clinic?.message} {...register("clinic")} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Select
                    label="Team Size"
                    options={[
                      { value: "solo", label: "Solo Therapist (1)" },
                      { value: "2-5", label: "Small Clinic (2–5)" },
                      { value: "6-20", label: "Growing Clinic (6–20)" },
                      { value: "20+", label: "Multi-Center (20+)" },
                    ]}
                    error={errors.size?.message}
                    {...register("size")}
                  />
                  <Input label="Preferred Date" type="date" error={errors.date?.message} {...register("date")} />
                </div>
                <Textarea label="Focus Areas (Optional)" rows={3} placeholder="Occupational therapy, pediatric scheduling, GST billing…" {...register("notes")} />
                <Button type="submit" size="lg" className="w-full rounded-full" loading={isSubmitting}>
                  Confirm Demo Request
                </Button>
              </form>
            )}
          </Card>
        </div>
      </section>
    </PublicShell>
  );
}
