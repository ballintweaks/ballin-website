import { createPaidDownload } from "@/lib/paid-download";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = createPaidDownload({
  product: "Old Gen Xbox",
  path: "/download/old-gen-xbox",
  paymentLink: "plink_1Uj8WBDhI2InCixhTYBNibgd",
  blobEnv: "OLD_GEN_XBOX_PRIVATE_BLOB_URL",
  filename: "xbox old gen.txt",
  contentType: "text/plain; charset=utf-8",
  message: "Your payment is confirmed. Download your Old Gen Xbox tweaks and open the text file for the instructions.",
  buttonLabel: "Download text file",
});
