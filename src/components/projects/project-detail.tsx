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
import type { AdjacentProjects, Project } from "@/content-layer/types";

export function ProjectDetail({
  project,
  adjacentProjects,
}: {
  project: Project;
  adjacentProjects: AdjacentProjects;
}) {
  const headings = extractHeadings(project.body);
  const hasMetrics = project.metrics.length > 0;
  const hasGallery = project.gallery.length > 0;

  return (
    <article className="pb-12">
      <ProjectJsonLd project={project} />
      <ProjectHero project={project} />

      <Container className="mt-12 md:mt-16">
        {hasMetrics && (
          <div className="mb-16">
            <ProjectMetrics metrics={project.metrics} />
          </div>
        )}

        {hasGallery && (
          <div className="mb-16">
            <ProjectGallery images={project.gallery} />
          </div>
        )}

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">
          <div className="space-y-14 lg:col-span-2">
            <ObjectivesList objectives={project.objectives} />
            <MdxContent source={project.body} />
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

        <ProjectNav adjacentProjects={adjacentProjects} />
      </Container>
    </article>
  );
}
