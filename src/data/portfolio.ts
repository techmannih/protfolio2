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
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Drizzle ORM",
    ],
    visual: "supportdesk",
    problem:
      "Small support teams need to manage customer requests without losing ownership or exposing internal conversations. Customers should see their own tickets, while agents need a shared view of the work.",
    approach:
      "I built the inbox and portal in Next.js with a Node.js API. The API checks workspace membership and role on every request. Agents can assign and prioritize tickets, while customers can only read their own requests. I used Drizzle ORM with PostgreSQL and added a local SQLite setup.",
    outcomes: [
      "Separated internal notes from public reply drafts. A browser regression test checks that switching editors keeps private text out of customer replies.",
      "Added ticket search, priority and assignee filters, cursor-based pagination and an activity history.",
      "Built expiring agent invitations and a help library where owners can draft, publish and archive articles.",
      "Measured 10.88 ms p95 latency across 300 first-page requests in a local PGlite benchmark. Six concurrent clients queried a 5,000-ticket workspace, fetching 30 tickets per request.",
    ],
    links: [
      {
        label: "View source",
        url: "https://github.com/techmannih/supportdesk",
      },
      { label: "Live demo", url: "https://supportdesk-802.pages.dev" },
      {
        label: "Benchmark",
        url: "https://github.com/techmannih/supportdesk/blob/main/docs/benchmark.md",
      },
    ],
    note: "The benchmark measures the request handler and database locally. It excludes network and browser time.",
  },
  {
    slug: "hookrelay",
    name: "HookRelay",
    kind: "Webhook delivery platform",
    year: "2026",
    summary:
      "An event API and delivery console with signed webhooks, durable retries and a clear history of every attempt.",
    tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "BullMQ"],
    visual: "hookrelay",
    problem:
      "A webhook can fail after an event is accepted, and a retry can create duplicate processing. Developers need durable delivery, authenticated requests and enough history to diagnose and replay failures.",
    approach:
      "I built a Next.js console and a Node.js API that stores events and pending deliveries together in PostgreSQL. A separate worker uses Redis and BullMQ to schedule retries. Idempotency keys prevent duplicate events, and the dashboard shows each delivery attempt.",
    outcomes: [
      "Added scoped API keys, timestamped HMAC signatures and duplicate detection at the receiver.",
      "Implemented exponential backoff and manual replay. Replaying a delivery preserves its event ID and attempt history.",
      "Simulated queue loss and verified that the worker recovered pending deliveries from PostgreSQL without duplicate receipts.",
      "Tested 112 events in a separate local benchmark. The receiver returned HTTP 503 on 32 first attempts. All 32 deliveries succeeded on retry.",
    ],
    links: [
      {
        label: "View source",
        url: "https://github.com/techmannih/hookrelay",
      },
      { label: "Live demo", url: "https://hookrelay-d0e.pages.dev" },
      {
        label: "Benchmark",
        url: "https://github.com/techmannih/hookrelay/blob/main/docs/benchmark.md",
      },
    ],
    note: "The demo sends webhooks to built-in receivers. The local retry benchmark used SQLite and a local HTTP receiver.",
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
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "PostgreSQL",
      "Drizzle ORM",
      "MongoDB",
      "Redis",
      "BullMQ",
    ],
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
