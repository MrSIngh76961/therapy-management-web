import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/marketing/public-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BLOG_POSTS } from "@/data/marketing";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function ResourceArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <PublicShell>
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <Link href="/resources" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#98143F] hover:underline">
          <ArrowLeft className="size-3.5" /> Back to Resources
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-[#F4DCE6] px-3 py-1 font-extrabold text-[#98143F]">
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-[#6E686F]">
            <Clock className="size-3.5" /> {post.readTime} · {post.date}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-black tracking-tight text-[#1F191D] sm:text-4xl">{post.title}</h1>
        <p className="mt-2 text-xs font-semibold text-[#6E686F]">
          By {post.author.name} — {post.author.role}
        </p>

        <Card hover={false} className="mt-8 p-6 sm:p-8 space-y-4">
          {post.content.map((para, idx) => (
            <p key={idx} className="text-sm leading-relaxed text-[#3D363B]">
              {para}
            </p>
          ))}
        </Card>

        <Card variant="rose" className="mt-8 p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-black text-[#1F191D]">See how TheraFlow puts this into action</h2>
            <p className="text-xs text-[#575056]">Book a personalized walkthrough for your therapy clinic.</p>
          </div>
          <Link href="/book-demo">
            <Button className="rounded-full" iconRight={<ArrowRight className="size-3.5" />}>
              Book a Demo
            </Button>
          </Link>
        </Card>
      </article>
    </PublicShell>
  );
}
