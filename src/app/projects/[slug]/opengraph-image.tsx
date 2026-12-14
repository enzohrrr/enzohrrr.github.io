import { renderProjectOgImage } from "@/components/seo/project-og-image";
import { getProjectBySlug, getProjectSlugs } from "@/content-layer/projects";

export const dynamic = "force-static";
export const alt = "Project";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export default async function ProjectOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderProjectOgImage(getProjectBySlug(slug), "Project");
}
