import { createPaidDownload } from "@/lib/paid-download";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = createPaidDownload({
  product: "Ballins KBM Settings + Tweaks",
  path: "/download/kbm",
  paymentLink: "plink_1Uj7oSDhI2InCixh89Q5q2Mb",
  blobEnv: "KBM_PRIVATE_BLOB_URL",
  filename: "Ballins KBM Settings + Tweaks.zip",
  contentType: "application/zip",
  message: "Your payment is confirmed. The ZIP contains the three Fortnite keyboard and mouse settings screenshots.",
  buttonLabel: "Download ZIP",
});
