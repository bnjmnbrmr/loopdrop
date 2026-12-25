// Same-origin fallback for X media the browser could not fetch directly
// (content blockers, CDN range/CORS quirks on iOS Safari). The page tries
// video.twimg.com first and only asks here when that fails, so in the normal
// case no media passes through this function at all. It is a plain GET proxy
// for public X media files: no cookies forwarded, nothing stored, and the
// allowlist keeps it from becoming an open proxy.

const ALLOWED_HOSTS = new Set(["video.twimg.com", "pbs.twimg.com"]);
const ALLOWED_EXTENSIONS = /\.(mp4|gif|jpg|jpeg|png|webp)$/i;

export async function onRequestGet({ request }) {
  const target = new URL(request.url).searchParams.get("u");
  let url;
  try {
    url = new URL(target);
  } catch {
    return new Response("Bad media URL", { status: 400 });
  }
  if (
    url.protocol !== "https:" ||
    !ALLOWED_HOSTS.has(url.hostname) ||
    !ALLOWED_EXTENSIONS.test(url.pathname)
  ) {
    return new Response("Media host not allowed", { status: 403 });
  }

  const upstream = await fetch(url.toString(), {
    headers: { accept: "video/mp4,image/*,*/*" },
    cf: { cacheEverything: true, cacheTtl: 604800 },
  });
  if (!upstream.ok || !upstream.body) {
    return new Response("Upstream media unavailable", { status: 502 });
  }

  const headers = new Headers();
  headers.set(
    "content-type",
    upstream.headers.get("content-type") || "application/octet-stream",
  );
  const length = upstream.headers.get("content-length");
  if (length) headers.set("content-length", length);
  headers.set("cache-control", "public, max-age=604800, immutable");
  headers.set("x-content-type-options", "nosniff");
  return new Response(upstream.body, { status: 200, headers });
}
