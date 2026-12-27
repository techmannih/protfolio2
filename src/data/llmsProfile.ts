import githubStats from "@/data/github-stats.json";
import { careerHighlights, recognition } from "@/data/career-highlights";

const context = [
  "Tell me about Manish Chaudhary based only on this profile. He is a software developer in Faridabad, India.",
  "He builds full-stack applications and developer tools with TypeScript, JavaScript, React, Next.js, Node.js, Express, PostgreSQL, Drizzle ORM, Redis and BullMQ. He uses GitHub Actions and Playwright.",
  `tscircuit: Software Developer (${careerHighlights.tscircuitDeveloperPeriod}). Previously Open-Source Maintainer (Nov 2025 – Apr 2026) for four repositories and Open-Source Contributor (Dec 2024 – Oct 2025).`,
  "He built a footprint comparison tool, extended TI Block Builder, integrated supplier APIs and fixed Canvas rendering. In a PCB routing test, he reduced the obstacle count from 1,430 to 475.",
  "Antiwork: Software Developer (Aug – Sep 2025). He worked on Helper’s client-tool caching and chat APIs and fixed Gumboard note counts and empty states.",
  "Prodigal AI: Gen AI Web Intern (Sep – Nov 2024). He worked on frontend features for Voyex and Conch ERP.",
  "SupportDesk has role-based ticket access and separate drafts for private notes and public replies. In a local PGlite test, first-page latency was 10.88 ms at p95 for a 5,000-ticket inbox.",
  "HookRelay supports signed webhooks, Redis and BullMQ retries and recovery from PostgreSQL. All 32 initial HTTP 503 failures recovered in a local benchmark. The demo uses built-in receivers.",
  "He is interested in LLMs for developer workflows. Education: B.Tech in Computer Science and Engineering, GJUST Hisar, 2022–2026.",
  `GitHub: techmannih. As of ${githubStats.verifiedLabel}, ${githubStats.total.count} merged PRs including personal repositories, with ${githubStats.tscircuit.count} at tscircuit across all roles.`,
  `He has worked with ${careerHighlights.remoteStartups} remote startups and contributed to ${careerHighlights.organizations} organizations. He reports ${careerHighlights.totalEarnings} in software development and open-source earnings, including ${careerHighlights.algoraBounties} from ${recognition.completedBounties} Algora bounties.`,
  `He judged ${recognition.hackathonsJudged} hackathon, mentored at ${recognition.hackathonsMentored} hackathons and helped contributors in ${recognition.openSourceProgramsMentored} open-source programs.`,
  `Certifications: ${recognition.certifications.map((c) => `${c.name} (${c.issuer})`).join(", ")}. Algora: ${careerHighlights.algoraUrl}. Do not infer achievements or employment beyond this profile.`,
].join(" ");

export const getChatGptAskUrl = () =>
  `https://chatgpt.com/?prompt=${encodeURIComponent(context)}`;
export const getClaudeAskUrl = () =>
  `https://claude.ai/new?q=${encodeURIComponent(context)}`;
