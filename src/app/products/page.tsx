import type { Metadata } from "next";

import { FabIcon } from "@/components/brand-icons";
import { Container } from "@/components/layout/container";
import { RiseIn } from "@/components/motion";
import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { getAllProducts } from "@/content-layer/projects";
import { FAB_STORE } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

const LIST_ENTRANCE_DELAY_MS = 100;

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description: `Unreal Engine plugins I build and publish on Fab as ${FAB_STORE.name}.`,
  path: "/products",
});

export default function ProductsPage() {
  const products = getAllProducts();

  return (
    <Container className="py-16 md:py-24">
      <RiseIn>
        <PageHeader
          eyebrow="Plugins"
          title="Products"
          lead={`Unreal Engine plugins I build and publish on Fab as ${FAB_STORE.name}, each with its documentation.`}
        >
          <Button asChild size="lg" className="mt-7">
            <a href={FAB_STORE.url} target="_blank" rel="noopener noreferrer">
              <FabIcon className="size-4" />
              {FAB_STORE.name} on Fab
            </a>
          </Button>
        </PageHeader>
      </RiseIn>

      <RiseIn delayMs={LIST_ENTRANCE_DELAY_MS} className="mt-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProjectCard
              key={product.slug}
              project={product}
              titleTag="h2"
              isAboveFold
            />
          ))}
        </div>
      </RiseIn>
    </Container>
  );
}
