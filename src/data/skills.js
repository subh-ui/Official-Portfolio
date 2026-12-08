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
    title: "Frontend",
    icon: Code,
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Responsive Web Design"],
  },
  {
    title: "Backend",
    icon: TerminalWindow,
    skills: ["PHP", "Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "Database Design"],
  },
  {
    title: "Tools & platforms",
    icon: GitBranch,
    skills: ["Git", "GitHub", "VS Code", "Vite", "AWS Fundamentals"],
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
  "VS Code": Code,
  Vite: Lightning,
  "AWS Fundamentals": Cloud,
};
