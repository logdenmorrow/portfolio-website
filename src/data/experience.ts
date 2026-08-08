import type { Experience } from "./types";

export const experience: Experience[] = [
  {
    organization: "Forward Edge",
    role: "Technology Coordinator",
    clientOrSite: "Monroe Local Schools",
    location: "Cincinnati, Ohio",
    dates: "May 2025 - Present",
    details: [
      "My job is a little bit of everything. Some days I'm fixing a Chromebook a student managed to destroy, and other days I'm working on SCCM deployments, Group Policy, account sync issues, printing systems, camera projects, or whatever else the district needs.",
      "The part I enjoy most is the more advanced systems work: building out deployments, fixing messy infrastructure, and taking on projects where I have to learn something new and figure it out as I go.",
    ],
    bullets: [
      "Reworked Active Directory and Google Admin structure to make account and device management cleaner.",
      "Built PaperCut FollowMe printing around staff prox badges so users could release jobs at multiple copiers.",
      "Built SCCM driver packages, PXE task sequences, and application deployments for new Windows devices.",
      "Led a roughly 40-camera refresh project across the district.",
    ],
  },
  {
    organization: "Forward Edge",
    role: "Onsite IT Technician",
    clientOrSite: "Wyoming City Schools",
    location: "Cincinnati, Ohio",
    dates: "February 2024 - May 2025",
    summary:
      "This was where I learned the fundamentals of school IT and got my first real hands-on networking experience.",
    details: [
      "Wyoming was where I really learned how broad school IT can be. I handled everything from password resets, account sync issues, projector and ViewBoard problems, phone extension changes, and staff/student device repairs to basic network troubleshooting.",
      "I also had switch access through PuTTY, so I could bounce AP or camera ports during troubleshooting and get some hands-on exposure to the network side instead of only escalating issues.",
      "The biggest thing I liked about that job was being part of a three-person team. Our lead tech had been there for more than 20 years, and being able to learn from someone with that much experience and bounce ideas off the team was a huge part of how I grew.",
    ],
    bullets: [],
  },
  {
    organization: "Additional Experience",
    role: "Previous employment",
    location: "Cincinnati, Ohio",
    dates: "Earlier roles",
    compact: true,
    bullets: [
      "Aero Fulfillment",
      "Target",
      "Micro Center",
      "Stone Creek Dining Company",
    ],
  },
];
