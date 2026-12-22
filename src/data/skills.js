import {
  CloudIcon,
  CodeIcon,
  DatabaseIcon,
  GitBranchIcon,
  GlobeIcon,
  LightningIcon,
  PaintBrushIcon,
  TerminalWindowIcon,
} from "@phosphor-icons/react";

export const skillGroups = [
  {
    title: "Frontend Development",
    icon: CodeIcon,
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Responsive Web Design"],
  },
  {
    title: "Backend Development",
    icon: TerminalWindowIcon,
    skills: ["PHP", "Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    icon: DatabaseIcon,
    skills: ["MySQL", "Database Design"],
  },
  {
    title: "Tools and Platforms",
    icon: GitBranchIcon,
    skills: ["Git", "GitHub", "Vite", "AWS Fundamentals"],
  },
];

export const skillIcons = {
  HTML5: GlobeIcon,
  CSS3: PaintBrushIcon,
  JavaScript: LightningIcon,
  "React.js": CodeIcon,
  "Tailwind CSS": PaintBrushIcon,
  "Responsive Web Design": GlobeIcon,
  PHP: CodeIcon,
  "Node.js": TerminalWindowIcon,
  "Express.js": TerminalWindowIcon,
  "REST APIs": CloudIcon,
  MySQL: DatabaseIcon,
  "Database Design": DatabaseIcon,
  Git: GitBranchIcon,
  Vite: LightningIcon,
  "AWS Fundamentals": CloudIcon,
};

export const skillStackIcons = {
  HTML5: "html5",
  CSS3: "css3",
  JavaScript: "js",
  "React.js": "react",
  "Tailwind CSS": "tailwindcss",
  PHP: "php",
  "Node.js": "nodejs",
  MySQL: "mysql",
  Git: "git",
  GitHub: "github",
  "Visual Studio Code": "vscode",
  Vite: "vitejs",
  "AWS Fundamentals": "aws",
};
