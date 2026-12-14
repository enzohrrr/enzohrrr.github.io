import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import type { ProjectMeta } from "@/content-layer/types";
import { cn } from "@/lib/utils";

const THREE_COLUMN_MINIMUM = 3;
const HEADER_ACTION_DELAY_MS = 100;

export function FeaturedProjects({ projects }: { projects: ProjectMeta[] }) {
  if (projects.length === 0) return null;

  const hasThreeColumns = projects.length >= THREE_COLUMN_MINIMUM;

  return (
    <section className="border-t py-20 md:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading eyebrow="Selected work" title="Featured projects" />
          </Reveal>

          <Reveal delayMs={HEADER_ACTION_DELAY_MS}>
            <Button asChild variant="ghost">
              <Link href="/projects">
                All projects
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <Stagger
          className={cn(
            "mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2",
            hasThreeColumns && "lg:grid-cols-3"
          )}
        >
          {projects.map((project, index) => (
            <StaggerItem key={project.slug} index={index}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
