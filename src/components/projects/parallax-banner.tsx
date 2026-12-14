import Image from "next/image";

export function ParallaxBanner({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-(--banner-height) w-full overflow-hidden">
      <div className="parallax-drift absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          preload
          sizes="100vw"
          className="animate-banner-settle object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/70 to-background/20" />
    </div>
  );
}
