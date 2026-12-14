export type TimelineEntry = {
  period: string;
  title: string;
  organization: string;
  detail?: string;
};

export const EXPERIENCE: TimelineEntry[] = [
  {
    period: "2025 – Present",
    title: "Game Programmer",
    organization: "Legion: We Are Many",
    detail:
      "Building the Mirage Game Framework (MGF), a modular, server-authoritative gameplay framework for Unreal Engine 5.8, and the games built on it.",
  },
  {
    period: "2023 – 2024",
    title: "Online Programming Intern",
    organization: "GENEZ",
    detail:
      "Multiplayer networking and online programming with Mirror & FizzySteamworks.",
  },
  {
    period: "2019",
    title: "Observation Internship",
    organization: "6tematik",
    detail: "First hands-on exposure to a software development studio.",
  },
];

export const EDUCATION: TimelineEntry[] = [
  {
    period: "2025",
    title: "Bachelor's Degree in Technical Game Design",
    organization: "ICAN Lyon",
  },
  {
    period: "2021",
    title: "General Baccalaureate",
    organization: "Computer Science, Mathematics & English focus",
  },
];
