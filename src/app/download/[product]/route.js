import { createPaidDownload } from "@/lib/paid-download";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const products = new Map([
  ["new-gen-xbox", {
    product: "New Gen Xbox",
    path: "/download/new-gen-xbox",
    paymentLink: "plink_1Uj93DDhI2InCixhHLqEyTVz",
    blobEnv: "NEW_GEN_XBOX_PRIVATE_BLOB_URL",
    filename: "new gen xbox.txt",
  }],
  ["ps5", {
    product: "PS5",
    path: "/download/ps5",
    paymentLink: "plink_1Uj8jFDhI2InCixhZR72TGS2",
    blobEnv: "PS5_PRIVATE_BLOB_URL",
    filename: "ps5 tweaks.txt",
  }],
  ["ps4", {
    product: "PS4",
    path: "/download/ps4",
    paymentLink: "plink_1Uj8lnDhI2InCixh1fRW5ni3",
    blobEnv: "PS4_PRIVATE_BLOB_URL",
    filename: "ps4 tweaks.txt",
  }],
]);

async function handleDownload(request, { params }, method) {
  const { product } = await params;
  const config = products.get(product);
  if (!config) return new Response("Download not found", { status: 404, headers: { "Cache-Control": "no-store" } });

  return createPaidDownload({
    ...config,
    contentType: "text/plain; charset=utf-8",
    message: "Your payment is confirmed. Download and open the text file for your settings instructions.",
    buttonLabel: "Download text file",
  })[method](request);
}

export function GET(request, context) {
  return handleDownload(request, context, "GET");
}

export function POST(request, context) {
  return handleDownload(request, context, "POST");
}
