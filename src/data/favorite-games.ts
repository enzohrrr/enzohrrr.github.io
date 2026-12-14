export type FavoriteGame = {
  title: string;
  image: string;
};

const COVERS_DIRECTORY = "/images/about";

export const FAVORITE_GAMES: FavoriteGame[] = [
  { title: "Dark Souls III", image: `${COVERS_DIRECTORY}/dark-souls-3.webp` },
  { title: "Elden Ring", image: `${COVERS_DIRECTORY}/elden-ring.webp` },
  {
    title: "Clair Obscur: Expedition 33",
    image: `${COVERS_DIRECTORY}/clair-obscur.webp`,
  },
  {
    title: "Dark Souls: Remastered",
    image: `${COVERS_DIRECTORY}/dark-souls-remastered.webp`,
  },
  {
    title: "Elden Ring Nightreign",
    image: `${COVERS_DIRECTORY}/elden-ring-nightreign.webp`,
  },
  {
    title: "The Witcher 3: Wild Hunt",
    image: `${COVERS_DIRECTORY}/the-witcher-3.webp`,
  },
  { title: "Devil May Cry 5", image: `${COVERS_DIRECTORY}/devil-may-cry-5.webp` },
  {
    title: "Granblue Fantasy: Relink",
    image: `${COVERS_DIRECTORY}/granblue-relink.webp`,
  },
  {
    title: "Monster Hunter World: Iceborne",
    image: `${COVERS_DIRECTORY}/monster-hunter-world.webp`,
  },
  {
    title: "Monster Hunter Wilds",
    image: `${COVERS_DIRECTORY}/monster-hunter-wilds.webp`,
  },
  { title: "Hollow Knight", image: `${COVERS_DIRECTORY}/hollow-knight.webp` },
  {
    title: "Heroes of Might and Magic III",
    image: `${COVERS_DIRECTORY}/heroes-might-magic.webp`,
  },
];
