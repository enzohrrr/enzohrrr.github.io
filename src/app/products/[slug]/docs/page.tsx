import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FabIcon } from "@/components/brand-icons";
import { Container } from "@/components/layout/container";
import { Toc } from "@/components/projects/toc";
import { Button } from "@/components/ui/button";
import { getDocBySlug, getDocSlugs } from "@/content-layer/docs";
import { extractHeadings } from "@/content-layer/headings";
import { MdxContent } from "@/content-layer/mdx";
import { buildMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getDocSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return buildMetadata({ title: "Documentation not found" });

  return buildMetadata({
    title: `${doc.title} Documentation`,
    description: doc.summary,
    path: doc.href,
    type: "article",
  });
}

export default async function DocPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();

  const headings = extractHeadings(doc.body);

  return (
    <article className="pb-16">
      <Container className="pt-28 md:pt-36">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="mb-6 text-muted-foreground"
        >
          <Link href={`/products/${doc.slug}`}>
            <ArrowLeft className="size-4" />
            Product page
          </Link>
        </Button>

        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
          Documentation
        </p>
        <h1 className="mt-3 max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          {doc.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          {doc.summary}
        </p>
        <p className="mt-4 font-mono text-sm text-muted-foreground">
          {doc.version}
        </p>

        {doc.fab && (
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={doc.fab} target="_blank" rel="noopener noreferrer">
                <FabIcon className="size-4" />
                Get it on Fab
              </a>
            </Button>
          </div>
        )}

        {doc.image && (
          <Image
            src={doc.image.src}
            alt={doc.image.alt}
            width={doc.image.width}
            height={doc.image.height}
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="mt-12 h-auto w-full rounded-2xl border"
          />
        )}

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">
          <div className="lg:col-span-2">
            <MdxContent source={doc.body} />
          </div>
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <Toc headings={headings} />
            </div>
          </aside>
        </div>
      </Container>
    </article>
  );
}
