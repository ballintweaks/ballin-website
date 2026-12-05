import { createPaidDownload } from "@/lib/paid-download";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

export const { GET, POST } = createPaidDownload({
  product: "Pro Tweaker",
  path: "/download/pro-tweaker",
  paymentLink: "plink_1Uj8o6DhI2InCixhZOxfXEkM",
  blobEnv: "PRO_TWEAKER_PRIVATE_BLOB_URL",
  filename: "Ballin Tweaks v1.0.0 1.zip",
  contentType: "application/zip",
  message: "Your payment is confirmed. Download the Pro Tweaker ZIP (81 MB), then extract it on your PC.",
  buttonLabel: "Download ZIP",
  downloadTimeoutMs: 240000,
});
