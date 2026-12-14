import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { SocialLinks } from "@/components/layout/social-links";
import { NAVIGATION_ITEMS } from "@/data/navigation";
import { SITE } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t">
      <Container className="flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <Logo />
          <p className="mt-2 text-sm text-muted-foreground">
            {SITE.role} · {SITE.location}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {NAVIGATION_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block text-sm text-muted-foreground transition-colors hover:text-foreground pointer-coarse:min-w-11 pointer-coarse:py-3 pointer-coarse:text-center"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks />
      </Container>

      <Container className="pb-8">
        <p className="text-center text-xs text-muted-foreground">
          © {currentYear} {SITE.name}. Built with Next.js & Tailwind CSS.
        </p>
      </Container>
    </footer>
  );
}
