import { Buildings, CloudSun, Globe } from "@phosphor-icons/react";

export const projects = [
  {
    name: "UNCHARTED",
    category: "Campus Lost and Found Management System",
    description:
      "UNCHARTED is a campus lost-and-found management platform designed to connect students and college administrators through verified reports, claim management and a transparent recovery workflow.",
    technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    icon: Buildings,
    repository: null,
  },
  {
    name: "Hotel Elara",
    category: "Hospitality Web Application",
    description:
      "Hotel Elara is a hotel-focused digital experience designed to present property information and guest-facing interactions through a clean, responsive and user-friendly interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    icon: Globe,
    repository: null,
  },
  {
    name: "Weather API",
    category: "API Integration",
    description:
      "A weather application that integrates an external weather API to retrieve and display current weather information through a simple and responsive interface.",
    technologies: ["JavaScript", "REST API", "HTML", "CSS"],
    icon: CloudSun,
    repository: "https://github.com/subh-ui/API-Mini-Projects/tree/main/WeatherApi",
    liveDemo: "https://weatherlivecast.netlify.app/",
  },
];
