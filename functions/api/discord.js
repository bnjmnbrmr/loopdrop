// POST keeps the signed attachment URL out of Loopdrop request paths and caches.
export async function onRequestPost({request}) {
  const fail = status => new Response(null, {status, headers:{"Cache-Control":"no-store"}});
  if (request.headers.get("content-type") !== "application/json") return fail(415);
  let url;
  try {
    url = new URL((await request.json()).url);
  } catch {
    return fail(400);
  }
  if (!["https://cdn.discordapp.com","https://media.discordapp.net"].includes(url.origin) ||
      url.username || url.password ||
      !/^\/(?:attachments\/\d+\/\d+\/[^/]+\.(?:gif|mp4|webm|mov)|emojis\/\d+\.gif)$/i.test(url.pathname))
    return fail(403);

  const upstream = await fetch(url.href, {redirect:"error",cache:"no-store"});
  if (!upstream.ok || !upstream.body) return fail(502);
  const type = upstream.headers.get("content-type")?.split(";")[0];
  if (!["image/gif","video/mp4","video/webm","video/quicktime","application/octet-stream"].includes(type))
    return fail(415);
  return new Response(upstream.body, {headers:{
    "Content-Type":type,
    "Cache-Control":"private, no-store",
    "X-Content-Type-Options":"nosniff",
    "Content-Disposition":"attachment"
  }});
}
