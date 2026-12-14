import { Reveal } from "@/components/motion";
import type { ProjectVideo } from "@/content-layer/schema";

function VideoPlayer({ video }: { video: ProjectVideo }) {
  return (
    <figure>
      {video.title && (
        <h3 className="mb-3 text-lg font-semibold tracking-tight">
          {video.title}
        </h3>
      )}

      <div className="overflow-hidden rounded-xl border bg-muted">
        <video
          className="aspect-video w-full"
          controls
          playsInline
          preload={video.poster ? "none" : "metadata"}
          poster={video.poster}
        >
          <source src={video.src} type="video/mp4" />
        </video>
      </div>

      {video.caption && (
        <figcaption className="mt-3 text-sm text-muted-foreground">
          {video.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function ProjectVideos({ videos }: { videos: ProjectVideo[] }) {
  if (videos.length === 0) return null;

  return (
    <Reveal>
      <section>
        <h2 className="section-title">Gameplay in motion</h2>
        <div className="mt-6 space-y-10">
          {videos.map((video) => (
            <VideoPlayer key={video.src} video={video} />
          ))}
        </div>
      </section>
    </Reveal>
  );
}
