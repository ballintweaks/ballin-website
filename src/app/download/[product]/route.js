import { createPaidDownload } from "@/lib/paid-download";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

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
  ["controller-settings-binds", {
    product: "Ballins Controller Settings + Binds",
    path: "/download/controller-settings-binds",
    paymentLink: "plink_1Uj91CDhI2InCixh51qfmXYm",
    blobEnv: "CONTROLLER_BINDS_PRIVATE_BLOB_URL",
    filename: "Ballins Controller Settings and Binds.zip",
    message: "Your payment is confirmed. The ZIP contains both controller settings and binds clips.",
    contentType: "application/zip",
    buttonLabel: "Download ZIP",
    downloadTimeoutMs: 240000,
  }],
  ["ping-optimizer", {
    product: "Ballins Ping Optimizer",
    path: "/download/ping-optimizer",
    paymentLink: "plink_1Uj8ztDhI2InCixhCXauyV9A",
    blobEnv: "PING_OPTIMIZER_PRIVATE_BLOB_URL",
    filename: "YoJaz Ping Optimizer Setup 1.0.0.zip",
    message: "Your payment is confirmed. Download and extract the Ping Optimizer ZIP on your PC.",
    contentType: "application/zip",
    buttonLabel: "Download ZIP",
    downloadTimeoutMs: 240000,
  }],
  ["zero-delay-engine", {
    product: "Ballins Zero Delay Engine",
    path: "/download/zero-delay-engine",
    paymentLink: "plink_1Uj8vYDhI2InCixhwM45hnyS",
    blobEnv: "ZERO_DELAY_ENGINE_PRIVATE_BLOB_URL",
    filename: "BallinZeroDelayEngine.zip",
    message: "Your payment is confirmed. Download and extract the Zero Delay Engine ZIP on your PC.",
    contentType: "application/zip",
    buttonLabel: "Download ZIP",
    downloadTimeoutMs: 240000,
  }],
  ["controller-tweaks", {
    product: "Ballins Controller Tweaks",
    path: "/download/controller-tweaks",
    paymentLink: "plink_1Uj8szDhI2InCixhsUj6vxoo",
    blobEnv: "CONTROLLER_TWEAKS_PRIVATE_BLOB_URL",
    filename: "BallinControllerTweaks-v1.0.0-win-x64.zip",
    message: "Your payment is confirmed. Download and extract the Controller Tweaks ZIP on your Windows PC.",
    contentType: "application/zip",
    buttonLabel: "Download ZIP",
    downloadTimeoutMs: 240000,
  }],
  ["shotgun-tweaks", {
    product: "Shotgun Tweaks",
    path: "/download/shotgun-tweaks",
    paymentLink: "plink_1Uj8yaDhI2InCixhGq19QmfM",
    blobEnv: "SHOTGUN_TWEAKS_PRIVATE_BLOB_URL",
    filename: "YoJazShotgunX.zip",
    message: "Your payment is confirmed. Download and extract the Shotgun Tweaks ZIP on your PC.",
    contentType: "application/zip",
    buttonLabel: "Download ZIP",
    downloadTimeoutMs: 240000,
  }],
  ["bloom-reducer", {
    product: "Ballins Bloom Reducer",
    path: "/download/bloom-reducer",
    paymentLink: "plink_1Uj8xADhI2InCixh9Ek3G0LH",
    blobEnv: "BLOOM_REDUCER_PRIVATE_BLOB_URL",
    filename: "BallinBloomReducer.zip",
    message: "Your payment is confirmed. Download and extract the Bloom Reducer ZIP on your PC.",
    contentType: "application/zip",
    buttonLabel: "Download ZIP",
    downloadTimeoutMs: 240000,
  }],
]);

async function handleDownload(request, { params }, method) {
  const { product } = await params;
  const config = products.get(product);
  if (!config) return new Response("Download not found", { status: 404, headers: { "Cache-Control": "no-store" } });

  return createPaidDownload({
    contentType: "text/plain; charset=utf-8",
    message: "Your payment is confirmed. Download and open the text file for your settings instructions.",
    buttonLabel: "Download text file",
    ...config,
  })[method](request);
}

export function GET(request, context) {
  return handleDownload(request, context, "GET");
}

export function POST(request, context) {
  return handleDownload(request, context, "POST");
}
