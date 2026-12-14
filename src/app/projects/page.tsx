import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { RiseIn } from "@/components/motion";
import { PageHeader } from "@/components/page-header";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { getAllProjects, getCategoryFacets } from "@/content-layer/projects";
import { buildMetadata } from "@/lib/seo";

const LIST_ENTRANCE_DELAY_MS = 100;

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "A selection of my game development work, from gameplay systems and multiplayer to frameworks and tooling in Unreal Engine and C++.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <Container className="py-16 md:py-24">
      <RiseIn>
        <PageHeader
          eyebrow="Work"
          title="Projects"
          lead="Gameplay systems, multiplayer, and tools I've built."
        />
      </RiseIn>

      <RiseIn delayMs={LIST_ENTRANCE_DELAY_MS} className="mt-12">
        <ProjectsExplorer
          projects={getAllProjects()}
          facets={getCategoryFacets()}
        />
      </RiseIn>
    </Container>
  );
}
