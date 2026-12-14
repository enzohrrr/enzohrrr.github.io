export type SkillGroup = {
  name: string;
  skills: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Engines",
    skills: ["Unreal Engine 4 & 5", "Unity"],
  },
  {
    name: "Programming",
    skills: [
      "C++",
      "C#",
      "Blueprints",
      "Gameplay Systems",
      "UI Programming",
      "Online Programming",
    ],
  },
  {
    name: "Networking",
    skills: [
      "Replication",
      "Session Management",
      "Client-Server Architecture",
      "Lag Compensation",
      "Gameplay Synchronization",
      "Steam & EOS",
    ],
  },
  {
    name: "Practices",
    skills: [
      "Clean Architecture",
      "Data-Oriented Design",
      "Object Oriented Programming",
      "Composition over Inheritance",
      "Component-Based Design",
    ],
  },
  {
    name: "Tools & Workflow",
    skills: ["Git / GitHub", "Plastic SCM", "Jira", "HacknPlan"],
  },
  {
    name: "Versatility",
    skills: ["Game Design", "3D Modeling", "UI & UX"],
  },
];
