import { Button } from "@/components/ui/button";
import { SOCIAL_LINKS, type SocialLink } from "@/data/social-links";
import { cn } from "@/lib/utils";

const MAIL_PROTOCOL = "mailto:";

function SocialLinkButton({ link }: { link: SocialLink }) {
  const isExternal = !link.href.startsWith(MAIL_PROTOCOL);
  const Icon = link.icon;

  return (
    <Button
      asChild
      variant="ghost"
      size="icon"
      aria-label={link.label}
      title={link.label}
    >
      <a
        href={link.href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        <Icon className="size-4.5" />
      </a>
    </Button>
  );
}

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {SOCIAL_LINKS.map((link) => (
        <li key={link.label}>
          <SocialLinkButton link={link} />
        </li>
      ))}
    </ul>
  );
}
