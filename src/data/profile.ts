import type { NavigationItem, Profile } from "./types";

export const profile: Profile = {
  name: "Logan Nester",
  role: "IT Support Analyst at KMK Law",
  location: "Cincinnati, Ohio",
  headline: "Systems Administration / Infrastructure / AI-Assisted Development",
  summary:
    "IT Support Analyst working across help desk support and systems administration.",
  about: [
    "I'm Logan Nester, an IT Support Analyst at KMK Law in Cincinnati. I handle day-to-day help desk work, from troubleshooting Windows issues to helping staff with accounts, printers, and phones.",
    "I also work alongside our systems administrator, deploying Windows devices and updates through SCCM, maintaining Group Policy, and managing user and computer accounts in Active Directory. Before KMK, I supported schools at Monroe and Wyoming.",
    "I like getting thrown into problems I haven't seen before, figuring them out, and learning something new along the way.",
  ],
  email: "lrnester1@gmail.com",
  phone: "(513) 289-8453",
  resumePath: "/resume.pdf",
  socialLinks: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/logan-nester-2651a5a0/",
    },
    {
      label: "GitHub",
      url: "https://github.com/logdenmorrow",
    },
  ],
};

export const navigation: NavigationItem[] = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
