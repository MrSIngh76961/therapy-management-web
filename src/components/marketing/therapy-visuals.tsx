"use client";
import { motion } from "framer-motion";
import { CalendarCheck2, CheckCircle2, HeartHandshake, ShieldCheck, Sparkles, Video } from "lucide-react";

export function HeroTherapyVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] group">
      {/* Main rounded organic photo/illustration card */}
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[28px] border border-[#EBC3D3] bg-gradient-to-br from-[#FDECF1] via-[#FFF3EF] to-[#EADCFF] p-5 sm:p-6 shadow-[0_24px_60px_-14px_rgba(113,16,47,0.22)] transition-shadow duration-300 group-hover:shadow-[0_32px_70px_-14px_rgba(152,20,63,0.32)]"
      >
        {/* Soft background botanical & sunlight blobs */}
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.65, 0.85, 0.65] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-[#F4DCE6] blur-2xl"
        />
        <motion.div
          animate={{ scale: [1.08, 1, 1.08], opacity: [0.65, 0.85, 0.65] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-10 -left-10 size-44 rounded-full bg-[#EADCFF] blur-2xl"
        />

        {/* Editorial Illustrated Scene */}
        <div className="relative rounded-2xl bg-white/90 backdrop-blur-sm border border-[#EBC3D3]/60 p-4 sm:p-5 transition-colors duration-300 group-hover:border-[#98143F]/30">
          <div className="flex items-center justify-between border-b border-[#F4ECF0] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-[#98143F] to-[#71102F] text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <HeartHandshake className="size-4.5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#1F191D] transition-colors group-hover:text-[#98143F]">
                  Pediatric OT Care Session
                </div>
                <div className="text-[10px] text-[#6E686F]">Dr. Aisha Sharma · Sensory Integration</div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D0F3E5] px-2.5 py-0.5 text-[10px] font-bold text-[#065F46] transition-transform hover:scale-105">
              <span className="size-1.5 rounded-full bg-[#059669] animate-pulse" />
              In Session
            </span>
          </div>

          {/* Warm SVG Illustration of Therapist & Child with Wooden Blocks */}
          <svg
            viewBox="0 0 460 220"
            className="mt-3 w-full h-auto rounded-xl bg-gradient-to-b from-[#FFF8F5] to-[#FDECF1] transition-transform duration-500 group-hover:scale-[1.015]"
            role="img"
            aria-label="Occupational therapist guiding a child with sensory wooden blocks"
          >
            {/* Sunlit window */}
            <rect x="28" y="18" width="90" height="105" rx="10" fill="#FFFDFB" stroke="#EBC3D3" strokeWidth="2" />
            <line x1="73" y1="18" x2="73" y2="123" stroke="#F4DCE6" strokeWidth="2" />
            <line x1="28" y1="70" x2="118" y2="70" stroke="#F4DCE6" strokeWidth="2" />
            {/* Indoor plant */}
            <path d="M395 155 C390 120 375 110 365 95 C382 95 395 112 400 135 C405 112 418 92 435 90 C425 112 412 125 405 155 Z" fill="#0D7A55" opacity="0.28" />
            <rect x="385" y="152" width="30" height="24" rx="5" fill="#EBC3D3" />

            {/* Therapy Table */}
            <rect x="55" y="158" width="350" height="16" rx="8" fill="#E8C7B8" />
            <rect x="85" y="174" width="12" height="38" rx="4" fill="#D5AE9D" />
            <rect x="363" y="174" width="12" height="38" rx="4" fill="#D5AE9D" />

            {/* Therapist (Left, Burgundy Scrubs) */}
            <circle cx="165" cy="76" r="24" fill="#F2C6B4" />
            <path d="M141 72 C141 50 189 50 189 72 C185 58 145 58 141 72 Z" fill="#4A2731" />
            <path d="M126 158 C126 116 204 116 204 158 Z" fill="#98143F" />
            <path d="M150 122 L165 138 L180 122" fill="none" stroke="#F4DCE6" strokeWidth="3" strokeLinecap="round" />
            <path d="M158 84 Q165 90 172 84" fill="none" stroke="#71102F" strokeWidth="2" strokeLinecap="round" />

            {/* Child (Right, Warm Lavender Top) */}
            <circle cx="300" cy="92" r="20" fill="#F5CEBE" />
            <path d="M280 88 C280 68 320 68 320 88 C312 76 288 76 280 88 Z" fill="#5A372E" />
            <path d="M270 158 C270 124 330 124 330 158 Z" fill="#7C3AED" opacity="0.85" />
            <path d="M294 98 Q300 103 306 98" fill="none" stroke="#71102F" strokeWidth="2" strokeLinecap="round" />

            {/* Colorful Sensory Blocks on Table */}
            <rect x="210" y="138" width="20" height="20" rx="4" fill="#98143F" />
            <rect x="233" y="138" width="20" height="20" rx="4" fill="#0D7A55" opacity="0.8" />
            <rect x="221" y="118" width="20" height="20" rx="4" fill="#F59E0B" opacity="0.85" />
          </svg>

          {/* Bottom live milestones bar */}
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-[#FDF1F5] p-2 border border-[#EBC3D3]/60 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm hover:border-[#98143F]/40">
              <div className="text-[10px] font-bold text-[#6E686F]">Goal Progress</div>
              <div className="text-sm font-black text-[#98143F]">86%</div>
            </div>
            <div className="rounded-xl bg-[#E6FAF2] p-2 border border-[#B5E9D5]/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm hover:border-[#0D7A55]/40">
              <div className="text-[10px] font-bold text-[#065F46]">DPDPA Consent</div>
              <div className="text-xs font-extrabold text-[#065F46] mt-0.5">Verified ✓</div>
            </div>
            <div className="rounded-xl bg-[#F3EAFF] p-2 border border-[#DAC2FF]/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm hover:border-[#7C3AED]/40">
              <div className="text-[10px] font-bold text-[#5B21B6]">Home Plan</div>
              <div className="text-xs font-extrabold text-[#5B21B6] mt-0.5">3 / 3 Done</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Top-Right Badge */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.06 }}
        className="hidden sm:flex items-center gap-2 rounded-2xl border border-[#B5E9D5] bg-white px-3.5 py-2 shadow-card absolute -top-4 -right-3 cursor-default"
      >
        <div className="grid size-7 place-items-center rounded-lg bg-[#D0F3E5] text-[#065F46]">
          <ShieldCheck className="size-4" />
        </div>
        <div>
          <div className="text-[10px] font-extrabold text-[#1F191D]">Secure & Encrypted</div>
          <div className="text-[9px] text-[#6E686F]">DPDPA 2023 Compliant</div>
        </div>
      </motion.div>

      {/* Floating Bottom-Left Video Badge */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.06 }}
        className="hidden sm:flex items-center gap-2 rounded-2xl border border-[#EBC3D3] bg-white px-3.5 py-2 shadow-card absolute -bottom-4 -left-3 cursor-default"
      >
        <div className="grid size-7 place-items-center rounded-lg bg-[#F4DCE6] text-[#98143F]">
          <Video className="size-4" />
        </div>
        <div>
          <div className="text-[10px] font-extrabold text-[#1F191D]">Hybrid Telehealth</div>
          <div className="text-[9px] text-[#6E686F]">In-clinic, Video & Audio</div>
        </div>
      </motion.div>
    </div>
  );
}

export function StepsTherapyVisual() {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-[26px] border border-[#DAC2FF] bg-gradient-to-br from-[#F3EAFF] via-[#FFF3EF] to-[#F4DCE6] p-5 shadow-card hover:shadow-card-hover transition-shadow"
    >
      <div className="rounded-2xl bg-white/95 border border-[#EBC3D3]/60 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-xl bg-[#EADCFF] text-[#5B21B6] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Sparkles className="size-4.5" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#1F191D] group-hover:text-[#98143F] transition-colors">
                Clinic Onboarding Snapshot
              </div>
              <div className="text-[10px] text-[#6E686F]">Average setup time: 8 minutes</div>
            </div>
          </div>
          <span className="rounded-full bg-[#F4DCE6] px-2.5 py-0.5 text-[10px] font-bold text-[#98143F] transition-transform hover:scale-105">
            Live Ready
          </span>
        </div>

        <div className="space-y-2.5">
          {[
            { label: "Clinic Profile & GST Series Configured", tone: "bg-[#E6FAF2] border-[#B5E9D5] text-[#065F46]" },
            { label: "4 Occupational Therapists Invited & Active", tone: "bg-[#F3EAFF] border-[#DAC2FF] text-[#5B21B6]" },
            { label: "Client Portal, Consent & UPI Billing Live", tone: "bg-[#FDECF1] border-[#EBC3D3] text-[#98143F]" },
          ].map((row) => (
            <div
              key={row.label}
              className={`flex items-center gap-2.5 rounded-xl border p-3 text-xs font-bold transition-all duration-200 hover:translate-x-1.5 hover:shadow-xs ${row.tone}`}
            >
              <CheckCircle2 className="size-4 shrink-0" />
              <span>{row.label}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-xl bg-[#FFF9F7] border border-[#EDE4E8] px-3.5 py-2.5 text-[11px] transition-colors hover:border-[#98143F]/30 hover:bg-[#FDECF1]/50">
          <span className="flex items-center gap-1.5 font-semibold text-[#6E686F]">
            <CalendarCheck2 className="size-4 text-[#98143F]" />
            First week bookings scheduled
          </span>
          <span className="font-black text-[#98143F]">24 Sessions</span>
        </div>
      </div>
    </motion.div>
  );
}
