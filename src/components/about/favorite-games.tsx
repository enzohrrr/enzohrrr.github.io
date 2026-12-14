import Image from "next/image";

import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { FAVORITE_GAMES, type FavoriteGame } from "@/data/favorite-games";

const COVER_SIZES = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw";

function GameCover({ game }: { game: FavoriteGame }) {
  return (
    <figure className="group overflow-hidden rounded-xl border bg-card transition duration-300 hover:border-foreground/20 hover:shadow-lg motion-safe:hover:-translate-y-1">
      <div className="relative aspect-2/3 overflow-hidden">
        <Image
          src={game.image}
          alt={`${game.title} key visual`}
          fill
          sizes={COVER_SIZES}
          className="object-cover transition-transform duration-(--duration-zoom) motion-safe:group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent" />
      </div>
      <figcaption className="px-3 py-2.5 text-center text-sm font-medium">
        {game.title}
      </figcaption>
    </figure>
  );
}

export function FavoriteGames() {
  return (
    <section>
      <Reveal>
        <h2 className="section-title">Favorite games</h2>
        <p className="mt-2 text-muted-foreground">
          The games that shaped what I want to build, and the direction I&apos;m
          headed.
        </p>
      </Reveal>

      <Stagger className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {FAVORITE_GAMES.map((game, index) => (
          <StaggerItem key={game.title} index={index}>
            <GameCover game={game} />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
