export const sections = [
  {
    slug: "dashboard",
    title: "Home",
    icon: "home",
    description: "Your studio at a glance.",
  },
  {
    slug: "resources",
    title: "Resources",
    icon: "folder",
    description: "The forms, templates, and references you reach for.",
  },
  {
    slug: "how-to",
    title: "How-To",
    icon: "book",
    description: "A little guidance for the everyday.",
  },
  {
    slug: "calendar",
    title: "Calendar",
    icon: "calendar",
    description: "Make room for what is coming up.",
  },
  {
    slug: "people",
    title: "People",
    icon: "people",
    description: "Good work begins with the right connection.",
  },
  {
    slug: "talk-story",
    title: "Talk Story",
    icon: "message",
    description: "Stories and updates from across the studio.",
  },
  {
    slug: "start-here",
    title: "Start Here",
    icon: "sparkles",
    description: "Find your feet. Meet your studio.",
  },
  {
    slug: "protocols",
    title: "Project Protocols",
    icon: "layers",
    description: "A shared guide through the project journey.",
  },
];
export const resources = [
  {
    title: "Fee proposal template",
    category: "Project templates",
    description: "A starting point for scope and fee conversations.",
    section: "resources",
  },
  {
    title: "Fee worksheet",
    category: "Project templates",
    description: "Organize fee assumptions before review.",
    section: "resources",
  },
  {
    title: "Employee plan",
    category: "People & culture",
    description: "A space for development goals and next steps.",
    section: "resources",
  },
  {
    title: "Employee handbook",
    category: "People & culture",
    description: "An introduction to studio life and shared practices.",
    section: "resources",
  },
];
export const events = [
  {
    day: "08",
    month: "DEC",
    title: "Studio check-in",
    time: "9:00 – 9:30 AM",
    category: "Studio",
    description:
      "A moment to connect, share priorities, and look ahead together.",
  },
  {
    day: "10",
    month: "DEC",
    title: "New hire orientation",
    time: "10:00 – 11:00 AM",
    category: "Onboarding",
    description: "An introduction to our people, tools, and ways of working.",
  },
  {
    day: "15",
    month: "DEC",
    title: "Project review",
    time: "2:00 – 3:00 PM",
    category: "Studio",
    description:
      "Bring ideas and questions for a collaborative project conversation.",
  },
];
export const people = [
  {
    name: "Maya Kim",
    initials: "MK",
    role: "Project Architect",
    team: "Architecture & Interiors",
    days: "Mon, Tue, Thu",
    detail: "Design coordination and project review",
  },
  {
    name: "Leilani Cruz",
    initials: "LC",
    role: "Project Coordinator",
    team: "Studio Operations",
    days: "Mon, Wed, Thu",
    detail: "Staff resources and onboarding",
  },
];
export const protocols = [
  { title: "Project Initiation", id: "project-initiation" },
  { title: "RFQ Process", id: "rfq-process" },
  { title: "Fee Proposal", id: "fee-proposal" },
  {
    title: "Contract Execution and Budget Population",
    id: "contract-execution",
  },
  {
    title: "Ajera Project Management and Maintenance",
    id: "ajera-project-management",
  },
];

export const searchItems = [
  ...sections.map((s) => ({
    title: s.title,
    category: "Studio area",
    href: `/${s.slug}`,
  })),
  ...resources.map((r) => ({
    title: r.title,
    category: r.category,
    href: "/resources",
  })),
  { title: "Ajera timesheets", category: "How-To", href: "/how-to" },
  ...protocols.map(({ title, id }) => ({
    title,
    category: "Project Protocols",
    href: `/protocols#${id}`,
  })),
  ...people.map((p) => ({ title: p.name, category: p.team, href: "/people" })),
];
