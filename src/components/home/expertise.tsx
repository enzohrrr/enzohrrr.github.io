import { Container } from "@/components/layout/container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { EXPERTISE_AREAS, type ExpertiseArea } from "@/data/expertise";

function ExpertiseCard({ area }: { area: ExpertiseArea }) {
  const Icon = area.icon;

  return (
    <div className="group h-full rounded-2xl border bg-card p-6 transition-colors hover:border-foreground/20">
      <div className="flex size-11 items-center justify-center rounded-xl border bg-background text-brand transition-colors group-hover:border-brand/40">
        <Icon className="size-5" />
      </div>
      <h3 className="mt-5 font-semibold tracking-tight">{area.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {area.description}
      </p>
    </div>
  );
}

export function Expertise() {
  return (
    <section className="border-t py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="What I do" title="Focus areas" />
        </Reveal>

        <Stagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTISE_AREAS.map((area, index) => (
            <StaggerItem key={area.title} index={index}>
              <ExpertiseCard area={area} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
