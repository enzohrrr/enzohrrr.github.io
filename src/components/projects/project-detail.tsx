import { Container } from "@/components/layout/container";
import { ObjectivesList, ResultsList } from "@/components/projects/detail-lists";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectMetrics } from "@/components/projects/project-metrics";
import { ProjectNav } from "@/components/projects/project-nav";
import { ProjectVideos } from "@/components/projects/project-videos";
import { TechStack } from "@/components/projects/tech-stack";
import { Toc } from "@/components/projects/toc";
import { ProjectJsonLd } from "@/components/seo/json-ld";
import { extractHeadings } from "@/content-layer/headings";
import { MdxContent } from "@/content-layer/mdx";
import type { Project, ProjectMeta } from "@/content-layer/types";

/** Detail page body shared by projects and products. */
export function ProjectDetail({
  project,
  prev,
  next,
}: {
  project: Project;
  prev: ProjectMeta | null;
  next: ProjectMeta | null;
}) {
  const headings = extractHeadings(project.body);

  return (
    <article className="pb-12">
      <ProjectJsonLd project={project} />
      <ProjectHero project={project} />

      <Container className="mt-12 md:mt-16">
        {project.metrics.length > 0 && (
          <div className="mb-16">
            <ProjectMetrics metrics={project.metrics} />
          </div>
        )}

        {project.gallery.length > 0 && (
          <div className="mb-16">
            <ProjectGallery images={project.gallery} />
          </div>
        )}

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">
          <div className="space-y-14 lg:col-span-2">
            <ObjectivesList objectives={project.objectives} />

            <div className="max-w-none">
              <MdxContent source={project.body} />
            </div>

            <ProjectVideos videos={project.videos} />
            <ResultsList results={project.results} />
          </div>

          <aside className="lg:col-span-1">
            <div className="space-y-10 lg:sticky lg:top-24">
              <Toc headings={headings} />
              <TechStack
                technologies={project.technologies}
                tags={project.tags}
              />
            </div>
          </aside>
        </div>

        <ProjectNav prev={prev} next={next} />
      </Container>
    </article>
  );
}
