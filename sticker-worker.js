// Serve only the open tab's current GIF. No upload, disk cache or shared state.
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin ||
      !/^\/local-sticker\/[a-f0-9]{32}\.gif$/.test(url.pathname)) return;

  event.respondWith((async () => {
    const client = event.clientId && await self.clients.get(event.clientId);
    if (!client) return new Response(null, {status: 404});
    const channel = new MessageChannel();
    const blob = await new Promise(resolve => {
      const timer = setTimeout(() => resolve(null), 3000);
      channel.port1.onmessage = ({data}) => {
        clearTimeout(timer);
        resolve(data);
      };
      client.postMessage({type: "sticker-file", url: url.href}, [channel.port2]);
    });
    channel.port1.close();
    if (!(blob instanceof Blob) || blob.type !== "image/gif")
      return new Response(null, {status: 404});
    return new Response(blob, {headers: {
      "Content-Type": "image/gif",
      "Content-Length": String(blob.size),
      "Content-Disposition": 'inline; filename="sticker.gif"',
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff"
    }});
  })());
});
