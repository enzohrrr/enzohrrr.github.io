import type { Metadata } from "next";

import { FabIcon } from "@/components/brand-icons";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { getAllProducts } from "@/content-layer/projects";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description: `Unreal Engine plugins I build and publish on Fab as ${siteConfig.fabStore.name}.`,
  path: "/products",
});

export default function ProductsPage() {
  const products = getAllProducts();
  const { fabStore } = siteConfig;

  return (
    <Container className="py-16 md:py-24">
      <FadeIn>
        <header className="max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand">
            Plugins
          </p>
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Products
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Unreal Engine plugins I build and publish on Fab as {fabStore.name},
            each with its documentation.
          </p>
          <Button asChild size="lg" className="mt-7">
            <a href={fabStore.url} target="_blank" rel="noopener noreferrer">
              <FabIcon className="size-4" />
              {fabStore.name} on Fab
            </a>
          </Button>
        </header>
      </FadeIn>

      <FadeIn delay={0.1} className="mt-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProjectCard key={product.slug} project={product} />
          ))}
        </div>
      </FadeIn>
    </Container>
  );
}
