import type { NavigationItem, Profile } from "./types";

export const profile: Profile = {
  name: "Logan Nester",
  role: "Technology Coordinator",
  location: "Cincinnati, Ohio",
  headline: "Systems Administration / Infrastructure / AI-Assisted Development",
  summary:
    "Technology Coordinator who likes solving problems, building things, and learning as I go.",
  about: [
    "I'm Logan Nester, a Technology Coordinator for a school district in the Cincinnati area. My job can be anything from replacing a broken Chromebook screen to rebuilding SIS imports so student data flows cleanly into district apps.",
    "I also spend a lot of time doing junior sysadmin work, building GPOs, deploying software through SCCM, creating driver packages for PXE imaging, and recently building a full task sequence for a new gaming lab.",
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
