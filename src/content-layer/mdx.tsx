import Image from "next/image";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { Children, type ComponentProps, type ReactNode } from "react";

import { cn, slugify } from "@/lib/utils";

const LINK_CLASSES =
  "font-medium text-brand underline underline-offset-4 decoration-brand/40 transition-colors hover:decoration-brand";

function getHeadingText(children: ReactNode): string {
  return Children.toArray(children)
    .map((child) => (typeof child === "string" ? child : ""))
    .join("");
}

function MdxLink({ className, href = "", ...props }: ComponentProps<"a">) {
  const classes = cn(LINK_CLASSES, className);
  const isSitePath = href.startsWith("/");
  const isPageAnchor = href.startsWith("#");

  if (isSitePath) return <Link href={href} className={classes} {...props} />;
  if (isPageAnchor) return <a href={href} className={classes} {...props} />;

  return (
    <a
      href={href}
      className={classes}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  );
}

type MdxFigureProps = {
  src: string;
  alt: string;
  width: string;
  height: string;
  caption?: string;
};

function MdxFigure({ src, alt, width, height, caption }: MdxFigureProps) {
  return (
    <figure className="my-8">
      <Image
        src={src}
        alt={alt}
        width={Number(width)}
        height={Number(height)}
        className="h-auto max-w-full rounded-lg border"
      />
      {caption && (
        <figcaption className="mt-3 max-w-prose text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

const MDX_COMPONENTS = {
  Figure: MdxFigure,
  h2: ({ className, children, ...props }: ComponentProps<"h2">) => (
    <h2
      id={slugify(getHeadingText(children))}
      className={cn("section-title mt-14 mb-4 scroll-mt-28 first:mt-0", className)}
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ className, ...props }: ComponentProps<"h3">) => (
    <h3
      className={cn(
        "mt-10 mb-3 scroll-mt-28 text-lg font-semibold tracking-tight",
        className
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }: ComponentProps<"p">) => (
    <p
      className={cn(
        "max-w-prose leading-relaxed text-muted-foreground [&:not(:first-child)]:mt-5",
        className
      )}
      {...props}
    />
  ),
  a: MdxLink,
  ul: ({ className, ...props }: ComponentProps<"ul">) => (
    <ul
      className={cn(
        "my-5 ml-5 max-w-prose list-disc space-y-2 text-muted-foreground marker:text-brand/60",
        className
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }: ComponentProps<"ol">) => (
    <ol
      className={cn(
        "my-5 ml-5 max-w-prose list-decimal space-y-2 text-muted-foreground",
        className
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }: ComponentProps<"li">) => (
    <li className={cn("pl-1.5 leading-relaxed", className)} {...props} />
  ),
  blockquote: ({ className, ...props }: ComponentProps<"blockquote">) => (
    <blockquote
      className={cn(
        "my-6 max-w-prose rounded-r-lg border-l-2 border-brand/60 bg-muted/40 py-3 pr-4 pl-5 text-foreground/90 italic",
        className
      )}
      {...props}
    />
  ),
  code: ({ className, ...props }: ComponentProps<"code">) => (
    <code
      className={cn(
        "rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground",
        className
      )}
      {...props}
    />
  ),
  pre: ({ className, ...props }: ComponentProps<"pre">) => (
    <pre
      className={cn(
        "my-6 overflow-x-auto rounded-xl border bg-muted/60 p-4 font-mono text-sm leading-relaxed",
        "[&>code]:rounded-none [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[1em]",
        className
      )}
      {...props}
    />
  ),
  hr: ({ className, ...props }: ComponentProps<"hr">) => (
    <hr className={cn("my-10 border-border", className)} {...props} />
  ),
  strong: ({ className, ...props }: ComponentProps<"strong">) => (
    <strong className={cn("font-semibold text-foreground", className)} {...props} />
  ),
  table: ({ className, ...props }: ComponentProps<"table">) => (
    <div className="my-6 w-full overflow-x-auto">
      <table className={cn("w-full border-collapse text-sm", className)} {...props} />
    </div>
  ),
  th: ({ className, ...props }: ComponentProps<"th">) => (
    <th
      className={cn("border-b px-2 py-2 text-left font-semibold sm:px-4", className)}
      {...props}
    />
  ),
  td: ({ className, ...props }: ComponentProps<"td">) => (
    <td
      className={cn("border-b px-2 py-2 text-muted-foreground sm:px-4", className)}
      {...props}
    />
  ),
};

export async function MdxContent({ source }: { source: string }) {
  const { content } = await compileMDX({
    source,
    components: MDX_COMPONENTS,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
  });

  return content;
}
