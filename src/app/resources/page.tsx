"use client";
import { ArrowRight, BookOpen, Clock, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PublicShell } from "@/components/marketing/public-shell";
import { Card } from "@/components/ui/card";
import { BLOG_POSTS } from "@/data/marketing";
import { cn } from "@/lib/cn";

const categories = ["All", "Occupational Therapy", "Clinic Management", "Patient Care", "Product Updates"] as const;

const catVariant = {
  "Occupational Therapy": "rose",
  "Clinic Management": "lavender",
  "Patient Care": "mint",
  "Product Updates": "blue",
} as const;

export default function ResourcesPage() {
  const [cat, setCat] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = BLOG_POSTS.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <PublicShell>
      <section className="bg-gradient-to-b from-[#FDF1F5] to-[#FFF9F7] py-16 border-b border-[#EDE4E8]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EBC3D3] bg-white px-3.5 py-1 text-xs font-extrabold text-[#98143F]">
            <BookOpen className="size-3.5" /> Resources & Blog
          </span>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-[#1F191D] sm:text-5xl">
            Clinical Insights & <span className="text-[#98143F]">Practice Guides</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#575056]">
            Occupational therapy playbooks, clinic operations tips, patient care guides, and product updates.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-bold transition-colors border",
                  cat === c
                    ? "bg-[#98143F] text-white border-[#98143F]"
                    : "bg-white text-[#6E686F] border-[#EDE4E8] hover:border-[#98143F]/40"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <label className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6E686F]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles…"
              className="w-full rounded-full border border-[#DECED5] bg-white py-2 pl-9 pr-4 text-xs outline-none focus:border-[#98143F]"
            />
          </label>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((post) => (
            <Link key={post.slug} href={`/resources/${post.slug}`}>
              <Card variant={catVariant[post.category]} className="h-full p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="rounded-full bg-white px-3 py-0.5 text-[#98143F] border border-[#EBC3D3]">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-[#6E686F]">
                      <Clock className="size-3" /> {post.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 text-lg font-black text-[#1F191D]">{post.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#575056]">{post.excerpt}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#EDE4E8]/70 pt-3.5 text-xs">
                  <span className="font-semibold text-[#6E686F]">
                    {post.author.name} · {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1 font-extrabold text-[#98143F]">
                    Read Article <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
