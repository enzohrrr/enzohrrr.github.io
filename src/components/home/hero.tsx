import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";

import { HeroGrid } from "@/components/home/hero-grid";
import { Container } from "@/components/layout/container";
import { SocialLinks } from "@/components/layout/social-links";
import { ENTRANCE_STEP_MS, RiseIn, WordReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { SITE } from "@/data/site";

function AvailabilityBadge() {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full rounded-full bg-brand opacity-60 motion-safe:animate-ping" />
        <span className="relative inline-flex size-2 rounded-full bg-brand" />
      </span>
      {SITE.availability}
    </p>
  );
}

function HeroActions() {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-3">
      <Button asChild size="lg">
        <Link href="/projects">
          View projects
          <ArrowRight className="size-4 transition-transform motion-safe:group-hover/button:translate-x-0.5" />
        </Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/contact">Get in touch</Link>
      </Button>
      <SocialLinks className="ml-1" />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="animate-backdrop-in pointer-events-none absolute inset-0 z-(--z-backdrop-far)"
      >
        <HeroGrid />
        <div className="aurora absolute -top-40 left-1/2 z-(--z-backdrop) h-120 w-205 -translate-x-1/2 rounded-full bg-radial-[closest-side] from-brand to-transparent opacity-16 blur-3xl" />
      </div>

      <Container className="flex flex-col items-start py-24 md:py-36">
        <RiseIn>
          <AvailabilityBadge />
        </RiseIn>

        <h1 className="mt-6 max-w-4xl text-balance text-5xl font-semibold tracking-tight md:text-7xl">
          <WordReveal text={SITE.name} delayMs={ENTRANCE_STEP_MS} />
        </h1>

        <RiseIn delayMs={ENTRANCE_STEP_MS * 2}>
          <p className="mt-4 font-mono text-base text-brand md:text-lg">
            {SITE.role}
          </p>
        </RiseIn>

        <RiseIn delayMs={ENTRANCE_STEP_MS * 3}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {SITE.intro}
          </p>
        </RiseIn>

        <RiseIn delayMs={ENTRANCE_STEP_MS * 4}>
          <HeroActions />
        </RiseIn>

        <RiseIn delayMs={ENTRANCE_STEP_MS * 5}>
          <p className="mt-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4" />
            {SITE.location}
          </p>
        </RiseIn>
      </Container>
    </section>
  );
}
