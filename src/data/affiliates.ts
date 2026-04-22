export interface BadgeStyle {
  bg: string;
  text: string;
  border: string;
}

export interface Affiliate {
  emoji: string;
  name: string;
  tagline: string;
  commission: string;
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
    commission: "50% lifetime commission",
    badge: "Best recurring ✦",
    badgeStyle: {
      bg: "rgba(59,130,246,0.12)",
      text: "#60A5FA",
      border: "rgba(59,130,246,0.4)",
    },
    url: "https://www.remoterocketship.com/?ref=najia-os&utm_source=jobs-namka&utm_medium=card&utm_campaign=najia-os",
    cta: "Browse remote jobs →",
  },
  {
    emoji: "🛡️",
    name: "FlexJobs",
    tagline: "Every listing is hand-vetted. No scams, no MLMs, no \"earn $5k from your sofa\" nonsense.",
    commission: "$12 per signup",
    badge: "No scams. Ever.",
    badgeStyle: {
      bg: "rgba(245,158,11,0.12)",
      text: "#F59E0B",
      border: "rgba(245,158,11,0.4)",
    },
    url: "https://www.flexjobs.com/?ref=najia-os&utm_source=jobs-namka&utm_medium=card&utm_campaign=najia-os",
    cta: "Try FlexJobs →",
  },
  {
    emoji: "💼",
    name: "SolidGigs",
    tagline: "Top freelance gigs delivered to your inbox each week. Skip the bidding wars.",
    commission: "35% recurring",
    badge: "Freelancers",
    badgeStyle: {
      bg: "rgba(139,92,246,0.12)",
      text: "#8B5CF6",
      border: "rgba(139,92,246,0.4)",
    },
    url: "https://commission.solidgigs.com/?ref=najia-os&utm_source=jobs-namka&utm_medium=card&utm_campaign=najia-os",
    cta: "Get weekly gigs →",
  },
];
