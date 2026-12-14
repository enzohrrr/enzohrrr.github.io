import { ArrowLeft, BookOpen, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";

import { AppLink } from "@/components/app-link";
import { FabIcon, GithubIcon } from "@/components/brand-icons";
import { Container } from "@/components/layout/container";
import { ENTRANCE_STEP_MS, RiseIn } from "@/components/motion";
import { ParallaxBanner } from "@/components/projects/parallax-banner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ProjectLinks } from "@/content-layer/schema";
import type { Project } from "@/content-layer/types";
import { cn } from "@/lib/utils";

type HeroLink = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

type HeroLinkCandidate = Omit<HeroLink, "href"> & { href?: string };

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
});

function getHeroLinks(links: ProjectLinks): HeroLink[] {
  const candidates: HeroLinkCandidate[] = [
    { label: "Get it on Fab", href: links.fab, icon: FabIcon },
    { label: "Visit project", href: links.website, icon: ExternalLink },
    { label: "Documentation", href: links.docs, icon: BookOpen },
    { label: "Source", href: links.github, icon: GithubIcon },
  ];

  return candidates.flatMap(({ href, ...link }) => (href ? [{ ...link, href }] : []));
}

function HeroLinks({ links }: { links: HeroLink[] }) {
  if (links.length === 0) return null;

  return (
    <div className="mt-7 flex flex-wrap gap-3">
      {links.map(({ label, href, icon: Icon }, index) => (
        <Button
          key={href}
          asChild
          size="lg"
          variant={index === 0 ? "default" : "outline"}
        >
          <AppLink href={href}>
            <Icon className="size-4" />
            {label}
          </AppLink>
        </Button>
      ))}
    </div>
  );
}

export function ProjectHero({ project }: { project: Project }) {
  const hasBanner = Boolean(project.banner);
  const displayedDate = project.period ?? dateFormatter.format(project.date);

  return (
    <section className="relative">
      {project.banner && (
        <ParallaxBanner src={project.banner} alt={`${project.title} banner`} />
      )}

      <Container
        className={cn(
          "relative pb-4",
          hasBanner ? "-mt-28 md:-mt-36" : "pt-28 md:pt-36"
        )}
      >
        <RiseIn>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="mb-6 text-muted-foreground"
          >
            <Link href={`/${project.collection}`}>
              <ArrowLeft className="size-4 transition-transform motion-safe:group-hover/button:-translate-x-0.5" />
              All {project.collection}
            </Link>
          </Button>
        </RiseIn>

        <RiseIn delayMs={ENTRANCE_STEP_MS} className="flex flex-wrap gap-1.5">
          {project.categories.map((category) => (
            <Badge key={category} variant="secondary" className="font-normal">
              {category}
            </Badge>
          ))}
        </RiseIn>

        <RiseIn delayMs={ENTRANCE_STEP_MS * 2}>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            {project.title}
          </h1>
        </RiseIn>

        <RiseIn delayMs={ENTRANCE_STEP_MS * 3}>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {project.summary}
          </p>
        </RiseIn>

        <RiseIn
          delayMs={ENTRANCE_STEP_MS * 4}
          className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
        >
          <span className="text-foreground">{project.role}</span>
          <span aria-hidden className="hidden sm:inline">
            ·
          </span>
          <span className="font-mono">{displayedDate}</span>
        </RiseIn>

        <RiseIn delayMs={ENTRANCE_STEP_MS * 5}>
          <HeroLinks links={getHeroLinks(project.links)} />
        </RiseIn>
      </Container>
    </section>
  );
}
