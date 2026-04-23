export interface BadgeStyle {
  bg: string;
  text: string;
  border: string;
}

export interface Affiliate {
  emoji: string;
  name: string;
  tagline: string;
  benefit: string;
  badge: string;
  badgeStyle: BadgeStyle;
  url: string;
  cta: string;
}

export const affiliates: Affiliate[] = [
  {
    emoji: "🚀",
    name: "Remote Rocketship",
    tagline: "Finds the remote roles other boards miss. Built for people who actually want to work from anywhere.",
    benefit: "Remote-only. Updated daily.",
    badge: "Editor's pick ✦",
    badgeStyle: {
      bg: "rgba(59,130,246,0.12)",
      text: "#60A5FA",
      border: "rgba(59,130,246,0.4)",
    },
    url: "https://www.remoterocketship.com/?ref=najia-os&utm_source=jobs-namka&utm_medium=card&utm_campaign=looking-for-jobs",
    cta: "Browse remote jobs →",
  },
  {
    emoji: "🛡️",
    name: "FlexJobs",
    tagline: "Every listing is hand-vetted. No scams, no MLMs, no \"earn $5k from your sofa\" nonsense.",
    benefit: "Every listing hand-vetted. No scams.",
    badge: "Scam-free",
    badgeStyle: {
      bg: "rgba(245,158,11,0.12)",
      text: "#F59E0B",
      border: "rgba(245,158,11,0.4)",
    },
    url: "https://www.flexjobs.com/?ref=najia-os&utm_source=jobs-namka&utm_medium=card&utm_campaign=looking-for-jobs",
    cta: "Try FlexJobs →",
  },
  {
    emoji: "💼",
    name: "SolidGigs",
    tagline: "Top freelance gigs delivered to your inbox each week. Skip the bidding wars.",
    benefit: "Top 1% of freelance gigs, weekly.",
    badge: "For freelancers",
    badgeStyle: {
      bg: "rgba(139,92,246,0.12)",
      text: "#8B5CF6",
      border: "rgba(139,92,246,0.4)",
    },
    url: "https://commission.solidgigs.com/?ref=najia-os&utm_source=jobs-namka&utm_medium=card&utm_campaign=looking-for-jobs",
    cta: "Get weekly gigs →",
  },
];
