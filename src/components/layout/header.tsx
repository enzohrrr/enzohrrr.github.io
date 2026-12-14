"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SocialLinks } from "@/components/layout/social-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { NAVIGATION_ITEMS, type NavigationItem } from "@/data/navigation";
import { useIsScrolledPast } from "@/hooks/use-is-scrolled-past";
import { isNavigationItemActive } from "@/lib/navigation";
import { cn } from "@/lib/utils";

function HeaderNavLink({
  item,
  isActive,
}: {
  item: NavigationItem;
  isActive: boolean;
}) {
  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group relative block rounded-md px-3 py-2 text-sm transition-colors pointer-coarse:py-3",
        isActive
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {item.label}
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-3 -bottom-px h-px transition-transform duration-300 motion-reduce:transition-none",
          isActive
            ? "scale-x-100 bg-brand"
            : "scale-x-0 bg-foreground/30 group-hover:scale-x-100"
        )}
      />
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const { sentinelRef, isScrolledPast } = useIsScrolledPast<HTMLSpanElement>();

  return (
    <>
      <span
        ref={sentinelRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-2 w-px"
      />

      <header
        className={cn(
          "sticky top-0 z-(--z-header) w-full border-b transition-colors duration-300",
          isScrolledPast
            ? "border-border bg-background/80 backdrop-blur-md"
            : "border-transparent bg-transparent"
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center transition-opacity hover:opacity-80 pointer-coarse:min-h-11"
          >
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.href}>
                  <HeaderNavLink
                    item={item}
                    isActive={isNavigationItemActive(pathname, item.href)}
                  />
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <SocialLinks className="hidden lg:flex" />
            <ThemeToggle />
            <MobileNav />
          </div>
        </Container>
      </header>
    </>
  );
}
