import { renderProjectOgImage } from "@/components/seo/project-og-image";
import { getProductBySlug, getProductSlugs } from "@/content-layer/projects";

export const dynamic = "force-static";
export const alt = "Product";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getProductSlugs().map((slug) => ({ slug }));
}

export default async function ProductOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderProjectOgImage(getProductBySlug(slug), "Product");
}
