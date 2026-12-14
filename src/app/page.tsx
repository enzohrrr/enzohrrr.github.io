import { Cta } from "@/components/home/cta";
import { Expertise } from "@/components/home/expertise";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { PersonJsonLd } from "@/components/seo/json-ld";
import { getFeaturedProjects } from "@/content-layer/projects";

export default function HomePage() {
  const featured = getFeaturedProjects(3);

  return (
    <>
      <PersonJsonLd />
      <Hero />
      <FeaturedProjects projects={featured} />
      <Expertise />
      <Cta />
    </>
  );
}
