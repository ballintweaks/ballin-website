import { createPaidDownload } from "@/lib/paid-download";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

export const { GET, POST } = createPaidDownload({
  product: "Premium Tweaker",
  path: "/download/premium-tweaker",
  paymentLink: "plink_1Uj8rDDhI2InCixhbycg7UCT",
  blobEnv: "PREMIUM_TWEAKER_PRIVATE_BLOB_URL",
  filename: "Premium Tweaks 2.zip",
  contentType: "application/zip",
  message: "Your payment is confirmed. Download the Premium Tweaker ZIP (78 MB), then extract it on your PC.",
  buttonLabel: "Download ZIP",
  downloadTimeoutMs: 240000,
});
