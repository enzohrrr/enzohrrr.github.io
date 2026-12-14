import { Badge } from "@/components/ui/badge";

export function TechStack({
  technologies,
  tags,
}: {
  technologies: string[];
  tags: string[];
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="section-label">Tech stack</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <Badge
              key={technology}
              variant="outline"
              className="font-mono text-xs font-normal"
            >
              {technology}
            </Badge>
          ))}
        </div>
      </div>

      {tags.length > 0 && (
        <div>
          <h2 className="section-label">Topics</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="font-normal">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
