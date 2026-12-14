import type { Metadata } from "next";
import Image from "next/image";

import { FavoriteGames } from "@/components/about/favorite-games";
import { Timeline } from "@/components/about/timeline";
import { Container } from "@/components/layout/container";
import { RiseIn, Reveal } from "@/components/motion";
import { PersonJsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { getAboutBody } from "@/content-layer/about";
import { MdxContent } from "@/content-layer/mdx";
import { EDUCATION, EXPERIENCE } from "@/data/career";
import { SITE } from "@/data/site";
import { SKILL_GROUPS, type SkillGroup } from "@/data/skills";
import { buildMetadata } from "@/lib/seo";

const PORTRAIT_SIZES = "128px";
const BODY_ENTRANCE_DELAY_MS = 100;

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: `About ${SITE.name} — ${SITE.role}. Background, skills, and how I approach building games and engines.`,
  path: "/about",
});

function AboutHeader() {
  return (
    <header className="flex flex-col gap-8 sm:flex-row sm:items-center">
      <div className="relative size-28 shrink-0 overflow-hidden rounded-2xl border md:size-32">
        <Image
          src={SITE.photo}
          alt={`Portrait of ${SITE.name}`}
          fill
          preload
          sizes={PORTRAIT_SIZES}
          className="object-cover"
        />
      </div>

      <div>
        <p className="eyebrow mb-3">About</p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          {SITE.name}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">{SITE.role}</p>
      </div>
    </header>
  );
}

function SkillGroupList({ group }: { group: SkillGroup }) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{group.name}</h3>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {group.skills.map((skill) => (
          <Badge key={skill} variant="secondary" className="font-normal">
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <Container className="py-16 md:py-24">
      <PersonJsonLd />

      <RiseIn>
        <AboutHeader />
      </RiseIn>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">
        <div className="space-y-14 lg:col-span-2">
          <RiseIn delayMs={BODY_ENTRANCE_DELAY_MS}>
            <MdxContent source={getAboutBody()} />
          </RiseIn>

          <Reveal>
            <Timeline title="Experience" entries={EXPERIENCE} />
          </Reveal>

          <Reveal>
            <Timeline title="Education" entries={EDUCATION} />
          </Reveal>
        </div>

        <aside className="lg:col-span-1">
          <Reveal className="lg:sticky lg:top-24">
            <h2 className="section-label">Skills</h2>
            <div className="mt-5 space-y-6">
              {SKILL_GROUPS.map((group) => (
                <SkillGroupList key={group.name} group={group} />
              ))}
            </div>
          </Reveal>
        </aside>
      </div>

      <div className="mt-16 border-t pt-16">
        <FavoriteGames />
      </div>
    </Container>
  );
}
