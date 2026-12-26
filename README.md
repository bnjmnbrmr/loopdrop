<div align="center">

<img src="favicon.svg" width="84" height="84" alt="X GIF to WhatsApp Sticker logo" />

# X GIF to WhatsApp Sticker

**Turn any GIF from X (Twitter) into a WhatsApp animated sticker — free, no app, right in your browser.**

[![Live demo](https://img.shields.io/badge/live-sticker.bremlo.uk-25D366?style=for-the-badge)](https://sticker.bremlo.uk)
[![License: MIT](https://img.shields.io/badge/license-MIT-25D366?style=for-the-badge)](LICENSE)
[![No build step](https://img.shields.io/badge/build-none-128C7E?style=for-the-badge)](#development)
[![Runs in your browser](https://img.shields.io/badge/runs-in%20your%20browser-075E54?style=for-the-badge)](#privacy)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-25D366?style=for-the-badge)](#contributing)

</div>

---

**Live: [sticker.bremlo.uk](https://sticker.bremlo.uk)**

Paste an X post link, send the GIF to WhatsApp, copy it there and paste it again. It becomes an **animated sticker** and stays in your sticker panel. No app to install, no account, nothing uploaded.

## How it works

1. **Paste an X post link** (`x.com/…/status/…`) — or drop in your own GIF/video file.
2. The page builds a looping GIF (up to 480 px, 15 fps, max. 8 MB, trim up to 8 s with the slider).
3. **Tap Send to WhatsApp** (share sheet) and send the GIF into a chat. Long-press Copy in the browser would only hand WhatsApp a still image.
4. **In WhatsApp, long-press the sent GIF → Copy.**
5. **Paste it again → Send.** That second paste is what WhatsApp turns into an animated sticker.

> **Why not send a sticker file directly?** Websites can't hand stickers to WhatsApp: the browser share sheet only passes standard file types (`image/gif`, `image/webp`, …), and WhatsApp treats a shared WebP as a static image. Real sticker sending (`image/webp.wasticker`) is reserved for installed apps. Sending a GIF in WhatsApp, then copying it there and pasting it again, is the shortest path — WhatsApp itself turns it into an animated sticker. Mechanism inspired by [nolarth/sticker-maker](https://github.com/nolarth/sticker-maker) (MIT).

## Features

- **X links** resolved via the public [FxTwitter](https://github.com/FxEmbed/FxEmbed) API (VxTwitter fallback) — GIFs and videos, multiple media per post
- **Your own files**: drag & drop, file picker or paste — GIF, MP4, WebM, MOV
- **Fast**: frames are captured during 2× playback via `requestVideoFrameCallback` instead of frame-by-frame seeking, then encoded with [gifenc](https://github.com/mattdesl/gifenc). A typical X GIF is ready in about two seconds
- **WhatsApp-ready output**: endless loop, up to 480 px, 15 fps, automatic size ladder down to 256 px to stay under 8 MB
- **Trim slider** for long clips (up to 8 s)
- **SEO/AEO/GEO ready**: meta description, Open Graph + Twitter cards, JSON-LD (`WebApplication`, `HowTo`, `FAQPage`) matching the visible FAQ

## Privacy

Everything runs locally in your browser. The only network requests are loading the X post media you linked (via FxTwitter/VxTwitter and `video.twimg.com`) and the gifenc encoder from a CDN. Your files never leave your device.

## Development

No build step — it's a single static page.

```bash
git clone https://github.com/bnjmnbrmr/x-gif-to-whatsapp-sticker.git
cd x-gif-to-whatsapp-sticker
npx serve .        # or any static file server
```

| File | Purpose |
| --- | --- |
| `index.html` | The whole app: UI, X link resolving, frame capture, GIF encoding, FAQ + structured data |
| `favicon.svg` | Logo / favicon (chat bubble with loop arrow) |
| `apple-touch-icon.png` | 180×180 touch icon |
| `og-image.png` | 1200×630 Open Graph / Twitter card image |
| `manifest.webmanifest` | Web app manifest |

## Deploy

Any static host works (GitHub Pages, Cloudflare Pages, Netlify…). After deploying to a real domain, make `og:image` and `twitter:image` in `index.html` absolute URLs so crawlers pick up the share image.

## Contributing

Issues and pull requests are welcome. Keep it dependency-light, keep the tool itself minimal, and don't break the long-press-to-copy flow on iOS (no `touch-callout: none`, no overlays intercepting touches on the GIF).

## License

[MIT](LICENSE) © Benjamin Bremer

---

<div align="center">
<sub>Not affiliated with X Corp. or WhatsApp/Meta. GIFs belong to their respective owners.</sub>
</div>
