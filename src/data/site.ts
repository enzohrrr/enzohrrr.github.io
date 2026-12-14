const DEFAULT_SITE_URL = "https://enzohrrr.github.io";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? DEFAULT_SITE_URL;

export const SITE = {
  url: siteUrl,
  name: "Enzo Herrera",
  role: "Game Programmer",
  tagline:
    "Game programmer specialized in C++, Unreal Engine, multiplayer, and modular gameplay frameworks.",
  intro:
    "I build multiplayer systems and reusable gameplay frameworks in C++ on Unreal Engine.",
  availability: "Available for new opportunities",
  email: "herrera.enzo26@gmail.com",
  location: "France",
  photo: "/images/enzo-herrera.webp",
} as const;

export const FAB_STORE = {
  name: "BlueEdge",
  url: "https://www.fab.com/sellers/BlueEdge",
} as const;
