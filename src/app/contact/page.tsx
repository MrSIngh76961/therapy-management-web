"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { PublicShell } from "@/components/marketing/public-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/form";
import { useToast } from "@/components/ui/toast";

const schema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional(),
  message: z.string().min(10, "Please share a few details (10+ characters)"),
});
type Values = z.infer<typeof schema>;

export default function ContactPage() {
  const { toast } = useToast();
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 500));
    toast("Inquiry received — our team will reply within 1 business day");
    setSent(true);
    reset();
  };

  return (
    <PublicShell>
      <section className="bg-gradient-to-b from-[#FDF1F5] to-[#FFF9F7] py-14 border-b border-[#EDE4E8]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-block rounded-full border border-[#EBC3D3] bg-white px-3.5 py-1 text-xs font-extrabold text-[#98143F]">
            Contact Us
          </span>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-[#1F191D]">Get in Touch with TheraFlow</h1>
          <p className="mt-2 text-sm text-[#575056]">
            Questions about onboarding, pricing, or DPDPA compliance? We&apos;d love to help.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.3fr]">
          <div className="space-y-4">
            <Card variant="rose" className="p-5 flex items-start gap-3.5">
              <div className="grid size-10 place-items-center rounded-xl bg-white text-[#98143F]">
                <Phone className="size-4.5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#1F191D]">Phone</div>
                <div className="mt-0.5 text-xs text-[#575056]">+91 80 4123 7890 (Mon–Sat, 9 AM – 7 PM IST)</div>
              </div>
            </Card>
            <Card variant="lavender" className="p-5 flex items-start gap-3.5">
              <div className="grid size-10 place-items-center rounded-xl bg-white text-[#5B21B6]">
                <Mail className="size-4.5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#1F191D]">Email</div>
                <div className="mt-0.5 text-xs text-[#575056]">hello@theraflow.in · support@theraflow.in</div>
              </div>
            </Card>
            <Card variant="mint" className="p-5 flex items-start gap-3.5">
              <div className="grid size-10 place-items-center rounded-xl bg-white text-[#065F46]">
                <MapPin className="size-4.5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#1F191D]">Office Address</div>
                <div className="mt-0.5 text-xs text-[#575056]">Indiranagar, 100 Feet Road, Bengaluru 560038, India</div>
              </div>
            </Card>
            <Card variant="ivory" className="p-5">
              <div className="text-xs font-extrabold text-[#1F191D]">Prefer a live walkthrough?</div>
              <p className="mt-1 text-xs text-[#6E686F]">Schedule a 20-minute guided product demo tailored to your clinic.</p>
              <Link href="/book-demo" className="mt-3 inline-block">
                <Button size="sm" className="rounded-full" iconRight={<ArrowRight className="size-3.5" />}>
                  Book a Demo
                </Button>
              </Link>
            </Card>
          </div>

          <Card hover={false} className="p-6 sm:p-8">
            {sent ? (
              <div className="py-10 text-center">
                <div className="mx-auto mb-3 grid size-14 place-items-center rounded-2xl bg-[#D0F3E5] text-[#065F46]">
                  <CheckCircle2 className="size-7" />
                </div>
                <h2 className="text-lg font-black text-[#1F191D]">Message Sent!</h2>
                <p className="mt-1.5 text-xs text-[#6E686F]">
                  Thank you for reaching out. Our onboarding team will email you shortly.
                </p>
                <Button className="mt-5" variant="outline" onClick={() => setSent(false)}>
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <h2 className="text-lg font-black text-[#1F191D]">Send Us a Message</h2>
                <Input label="Full Name" placeholder="Dr. Aisha Sharma" error={errors.name?.message} {...register("name")} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Work Email" type="email" placeholder="you@clinic.in" error={errors.email?.message} {...register("email")} />
                  <Input label="Phone (Optional)" type="tel" placeholder="+91 98765 43210" {...register("phone")} />
                </div>
                <Textarea label="How can we help?" rows={4} placeholder="Tell us about your clinic size, therapy specialties, or questions…" error={errors.message?.message} {...register("message")} />
                <Button type="submit" size="lg" className="w-full rounded-full" loading={isSubmitting}>
                  Submit Inquiry
                </Button>
              </form>
            )}
          </Card>
        </div>
      </section>
    </PublicShell>
  );
}
