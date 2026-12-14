import { Check, Target } from "lucide-react";

import { Reveal } from "@/components/motion";

export function ObjectivesList({ objectives }: { objectives: string[] }) {
  if (objectives.length === 0) return null;

  return (
    <section>
      <h2 className="section-title">Objectives</h2>
      <ul className="mt-5 max-w-prose space-y-3">
        {objectives.map((objective) => (
          <li key={objective} className="flex gap-3">
            <Target className="mt-0.5 size-5 shrink-0 text-brand" />
            <span className="leading-relaxed text-muted-foreground">
              {objective}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ResultsList({ results }: { results: string[] }) {
  if (results.length === 0) return null;

  return (
    <Reveal>
      <section>
        <h2 className="section-title">Results & highlights</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {results.map((result) => (
            <li key={result} className="flex gap-3 rounded-xl border bg-card/50 p-4">
              <Check className="mt-0.5 size-5 shrink-0 text-brand" />
              <span className="text-sm leading-relaxed text-muted-foreground">
                {result}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </Reveal>
  );
}
