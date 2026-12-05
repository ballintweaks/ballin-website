const SESSION_PATTERN = /^cs_live_[A-Za-z0-9]{16,200}$/;
const HEADERS = {
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
};

export function createPaidDownload({ product, path, paymentLink, blobEnv, filename, contentType, message, buttonLabel, downloadTimeoutMs = 8000 }) {
  function page(status, message, sessionId) {
    const form = sessionId
      ? `<form method="post" action="${path}"><input type="hidden" name="session_id" value="${sessionId}"><button type="submit">${buttonLabel}</button></form>`
      : "";
    return new Response(
      `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${product}</title><style>
      body{background:#080b13;color:#fff;font:1rem/1.55 system-ui,sans-serif;margin:0;padding:1.5rem}
      main{max-width:34rem;margin:12vh auto;padding:clamp(1.25rem,5vw,2.5rem);background:#111826;border:1px solid #2a4050;border-radius:1rem}
      h1{line-height:1.2;margin:0;color:#fff}p{color:#c7d4e3}button{margin-top:.5rem;padding:.75rem 1rem;border:0;border-radius:.5rem;background:#5bd9f8;color:#080b13;font:inherit;font-weight:700;cursor:pointer}
      </style><main><h1>${product}</h1><p>${message}</p>${form}</main></html>`,
      { status, headers: { ...HEADERS, "Content-Type": "text/html; charset=utf-8" } },
    );
  }

  async function verifyCheckout(sessionId) {
    if (typeof sessionId !== "string" || !SESSION_PATTERN.test(sessionId)) return 404;
    const key = process.env.STRIPE_KBM_READ_KEY || process.env.STRIPE_SECRET_KEY;
    if (!key) return 503;

    try {
      const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${sessionId}`, {
        headers: { Authorization: `Bearer ${key}`, "Stripe-Version": "2026-11-18.endive" },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(8000),
      });
      if (response.status === 404) return 404;
      if (!response.ok) return 503;

      const session = await response.json();
      if (session.id !== sessionId || session.livemode !== true ||
          session.payment_link !== paymentLink || session.mode !== "payment") return 404;
      if (session.status !== "complete" || session.payment_status !== "paid") return 403;
      return 200;
    } catch {
      return 503;
    }
  }

  function errorPage(status) {
    if (status === 403) return page(status, "Stripe hasn’t confirmed your payment yet. Try reloading this page once your payment clears.");
    if (status === 404) return page(status, "Open the download link from your completed Stripe checkout for this product.");
    return page(503, "Your download is temporarily unavailable. Please try again shortly.");
  }

  async function GET(request) {
    const sessionId = new URL(request.url).searchParams.get("session_id");
    const status = await verifyCheckout(sessionId);
    if (status !== 200) return errorPage(status);
    if (!process.env[blobEnv] || !process.env.BLOB_READ_WRITE_TOKEN) return errorPage(503);
    return page(200, message, sessionId);
  }

  async function POST(request) {
    let sessionId;
    try {
      sessionId = (await request.formData()).get("session_id");
    } catch {
      return errorPage(404);
    }

    const status = await verifyCheckout(sessionId);
    if (status !== 200) return errorPage(status);

    try {
      const url = new URL(process.env[blobEnv] || "");
      const token = process.env.BLOB_READ_WRITE_TOKEN;
      if (!token || url.protocol !== "https:" || url.port || url.username || url.password ||
          !/^[a-z0-9-]+\.private\.blob\.vercel-storage\.com$/i.test(url.hostname)) return errorPage(503);

      const archive = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(downloadTimeoutMs),
      });
      if (!archive.ok || !archive.body) return errorPage(503);

      return new Response(archive.body, {
        headers: {
          ...HEADERS,
          "Content-Type": contentType,
          "Content-Disposition": `attachment; filename="${filename}"`,
        },
      });
    } catch {
      return errorPage(503);
    }
  }

  return { GET, POST };
}
