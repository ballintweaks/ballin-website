import type { ComponentType, SVGProps } from "react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  href: string;
  popular?: boolean;
  badge?: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: IconComponent;
}

export interface Review {
  id: string;
  name: string;
  handle: string;
  platform: string;
  rating: number;
  text: string;
  initials: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}
