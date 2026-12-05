import {
  Zap,
  Gauge,
  Crosshair,
  WifiOff,
  MousePointerClick,
  PackageCheck,
  RefreshCcw,
  Headset,
} from "lucide-react";
import type { Feature, FaqItem, NavLink, Product, Review, StatItem } from "@/types";

// TODO: replace with your real invite/social links before launch
export const DISCORD_URL = "https://discord.gg/ballintweaks";
export const SOCIAL_LINKS = {
  discord: DISCORD_URL,
  tiktok: "https://tiktok.com/@ballintweaks",
  youtube: "https://youtube.com/@ballintweaks",
  twitter: "https://x.com/ballintweaks",
};

// TODO: replace with your real support inbox
export const CONTACT_EMAIL = "support@ballintweaks.com";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Features", href: "#features" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Discord", href: DISCORD_URL, external: true },
  { label: "Contact", href: "#contact" },
];

export const PRODUCTS: Product[] = [
  {
    id: "old-gen-xbox",
    name: "Old Gen Xbox",
    price: 5.00,
    description: "Optimized tweak profile for Xbox One / Xbox One S & X — smoother frame pacing and tighter response.",
    category: "Console",
    href: "https://buy.stripe.com/dRmbJ17ui8eDdB6ePWa3u01",
  },
  {
    id: "new-gen-xbox",
    name: "New Gen Xbox",
    price: 10.00,
    description: "Built for Xbox Series S/X — squeeze extra FPS headroom and cut input lag on the latest hardware.",
    category: "Console",
    href: "https://buy.stripe.com/fZu8wPeWKgL9cx2dLSa3u0d",
  },
  {
    id: "ps5",
    name: "PS5",
    price: 10.00,
    description: "Full PS5 performance profile — reduced latency, cleaner motion, and locked-in consistency.",
    category: "Console",
    href: "https://buy.stripe.com/28E3cveWK3Yn2Ws5fma3u03",
  },
  {
    id: "ps4",
    name: "PS4",
    price: 5.00,
    description: "Legacy PS4 & PS4 Pro tuned settings to push every last frame out of older hardware.",
    category: "Console",
    href: "https://buy.stripe.com/9B67sL29Y52rgNi23aa3u04",
  },
  {
    id: "pro-tweaker",
    name: "Pro Tweaker",
    price: 15.00,
    description: "Our core competitive tweak pack — the exact setup ranked players use to close the gap.",
    category: "Bundle",
    href: "https://buy.stripe.com/cNiaEX29YdyXaoU0Z6a3u05",
    badge: "BEST VALUE",
  },
  {
    id: "premium-tweaker",
    name: "Premium Tweaker",
    price: 25.00,
    description: "The complete Ballin Tweaks arsenal — every optimization, every edge, in one premium package.",
    category: "Bundle",
    href: "https://buy.stripe.com/00waEX5maamL54AfU0a3u06",
    popular: true,
    badge: "MOST POPULAR",
  },
  {
    id: "controller-tweaks",
    name: "Ballins Controller Tweaks",
    price: 10.00,
    description: "Precision controller calibration for dead-zone accuracy and razor-sharp stick response.",
    category: "Specialty",
    href: "https://buy.stripe.com/aFaeVd01Q66v8gM37ea3u07",
  },
  {
    id: "zero-delay-engine",
    name: "Ballins Zero Delay Engine",
    price: 10.00,
    description: "Strip out hidden system latency between your input and the render pipeline.",
    category: "Specialty",
    href: "https://buy.stripe.com/3cI4gz8ym0Mb8gMdLSa3u08",
  },
  {
    id: "bloom-reducer",
    name: "Ballins Bloom Reducer",
    price: 8.00,
    description: "Dial down bullet bloom for tighter, more predictable shot grouping at range.",
    category: "Specialty",
    href: "https://buy.stripe.com/bJe00j6qe0Mbcx2ePWa3u09",
  },
  {
    id: "shotgun-tweaks",
    name: "Shotgun Tweaks",
    price: 7.00,
    description: "Close-range optimization tuned specifically for shotgun duels and box fights.",
    category: "Specialty",
    href: "https://buy.stripe.com/aFabJ129Y1QfdB60Z6a3u0a",
  },
  {
    id: "ping-optimizer",
    name: "Ballins Ping Optimizer",
    price: 10.00,
    description: "Network-layer tuning to stabilize ping and cut packet jitter mid-match.",
    category: "Specialty",
    href: "https://buy.stripe.com/00wcN54i69iHgNi23aa3u0b",
  },
  {
    id: "controller-settings-binds",
    name: "Ballins Controller Settings + Binds",
    price: 5.00,
    description: "Pro-grade sensitivity, deadzones, and button mapping ready to drop straight in.",
    category: "Settings",
    href: "https://buy.stripe.com/8x28wPaGu0Mbcx20Z6a3u0c",
  },
  {
    id: "kbm-settings-tweaks",
    name: "Ballins KBM Settings + Tweaks",
    price: 5.00,
    description: "Keyboard & mouse configuration and sensitivity tuning built for consistent aim.",
    category: "Settings",
    href: "https://buy.stripe.com/fZu4gzeWK2Uj2WsdLSa3u00",
  },
];

export const FEATURES: Feature[] = [
  {
    id: "input-delay",
    title: "Lower Input Delay",
    description: "Shave milliseconds off every input so your actions land the instant you make them.",
    icon: Zap,
  },
  {
    id: "higher-fps",
    title: "Higher FPS",
    description: "Unlock consistent, stutter-free frame rates tuned to your exact hardware.",
    icon: Gauge,
  },
  {
    id: "better-aim",
    title: "Better Aim",
    description: "Refined sensitivity curves and dead-zones for cleaner tracking and flicks.",
    icon: Crosshair,
  },
  {
    id: "reduced-ping",
    title: "Reduced Ping",
    description: "Network-level tuning that keeps your connection stable when it matters most.",
    icon: WifiOff,
  },
  {
    id: "easy-install",
    title: "Easy Installation",
    description: "Guided, step-by-step setup — no technical experience required.",
    icon: MousePointerClick,
  },
  {
    id: "instant-delivery",
    title: "Instant Delivery",
    description: "Get your files the second your order clears. No waiting, no delays.",
    icon: PackageCheck,
  },
  {
    id: "lifetime-updates",
    title: "Lifetime Updates",
    description: "Every future refinement to your tweak pack, included for free, forever.",
    icon: RefreshCcw,
  },
  {
    id: "pro-support",
    title: "Professional Support",
    description: "A real team on Discord ready to help you dial in your exact setup.",
    icon: Headset,
  },
];

export const STATS: StatItem[] = [
  { id: "customers", label: "Happy Customers", value: 1000, suffix: "+" },
  { id: "reviews", label: "Positive Reviews", value: 99, suffix: "%" },
  { id: "support", label: "Support", value: 24, suffix: "/7" },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Kade M.",
    handle: "@kadefn",
    platform: "Discord",
    rating: 5,
    text: "Installed the Premium Tweaker pack and immediately felt the difference in input response. My builds land so much cleaner now.",
    initials: "KM",
  },
  {
    id: "r2",
    name: "Aria Chen",
    handle: "@ariaplays",
    platform: "Discord",
    rating: 5,
    text: "Went from constant frame drops to a rock solid frame rate on PS5. Support walked me through setup in under ten minutes.",
    initials: "AC",
  },
  {
    id: "r3",
    name: "Devon Rhodes",
    handle: "@devonr",
    platform: "Twitter",
    rating: 5,
    text: "The Zero Delay Engine pack alone was worth it. My shots register instantly, no more feeling like I'm a step behind.",
    initials: "DR",
  },
  {
    id: "r4",
    name: "Priya S.",
    handle: "@priyasfn",
    platform: "Discord",
    rating: 5,
    text: "Bloom Reducer changed how consistent my shotgun fights are. Genuinely feels like a different game now.",
    initials: "PS",
  },
  {
    id: "r5",
    name: "Malik Owens",
    handle: "@malikowns",
    platform: "TikTok",
    rating: 5,
    text: "Best money I've spent on Fortnite settings. Instant delivery, clean instructions, and it actually works as advertised.",
    initials: "MO",
  },
  {
    id: "r6",
    name: "Lena Fischer",
    handle: "@lenaf",
    platform: "Discord",
    rating: 5,
    text: "Ping Optimizer stabilized my connection during peak hours. No more random spikes mid-fight.",
    initials: "LF",
  },
  {
    id: "r7",
    name: "Tyrell Banks",
    handle: "@tyrellb",
    platform: "Twitter",
    rating: 5,
    text: "Controller Tweaks pack made my stick response feel a full tier better. Support team is genuinely helpful too.",
    initials: "TB",
  },
  {
    id: "r8",
    name: "Sofia Marsh",
    handle: "@sofiam",
    platform: "Discord",
    rating: 5,
    text: "Switched from KBM settings I found on YouTube to the Ballin pack and the difference in consistency was night and day.",
    initials: "SM",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "install",
    question: "How do I install?",
    answer:
      "Every order includes a clear, step-by-step guide tailored to your platform. Most tweak packs take under ten minutes to fully install, and our Discord support team is on standby if you get stuck.",
  },
  {
    id: "safe",
    question: "Is it safe?",
    answer:
      "Yes. Our tweaks only adjust in-game and system-level settings that are fully within the game's intended configuration options — nothing here touches game files or memory.",
  },
  {
    id: "banned",
    question: "Can I get banned?",
    answer:
      "No. Ballin Tweaks never modifies game files, injects code, or interacts with anti-cheat systems in any way. Every optimization uses legitimate settings and configuration adjustments only.",
  },
  {
    id: "refund",
    question: "Refund policy?",
    answer:
      "If you follow the installation guide and aren't seeing results within 24 hours, reach out on Discord and our team will make it right — refund policy details are outlined at checkout.",
  },
  {
    id: "delivery",
    question: "Delivery time?",
    answer:
      "Instant. As soon as your payment clears through Payhip, your files and setup guide are available for download immediately — no waiting on manual delivery.",
  },
  {
    id: "updates",
    question: "Do updates come free?",
    answer:
      "Always. Every tweak pack includes lifetime updates, so as Fortnite changes and we refine our settings further, you get every improvement at no extra cost.",
  },
];
