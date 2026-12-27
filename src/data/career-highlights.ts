import groups from "@/data/contributions.json";

// Earnings and remote contract scope confirmed by Manish on 2 December 2026.
// Algora bounties are included in total earnings, not an additional amount.
export const careerHighlights = {
  tscircuitDeveloperPeriod: "May 2026 – Present",
  totalEarnings: "$20k+",
  algoraBounties: "$1.5k+",
  algoraUrl: "https://algora.io/profile/techmannih",
  remoteStartups: 2,
  // Count the nine organizations represented in the contribution records.
  organizations: groups.length,
};

// Recognition and certificates supplied by Manish in his résumé screenshots.
export const recognition = {
  completedBounties: "60+",
  hackathonsJudged: 1,
  hackathonsMentored: 5,
  openSourceProgramsMentored: 3,
  certifications: [
    { name: "Frontend Developer Career Path", issuer: "Scrimba" },
    { name: "Advanced React.js", issuer: "Scrimba" },
    { name: "Postman API Fundamentals Expert", issuer: "Postman" },
  ],
};
