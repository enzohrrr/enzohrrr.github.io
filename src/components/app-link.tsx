import Link from "next/link";
import type { ComponentProps } from "react";

export function AppLink({ href = "", ...props }: ComponentProps<"a">) {
  const isSitePath = href.startsWith("/");
  const isPageAnchor = href.startsWith("#");

  if (isSitePath) return <Link href={href} {...props} />;
  if (isPageAnchor) return <a href={href} {...props} />;

  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}
