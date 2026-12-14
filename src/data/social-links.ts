import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { FabIcon, GithubIcon, LinkedinIcon } from "@/components/brand-icons";

import { FAB_STORE, SITE } from "./site";

export type SocialLink = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/enzohrrr",
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/enzo-herrera-gp/",
    icon: LinkedinIcon,
  },
  {
    label: `Fab store (${FAB_STORE.name})`,
    href: FAB_STORE.url,
    icon: FabIcon,
  },
  {
    label: "Email",
    href: `mailto:${SITE.email}`,
    icon: Mail,
  },
];
