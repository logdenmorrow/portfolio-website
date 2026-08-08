import type { Skill } from "./types";

export const skills: Skill[] = [
  {
    name: "Active Directory",
    category: "Systems & Endpoint Management",
    relatedExperienceIds: ["monroe", "wyoming"],
  },
  {
    name: "Group Policy",
    category: "Systems & Endpoint Management",
    relatedProjectIds: ["sccm-deployment"],
  },
  {
    name: "SCCM/MECM",
    category: "Systems & Endpoint Management",
    relatedProjectIds: ["sccm-deployment"],
  },
  {
    name: "Windows 10/11",
    category: "Systems & Endpoint Management",
    relatedProjectIds: ["sccm-deployment"],
  },
  { name: "Windows Server", category: "Systems & Endpoint Management" },
  {
    name: "Google Admin",
    category: "Systems & Endpoint Management",
    relatedExperienceIds: ["monroe"],
  },
  {
    name: "PXE",
    category: "Deployment & Automation",
    relatedProjectIds: ["sccm-deployment"],
  },
  {
    name: "Task Sequences",
    category: "Deployment & Automation",
    relatedProjectIds: ["sccm-deployment"],
  },
  {
    name: "Driver Packages",
    category: "Deployment & Automation",
    relatedProjectIds: ["sccm-deployment"],
  },
  {
    name: "Application Deployment",
    category: "Deployment & Automation",
    relatedProjectIds: ["sccm-deployment"],
  },
  { name: "PowerShell", category: "Deployment & Automation" },
  { name: "GAM", category: "Deployment & Automation" },
  { name: "DHCP", category: "Networking & Infrastructure" },
  { name: "DNS", category: "Networking & Infrastructure" },
  { name: "VLANs", category: "Networking & Infrastructure" },
  { name: "Wi-Fi Troubleshooting", category: "Networking & Infrastructure" },
  { name: "Switch Management", category: "Networking & Infrastructure" },
  {
    name: "WireGuard",
    category: "Networking & Infrastructure",
    relatedProjectIds: ["home-lab"],
  },
  { name: "Hyper-V", category: "Networking & Infrastructure" },
  {
    name: "Unraid",
    category: "Self-Hosting & Development",
    relatedProjectIds: ["home-lab"],
  },
  {
    name: "Docker",
    category: "Self-Hosting & Development",
    relatedProjectIds: ["home-lab"],
  },
  {
    name: "Git/GitHub",
    category: "Self-Hosting & Development",
    relatedProjectIds: ["narrow-path"],
  },
  {
    name: "Supabase",
    category: "Self-Hosting & Development",
    relatedProjectIds: ["narrow-path"],
  },
  {
    name: "Next.js",
    category: "Self-Hosting & Development",
    relatedProjectIds: ["narrow-path"],
  },
  {
    name: "AI-Assisted Development",
    category: "Self-Hosting & Development",
    relatedProjectIds: ["narrow-path"],
  },
];

export const skillCategoryOrder: Skill["category"][] = [
  "Systems & Endpoint Management",
  "Deployment & Automation",
  "Networking & Infrastructure",
  "Self-Hosting & Development",
];
