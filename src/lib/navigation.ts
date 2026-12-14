const HOME_PATH = "/";

export function isNavigationItemActive(pathname: string, href: string): boolean {
  if (href === HOME_PATH) return pathname === HOME_PATH;

  return pathname === href || pathname.startsWith(`${href}/`);
}
