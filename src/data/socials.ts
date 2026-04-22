import { Instagram, Facebook, type LucideIcon } from "lucide-react";

export interface Social {
  label: string;
  href: string;
  icon: LucideIcon | "tiktok" | "pinterest" | null;
}

export const socials: Social[] = [
  { label: "Follow on Instagram", href: "https://instagram.com/Najia_Os", icon: Instagram },
  { label: "Follow on TikTok", href: "https://tiktok.com/@Najia_Os", icon: "tiktok" },
  { label: "Follow on Pinterest", href: "https://pinterest.com/Najia_Os", icon: "pinterest" },
  { label: "Follow on Facebook", href: "https://facebook.com/NajiaOs", icon: Facebook },
  { label: "All links", href: "https://links.namka.cloud", icon: null },
];
