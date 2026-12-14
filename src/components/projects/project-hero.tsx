import { ArrowLeft, BookOpen, ExternalLink } from "lucide-react";
import Link from "next/link";

import { FabIcon, GithubIcon } from "@/components/brand-icons";
import { Container } from "@/components/layout/container";
import { ParallaxBanner } from "@/components/projects/parallax-banner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/content-layer/types";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
});

/** Immersive hero for a project detail page. */
export function ProjectHero({ project }: { project: Project }) {
  const { links } = project;
  return (
    <section className="relative">
      {project.banner && (
        <ParallaxBanner src={project.banner} alt={`${project.title} banner`} />
      )}

      <Container
        className={
          project.banner
            ? "relative -mt-28 pb-4 md:-mt-36"
            : "relative pt-28 pb-4 md:pt-36"
        }
      >
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="mb-6 text-muted-foreground"
        >
          <Link href={`/${project.collection}`}>
            <ArrowLeft className="size-4" />
            All {project.collection}
          </Link>
        </Button>

        <div className="flex flex-wrap gap-1.5">
          {project.categories.map((category) => (
            <Badge key={category} variant="secondary" className="font-normal">
              {category}
            </Badge>
          ))}
        </div>

        <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span>
            <span className="text-foreground">{project.role}</span>
          </span>
          <span aria-hidden className="hidden sm:inline">
            ·
          </span>
          <span className="font-mono">
            {project.period ?? dateFormatter.format(project.date)}
          </span>
        </div>

        {(links.fab || links.website || links.docs || links.github) && (
          <div className="mt-7 flex flex-wrap gap-3">
            {links.fab && (
              <Button asChild size="lg">
                <a href={links.fab} target="_blank" rel="noopener noreferrer">
                  <FabIcon className="size-4" />
                  Get it on Fab
                </a>
              </Button>
            )}
            {links.website && (
              <Button asChild size="lg" variant={links.fab ? "outline" : "default"}>
                <a
                  href={links.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-4" />
                  Visit project
                </a>
              </Button>
            )}
            {links.docs && (
              <Button
                asChild
                size="lg"
                variant={links.fab || links.website ? "outline" : "default"}
              >
                {/^https?:\/\//.test(links.docs) ? (
                  <a href={links.docs} target="_blank" rel="noopener noreferrer">
                    <BookOpen className="size-4" />
                    Documentation
                  </a>
                ) : (
                  <Link href={links.docs}>
                    <BookOpen className="size-4" />
                    Documentation
                  </Link>
                )}
              </Button>
            )}
            {links.github && (
              <Button asChild size="lg" variant="outline">
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon className="size-4" />
                  Source
                </a>
              </Button>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
