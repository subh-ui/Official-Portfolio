import {
  Cloud,
  Code,
  Database,
  GitBranch,
  GithubLogo,
  Globe,
  Lightning,
  PaintBrush,
  TerminalWindow,
} from "@phosphor-icons/react";

export const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code,
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Responsive Web Design"],
  },
  {
    title: "Backend Development",
    icon: TerminalWindow,
    skills: ["PHP", "Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "Database Design"],
  },
  {
    title: "Tools and Platforms",
    icon: GitBranch,
    skills: ["Git", "GitHub", "Visual Studio Code", "Vite", "AWS Fundamentals"],
  },
];

export const skillIcons = {
  HTML5: Globe,
  CSS3: PaintBrush,
  JavaScript: Lightning,
  "React.js": Code,
  "Tailwind CSS": PaintBrush,
  "Responsive Web Design": Globe,
  PHP: Code,
  "Node.js": TerminalWindow,
  "Express.js": TerminalWindow,
  "REST APIs": Cloud,
  MySQL: Database,
  "Database Design": Database,
  Git: GitBranch,
  GitHub: GithubLogo,
  "Visual Studio Code": Code,
  Vite: Lightning,
  "AWS Fundamentals": Cloud,
};
