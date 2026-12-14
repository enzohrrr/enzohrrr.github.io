import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectDetail } from "@/components/projects/project-detail";
import {
  getAdjacentProducts,
  getProductBySlug,
  getProductSlugs,
} from "@/content-layer/projects";
import { buildMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return buildMetadata({ title: "Product not found" });

  return buildMetadata({
    title: product.title,
    description: product.summary,
    path: product.href,
    type: "article",
  });
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const { prev, next } = getAdjacentProducts(slug);
  return <ProjectDetail project={product} prev={prev} next={next} />;
}
