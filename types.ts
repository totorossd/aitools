import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  icon?: LucideIcon;
  highlight?: boolean;
}

export interface VPNService {
  name: string;
  icon: LucideIcon;
  slogan: string;
  features: string[];
  link: string;
  theme: {
    border: string;
    hoverBorder: string;
    badgeBg: string;
    badgeText: string;
    badgeLabel?: string;
    iconColor: string;
    btnBg: string;
    btnHoverBg: string;
  };
}

export interface AITool {
  name: string;
  iconChar: string;
  iconBg: string;
  category: string;
  tag: string;
  tagColor: string;
  description: string;
  link: string;
  isDomestic: boolean;
  specialBadge?: string;
}

export interface ComparisonRow {
  name: string;
  region: string;
  regionFlag: string;
  strength: string;
  network: string;
  networkClass: string;
  rating: number;
}
