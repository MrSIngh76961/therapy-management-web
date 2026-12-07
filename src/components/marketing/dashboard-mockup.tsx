"use client";
import { motion } from "framer-motion";
import { Bell, CalendarClock, CheckCircle2, CreditCard, FileText, Flower2, LayoutDashboard, Settings, Users } from "lucide-react";

export function DashboardMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[640px] group">
      {/* Laptop Screen Frame */}
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-[22px] border-[6px] border-[#2A1D23] bg-white shadow-[0_24px_60px_-12px_rgba(113,16,47,0.28)] transition-shadow duration-300 group-hover:shadow-[0_30px_70px_-12px_rgba(152,20,63,0.36)]"
      >
        <div className="grid grid-cols-[125px_1fr] min-h-[340px]">
          {/* Burgundy Sidebar */}
          <div className="bg-gradient-to-b from-[#71102F] via-[#861237] to-[#98143F] p-3 text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 pb-3 border-b border-white/15">
                <div className="grid size-6 place-items-center rounded-lg bg-white/15">
                  <Flower2 className="size-3.5 text-white" />
                </div>
                <span className="text-xs font-extrabold tracking-tight">TheraFlow</span>
              </div>
              <ul className="mt-3 space-y-1 text-[10px]">
                {[
                  { icon: LayoutDashboard, label: "Dashboard", active: true },
                  { icon: Users, label: "Clients" },
                  { icon: CalendarClock, label: "Appointments" },
                  { icon: Users, label: "Therapists" },
                  { icon: FileText, label: "Programs" },
                  { icon: CreditCard, label: "Billing" },
                  { icon: Settings, label: "Settings" },
                ].map((item) => (
                  <li
                    key={item.label}
                    className={`flex items-center gap-2 rounded-lg px-2 py-1.5 font-semibold transition-all duration-150 cursor-default ${
                      item.active ? "bg-white/20 text-white" : "text-white/75 hover:bg-white/15 hover:text-white hover:translate-x-0.5"
                    }`}
                  >
                    <item.icon className="size-3" />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg bg-white/10 p-2 text-[9px] text-white/80">
              DPDPA Encrypted
            </div>
          </div>

          {/* Main Dashboard Area */}
          <div className="bg-[#FFF9F7] p-4 space-y-3.5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-black text-[#1F191D]">Good Morning, Dr. Aisha</div>
                <div className="text-[10px] text-[#6E686F]">Here&apos;s what&apos;s happening at your clinic today.</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="grid size-7 place-items-center rounded-full bg-[#F4DCE6] text-[#98143F] transition-transform hover:scale-110">
                  <Bell className="size-3.5" />
                </div>
                <div className="grid size-7 place-items-center rounded-full bg-[#98143F] text-[10px] font-bold text-white transition-transform hover:scale-110">
                  AS
                </div>
              </div>
            </div>

            {/* 4 Pastel KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { num: "42", label: "Active Clients", bg: "from-[#FDF1F5] to-[#F4DCE6] border-[#EBC6D3]" },
                { num: "18", label: "Sessions Today", bg: "from-[#F8F2FF] to-[#EADCFF] border-[#D9C4FB]" },
                { num: "7", label: "Upcoming Reviews", bg: "from-[#FFF2F3] to-[#FFDBDF] border-[#F8C3CB]" },
                { num: "98%", label: "Session Completion", bg: "from-[#EFFBF6] to-[#D0F3E5] border-[#B8E8D5]" },
              ].map((k) => (
                <div
                  key={k.label}
                  className={`rounded-xl border bg-gradient-to-br p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm cursor-default ${k.bg}`}
                >
                  <div className="text-base font-black text-[#1F191D]">{k.num}</div>
                  <div className="text-[9px] font-semibold text-[#6E686F] leading-tight">{k.label}</div>
                </div>
              ))}
            </div>

            {/* Lower Row: Appointments + Progress Donut */}
            <div className="grid grid-cols-1 sm:grid-cols-[1.35fr_1fr] gap-2.5">
              <div className="rounded-xl border border-[#EDE4E8] bg-white p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#1F191D]">Today&apos;s Appointments</span>
                  <span className="text-[9px] font-bold text-[#98143F] hover:underline cursor-pointer">View Calendar</span>
                </div>
                <div className="space-y-1.5 text-[10px]">
                  {[
                    { time: "10:00 AM", name: "Emma Carter", tag: "Occupational Therapy", pill: "bg-[#F4DCE6] text-[#71102F]" },
                    { time: "11:00 AM", name: "Liam Parker", tag: "Sensory Integration", pill: "bg-[#EADCFF] text-[#5B21B6]" },
                    { time: "02:00 PM", name: "Noah Reed", tag: "Fine Motor Skills", pill: "bg-[#D0F3E5] text-[#065F46]" },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between rounded-lg bg-[#FFF9F7] px-2 py-1.5 border border-[#F4ECF0] transition-all duration-150 hover:translate-x-1 hover:border-[#EBC3D3] hover:bg-[#FDF1F5]"
                    >
                      <span className="font-bold text-[#98143F]">{row.time}</span>
                      <span className="font-bold text-[#1F191D]">{row.name}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[8.5px] font-bold ${row.pill}`}>{row.tag}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#E5D5FC] bg-gradient-to-br from-white to-[#F5EDFF] p-3 flex flex-col items-center justify-center text-center transition-transform duration-200 hover:scale-[1.02]">
                <div className="text-[11px] font-extrabold text-[#1F191D] mb-2">Client Progress</div>
                <div className="relative grid size-20 place-items-center rounded-full bg-[conic-gradient(#7C3AED_0%_78%,#EADCFF_78%_100%)] transition-transform duration-500 group-hover:rotate-12">
                  <div className="grid size-14 place-items-center rounded-full bg-white text-center">
                    <span className="text-sm font-black text-[#1F191D]">78%</span>
                  </div>
                </div>
                <div className="mt-1.5 text-[9px] font-semibold text-[#6E686F]">Goal Progress</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Overlapping Mobile Preview */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.06, y: -8 }}
        className="hidden sm:block absolute -bottom-5 -left-6 w-[148px] overflow-hidden rounded-[22px] border-[5px] border-[#2A1D23] bg-gradient-to-b from-[#FFF3EF] via-white to-[#F4DCE6] p-3.5 text-center shadow-[0_18px_40px_rgba(113,16,47,0.3)] cursor-default"
      >
        <div className="mx-auto mb-2 grid size-9 place-items-center rounded-xl bg-[#F4DCE6] text-[#98143F]">
          <Flower2 className="size-5" />
        </div>
        <div className="text-xs font-black text-[#71102F]">TheraFlow</div>
        <div className="mt-0.5 text-[9px] text-[#6E686F]">Your Therapy Journey, Simplified</div>
        <div className="mt-3 rounded-lg bg-[#98143F] py-1.5 text-[10px] font-bold text-white shadow-xs transition-transform hover:scale-105">
          Login
        </div>
        <div className="mt-1.5 text-[9px] font-semibold text-[#6E686F]">Create Account</div>
        <div className="mt-2 inline-flex items-center gap-1 text-[8px] font-bold text-[#065F46]">
          <CheckCircle2 className="size-2.5" />
          Client Portal
        </div>
      </motion.div>
    </div>
  );
}
