import { Cta } from "@/components/home/cta";
import { Expertise } from "@/components/home/expertise";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { PersonJsonLd } from "@/components/seo/json-ld";
import { getFeaturedProjects } from "@/content-layer/projects";

const FEATURED_PROJECT_LIMIT = 3;

export default function HomePage() {
  const featuredProjects = getFeaturedProjects(FEATURED_PROJECT_LIMIT);

  return (
    <>
      <PersonJsonLd />
      <Hero />
      <FeaturedProjects projects={featuredProjects} />
      <Expertise />
      <Cta />
    </>
  );
}
