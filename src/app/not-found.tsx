import Link from "next/link";

import { Container } from "@/components/layout/container";
import { ENTRANCE_STEP_MS, RiseIn } from "@/components/motion";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-32 text-center md:py-48">
      <RiseIn>
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Page not found
        </h1>
      </RiseIn>
      <RiseIn delayMs={ENTRANCE_STEP_MS}>
        <p className="mt-4 max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved.
        </p>
      </RiseIn>
      <RiseIn delayMs={ENTRANCE_STEP_MS * 2} className="mt-8 flex gap-3">
        <Button asChild>
          <Link href="/">Back home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/projects">View projects</Link>
        </Button>
      </RiseIn>
    </Container>
  );
}
