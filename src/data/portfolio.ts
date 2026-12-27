import githubStats from "@/data/github-stats.json";
import { careerHighlights } from "@/data/career-highlights";

export const profile = {
  name: "Manish Chaudhary",
  role: "Software Developer",
  location: "Faridabad, India",
  email: "manishchaudharyttt@gmail.com",
  github: "https://github.com/techmannih",
  linkedin: "https://www.linkedin.com/in/techmannih/",
};
export type Work = {
  slug: string;
  company: string;
  role: string;
  period: string;
  mark: string;
  summary: string;
  tags: string[];
  roles: { title: string; period: string; description: string }[];
  highlights: string[];
  links: { label: string; url: string }[];
};
export const experiences: Work[] = [
  {
    slug: "tscircuit",
    company: "tscircuit",
    role: "Software Developer",
    period: careerHighlights.tscircuitDeveloperPeriod,
    mark: "ts",
    summary: `I build tools for circuit design, component selection and PCB visualization. Since December 2024, I’ve contributed ${githubStats.tscircuit.displayCount} merged pull requests across my roles as a contributor, maintainer and software developer.`,
    tags: ["TypeScript", "React", "Node.js", "APIs", "Testing"],
    roles: [
      {
        title: "Software Developer",
        period: careerHighlights.tscircuitDeveloperPeriod,
        description:
          "I build React and TypeScript interfaces, integrate supplier APIs and develop tools for inspecting and exporting circuit designs.",
      },
      {
        title: "Open-Source Maintainer",
        period: "Nov 2025 – Apr 2026",
        description:
          "Reviewed changes, maintained shared APIs and improved regression coverage across packages.",
      },
      {
        title: "Open-Source Contributor",
        period: "Dec 2024 – Oct 2025",
        description:
          "Contributed features, bug fixes, tests and documentation across the ecosystem.",
      },
    ],
    highlights: [
      "Built a React and Express comparison tool that flags mismatched pins even when two component footprints look identical.",
      "Extended TI Block Builder with an editable rearview mirror circuit using React Flow and TypeScript. Fixed code generation for nested Texas Instruments components.",
      "Integrated pricing and stock APIs into System Block Designer. Removed duplicate requests and kept parts visible when suppliers failed to respond.",
      "Reduced the obstacle count from 1,430 to 475 in a PCB routing test and closed gaps along keepout boundaries.",
      "Aligned Canvas and SVG rendering in PCB Viewer and automated regression tests with GitHub Actions.",
      "Listed in CODEOWNERS for footprinter, jscad-electronics, schematic-symbols and circuit-to-canvas.",
    ],
    links: [
      {
        label: `${githubStats.tscircuit.displayCount} merged PRs`,
        url: githubStats.tscircuit.url,
      },
      {
        label: "Comparison application",
        url: "https://github.com/techmannih/footprinter-jlcpcb-validator",
      },
      {
        label: "TI Block Builder",
        url: "https://github.com/tscircuit/ti/pull/189",
      },
      {
        label: "PCB routing fix",
        url: "https://github.com/tscircuit/core/pull/4669",
      },
      {
        label: "Renderer regression tests",
        url: "https://github.com/tscircuit/circuit-to-canvas/pull/308",
      },
      {
        label: "CODEOWNERS example",
        url: "https://github.com/tscircuit/footprinter/blob/HEAD/.github/CODEOWNERS",
      },
    ],
  },
  {
    slug: "antiwork",
    company: "Antiwork",
    role: "Software Developer",
    period: "Aug – Sep 2025",
    mark: "AW",
    summary:
      "Added customer-specific tool caching to Helper and corrected board note counts in Gumboard.",
    tags: [
      "TypeScript",
      "Next.js",
      "PostgreSQL",
      "Drizzle ORM",
      "Vitest",
      "Playwright",
    ],
    roles: [
      {
        title: "Software Developer",
        period: "Aug – Sep 2025",
        description:
          "Developed Helper client-tool workflows and contributed API and interface fixes to Gumboard.",
      },
    ],
    highlights: [
      "Developed client-tool caching and retrieval for Helper using TypeScript, Next.js, PostgreSQL and Drizzle ORM, with customer-specific records and a global fallback.",
      "Extended chat APIs, the client SDK and React hooks to pass tool scope through conversation workflows; added Vitest coverage for cache storage, cleanup, fallback retrieval and request handling.",
      "Corrected Gumboard board-note counts to exclude archived and deleted records, added a Playwright end-to-end regression test, and fixed empty-state positioning.",
    ],
    links: [],
  },
  {
    slug: "prodigal-ai",
    company: "Prodigal AI",
    role: "Gen AI Web Intern",
    period: "Sep – Nov 2024",
    mark: "PA",
    summary:
      "Developed frontend features and API integrations for Voyex and Conch ERP business workflows.",
    tags: ["React", "Next.js", "TypeScript", "API integration"],
    roles: [
      {
        title: "Gen AI Web Intern",
        period: "Sep – Nov 2024",
        description:
          "Worked on web application features and business workflow integrations.",
      },
    ],
    highlights: [
      "Implemented React, Next.js and TypeScript frontend features for Voyex and Conch ERP.",
      "Connected application interfaces to APIs supporting the products’ business workflows.",
    ],
    links: [
      { label: "Voyex repository", url: "https://github.com/techmannih/voyex" },
    ],
  },
];
export type Project = {
  slug: string;
  name: string;
  kind: string;
  year: string;
  summary: string;
  tags: string[];
  visual: string;
  problem: string;
  approach: string;
  outcomes: string[];
  links: { label: string; url: string }[];
  note?: string;
};
export const products: Project[] = [
  {
    slug: "supportdesk",
    name: "SupportDesk",
    kind: "Customer support platform",
    year: "2026",
    summary:
      "A shared ticket inbox and customer portal that keep conversations, assignments and internal notes in one workspace.",
    tags: ["Next.js", "React", "Node.js", "PostgreSQL", "Drizzle ORM"],
    visual: "supportdesk",
    problem:
      "Small support teams need to manage customer requests without losing ownership or exposing internal conversations. Customers should see their own tickets, while agents need a shared view of the work.",
    approach:
      "Built a Next.js application with a Node.js API, workspace memberships and role-based authorization. The inbox connects ticket assignment, public replies and private notes; the customer portal gives each customer access to their own requests. A Drizzle data layer supports PostgreSQL and a local SQLite setup.",
    outcomes: [
      "Workspace creation, expiring agent invitations and session-based access for owners, agents and customers.",
      "Ticket search, status and priority filters, assignee filters and cursor-based pagination.",
      "Public replies, staff-only notes, activity history and a ticket lifecycle that reopens resolved requests after a customer follow-up.",
      "A help library with draft, published and archived articles.",
      "Atomic ticket updates and idempotent mutations, with integration and browser tests covering access boundaries and support workflows.",
    ],
    links: [
      {
        label: "View source",
        url: "https://github.com/techmannih/supportdesk",
      },
      { label: "Live demo", url: "https://supportdesk-802.pages.dev" },
    ],
    note: "Source available on GitHub. Cover: SupportDesk homepage screenshot.",
  },
  {
    slug: "hookrelay",
    name: "HookRelay",
    kind: "Webhook delivery platform",
    year: "2026",
    summary:
      "An event API and delivery console with signed webhooks, durable retries and a clear history of every attempt.",
    tags: ["TypeScript", "Node.js", "PostgreSQL", "Redis", "BullMQ"],
    visual: "hookrelay",
    problem:
      "A webhook can fail after an event is accepted, and a retry can create duplicate processing. Developers need durable delivery, authenticated requests and enough history to diagnose and replay failures.",
    approach:
      "Built a Next.js console and Node.js API backed by PostgreSQL, with a transactional outbox and a separate delivery worker. Redis and BullMQ handle queued work. Idempotency keys prevent duplicate event creation, while worker leases support recovery when a process stops mid-delivery.",
    outcomes: [
      "Workspace-scoped API keys, endpoint subscriptions and an event API that saves events and outbox records in one transaction.",
      "Timestamped HMAC signatures, encrypted signing secrets and receiver-side event deduplication.",
      "Bounded exponential retries for transient failures, with response codes, durations and errors recorded for each attempt.",
      "Manual replay that preserves the event identity and keeps earlier attempt history intact.",
      "Integration tests for PostgreSQL, Redis/BullMQ, worker recovery and the signed receiver flow.",
    ],
    links: [
      {
        label: "View source",
        url: "https://github.com/techmannih/hookrelay",
      },
      { label: "Live demo", url: "https://hookrelay-d0e.pages.dev" },
    ],
    note: "The demo sends webhooks to approved built-in receivers. Source available on GitHub. Cover: HookRelay delivery overview screenshot.",
  },
];
export const stack = [
  { name: "Languages", items: ["TypeScript", "JavaScript"] },
  {
    name: "Frontend",
    items: ["React", "Next.js", "HTML & CSS", "Tailwind CSS"],
  },
  {
    name: "Backend & data",
    items: ["Node.js", "Express", "REST APIs", "MongoDB"],
  },
  {
    name: "Quality",
    items: [
      "Playwright",
      "Regression tests",
      "Visual snapshots",
      "Type checking",
    ],
  },
  {
    name: "Developer tooling",
    items: ["Git", "GitHub Actions", "CLI workflows", "Package integration"],
  },
  { name: "Visual interfaces", items: ["Canvas", "SVG", "Three.js", "WebGPU"] },
];
