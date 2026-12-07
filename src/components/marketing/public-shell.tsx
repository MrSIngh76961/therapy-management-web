"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Flower2, Lock, Mail, Menu, ShieldCheck, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { portalHome, useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/cn";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Solutions", href: "/services", desc: "End-to-end therapy practice tools" },
      { label: "Occupational Therapy", href: "/services#occupational-therapy", desc: "Sensory, pediatric & rehab workflows" },
      { label: "Client Portal", href: "/services#client-portal", desc: "Homework, bookings & receipts" },
    ],
  },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Articles & Guides", href: "/resources", desc: "OT clinical & practice insights" },
      { label: "FAQ", href: "/faq", desc: "Common questions answered" },
      { label: "Security & Privacy", href: "/security", desc: "DPDPA 2023 & encryption" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export function BrandLogo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5 group", className)}>
      <div className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-[#F4DCE6] to-[#EADCFF] border border-[#EBC3D3] text-[#98143F] shadow-xs transition-transform group-hover:scale-105">
        <Flower2 className="size-5" />
      </div>
      <div>
        <div className="text-[17px] font-black tracking-tight text-[#71102F] leading-none">TheraFlow</div>
        <div className="mt-0.5 text-[9.5px] font-semibold tracking-wide text-[#6E686F]">
          Occupational Therapy & Clinic Management
        </div>
      </div>
    </Link>
  );
}

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const { toast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F7] text-[#1F191D]">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#EDE4E8] bg-[#FFF9F7]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(item.label)}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold transition-colors",
                        active ? "text-[#98143F] bg-[#F4DCE6]/70" : "text-[#4A4348] hover:text-[#98143F] hover:bg-[#F4DCE6]/40"
                      )}
                    >
                      {item.label}
                      <ChevronDown className="size-3.5 opacity-70" />
                    </Link>
                    <AnimatePresence>
                      {openMenu === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-0 top-full pt-2 w-64 z-50"
                        >
                          <div className="rounded-2xl border border-[#EBC3D3] bg-white p-2 shadow-pop">
                            {item.children.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setOpenMenu(null)}
                                className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-[#FDECF1]"
                              >
                                <div className="text-xs font-extrabold text-[#1F191D]">{sub.label}</div>
                                <div className="text-[11px] text-[#6E686F]">{sub.desc}</div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative rounded-xl px-3 py-2 text-xs font-bold transition-colors",
                    active ? "text-[#98143F] bg-[#F4DCE6]/70" : "text-[#4A4348] hover:text-[#98143F] hover:bg-[#F4DCE6]/40"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            {user ? (
              <Link href={portalHome[user.role]}>
                <Button variant="outline" size="sm">
                  Open {user.role === "admin" ? "Clinic" : user.role} Portal
                </Button>
              </Link>
            ) : (
              <Link href="/login">
                <Button variant="outline" size="sm" className="rounded-full px-5 border-[#DECED5]">
                  Login
                </Button>
              </Link>
            )}
            <Link href="/book-demo">
              <Button size="sm" className="rounded-full px-5" iconRight={<ArrowRight className="size-3.5" />}>
                Book a Demo
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden grid size-10 place-items-center rounded-xl border border-[#EDE4E8] bg-white text-[#71102F]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-[#EDE4E8] bg-white"
            >
              <div className="space-y-1 p-4">
                {navItems.map((item) => (
                  <div key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-sm font-bold text-[#1F191D] hover:bg-[#FDECF1] hover:text-[#98143F]"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className="pl-4 space-y-1">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-1.5 text-xs font-medium text-[#6E686F] hover:text-[#98143F]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-3 flex flex-col gap-2 border-t border-[#EDE4E8]">
                  <Link href={user ? portalHome[user.role] : "/login"} onClick={() => setMobileOpen(false)}>
                    <Button variant="outline" className="w-full">
                      {user ? "Go to My Portal" : "Already have an account? Login"}
                    </Button>
                  </Link>
                  <Link href="/book-demo" onClick={() => setMobileOpen(false)}>
                    <Button className="w-full" iconRight={<ArrowRight className="size-3.5" />}>
                      Book a Demo
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Page Body */}
      <main className="flex-1">{children}</main>

      {/* Rich Footer */}
      <footer className="relative overflow-hidden border-t border-[#EBC3D3] bg-[#FDF1F5]">
        <img
          src="/images/modules/footer%20bg.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/80 bg-[#FFF9F7]/85 p-6 shadow-[0_16px_44px_-12px_rgba(113,16,47,0.18)] backdrop-blur-md sm:p-10">
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.2fr]">
            <div className="space-y-4">
              <BrandLogo />
              <p className="text-xs leading-relaxed text-[#6E686F] max-w-xs">
                Purpose-built clinical care and practice management for occupational therapists, multi-discipline clinics, and the families they serve.
              </p>
              <div className="space-y-1 text-[11px] text-[#575056]">
                <div>Email: <a href="mailto:hello@theraflow.in" className="font-bold text-[#98143F] hover:underline">hello@theraflow.in</a></div>
                <div>Phone: <span className="font-semibold text-[#1F191D]">+91 80 4123 7890</span></div>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#D0F3E5] px-3 py-1 text-[11px] font-bold text-[#065F46] border border-[#B5E9D5]">
                <ShieldCheck className="size-3.5" />
                DPDPA 2023 & Telehealth Ready
              </div>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#71102F]">Platform</h3>
              <ul className="mt-3 space-y-2 text-xs text-[#6E686F]">
                <li><Link href="/features" className="hover:text-[#98143F]">Features</Link></li>
                <li><Link href="/services" className="hover:text-[#98143F]">Solutions</Link></li>
                <li><Link href="/pricing" className="hover:text-[#98143F]">Pricing</Link></li>
                <li><Link href="/book-demo" className="hover:text-[#98143F]">Book a Demo</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#71102F]">Company</h3>
              <ul className="mt-3 space-y-2 text-xs text-[#6E686F]">
                <li><Link href="/about" className="hover:text-[#98143F]">About Us</Link></li>
                <li><Link href="/resources" className="hover:text-[#98143F]">Resources & Blog</Link></li>
                <li><Link href="/faq" className="hover:text-[#98143F]">FAQ</Link></li>
                <li><Link href="/contact" className="hover:text-[#98143F]">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#71102F]">Legal & Portals</h3>
              <ul className="mt-3 space-y-2 text-xs text-[#6E686F]">
                <li><Link href="/security" className="hover:text-[#98143F]">Security & Privacy</Link></li>
                <li><Link href="/privacy" className="hover:text-[#98143F]">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-[#98143F]">Terms & Conditions</Link></li>
                <li><Link href="/login" className="font-bold text-[#98143F] hover:underline">Portal Login</Link></li>
                <li><Link href="/signup" className="hover:text-[#98143F]">Create Account</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#71102F]">Practice Newsletter</h3>
              <p className="mt-3 text-[11px] text-[#6E686F]">
                Monthly occupational therapy tips, clinic workflows, and product releases.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newsletterEmail.includes("@")) return toast("Enter a valid email address", "error");
                  toast("Subscribed to TheraFlow practice updates!");
                  setNewsletterEmail("");
                }}
                className="mt-3 flex gap-1.5"
              >
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@clinic.com"
                  aria-label="Newsletter email"
                  className="min-w-0 flex-1 rounded-xl border border-[#DECED5] bg-white px-3 py-2 text-xs outline-none focus:border-[#98143F]"
                />
                <Button type="submit" size="sm">
                  Join
                </Button>
              </form>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#EBC3D3]/70 pt-6 text-[11px] text-[#6E686F]">
            <span>© {new Date().getFullYear()} TheraFlow Health Technologies. All rights reserved.</span>
            <div className="flex flex-wrap items-center gap-4">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="font-semibold hover:text-[#98143F]">LinkedIn</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="font-semibold hover:text-[#98143F]">Instagram</a>
              <a href="https://x.com" target="_blank" rel="noreferrer" className="font-semibold hover:text-[#98143F]">X</a>
              <span className="flex items-center gap-1.5">
                <Lock className="size-3.5 text-[#98143F]" />
                256-Bit Encrypted
              </span>
            </div>
          </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
