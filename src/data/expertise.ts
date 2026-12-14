import { Boxes, Cpu, Gamepad2, Network, type LucideIcon } from "lucide-react";

export type ExpertiseArea = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    title: "C++ & Gameplay Programming",
    description:
      "Gameplay systems, UI, and component-based architecture in C++ and Blueprints.",
    icon: Cpu,
  },
  {
    title: "Unreal Engine",
    description: "Plugins, tools, and gameplay systems on Unreal Engine 4 and 5.",
    icon: Gamepad2,
  },
  {
    title: "Multiplayer & Networking",
    description:
      "Server-authoritative design, replication, and client-server architecture.",
    icon: Network,
  },
  {
    title: "Frameworks & Architecture",
    description:
      "Modular frameworks built on fragment composition, gameplay tags, and GAS.",
    icon: Boxes,
  },
];
