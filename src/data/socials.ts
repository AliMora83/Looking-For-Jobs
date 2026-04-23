import { Instagram, type LucideIcon } from "lucide-react";

export interface Social {
  label: string;
  href: string;
  icon: LucideIcon | "tiktok" | "pinterest" | null;
}

export const socials: Social[] = [
  { label: "Follow on Instagram", href: "https://www.instagram.com/najia_os/", icon: Instagram },
  { label: "Follow on TikTok", href: "https://www.tiktok.com/@najia_os", icon: "tiktok" },
  { label: "Follow on Pinterest", href: "https://za.pinterest.com/najia_os/", icon: "pinterest" },
  { label: "Email Najia-Os", href: "mailto:najia.os.digital@gmail.com", icon: null },
];
