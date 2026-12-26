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

Paste an X post link, press and hold the finished GIF, tap Copy, paste it into WhatsApp. It becomes an **animated sticker** and stays in your sticker panel. No app to install, no account, nothing uploaded.

## How it works

1. **Paste an X post link** (`x.com/…/status/…`) — or drop in your own GIF/video file.
2. The page builds a square, looping GIF (512 px, up to 12.5 fps, max. 1 MB, trim up to 8 s with the slider) with a 16 px transparent margin, rounded transparent corners and one shared 255-color palette, and shows it in the preview as a real animated image.
3. **Press and hold the GIF → Copy.** Open WhatsApp, tap the message box, tap **Paste** and **Send** — WhatsApp turns the pasted GIF into an animated sticker and keeps every frame.
4. **If the paste arrives as a photo or GIF instead** (Android, and Chrome/Firefox/Edge on iPhone): tap **Save GIF** (choose **Save Image** in the iPhone share sheet), then in WhatsApp tap the sticker icon → **Create sticker**, pick the saved GIF and send. WhatsApp keeps a picked GIF animated.

> **Why this route?** Websites cannot put an animated GIF on the clipboard themselves: Safari's Clipboard API only writes still PNG images, and Chromium only allows PNG too. The system press-and-hold **Copy** on a real animated GIF `<img>` is what keeps every frame, and WhatsApp converts a pasted GIF into an animated sticker. On Android, browsers hand pasted or shared files to WhatsApp as photos, so the GIF is saved and picked with WhatsApp's own Create sticker (a WebP picked from Photos turns into a still). Sticker files (`image/webp.wasticker`) only work through installed apps, not web pages. Routes and clipboard limits checked against [vrajpatell/loopcut](https://github.com/vrajpatell/loopcut/blob/main/lib/send.ts), [WhatsApp/stickers#1078](https://github.com/WhatsApp/stickers/issues/1078) and [nolarth/sticker-maker](https://github.com/nolarth/sticker-maker) (MIT).

## Features

- **X links** resolved via the public [FxTwitter](https://github.com/FxEmbed/FxEmbed) API (VxTwitter fallback) — GIFs and videos, multiple media per post
- **Your own files**: drag & drop, file picker or paste — GIF, MP4, WebM, MOV
- **Fast**: frames are captured during 2× playback via `requestVideoFrameCallback` instead of frame-by-frame seeking, then encoded with [gifenc](https://github.com/mattdesl/gifenc). A typical X GIF is ready in about two seconds
- **WhatsApp-ready output**: endless loop, 512 px square, up to 12.5 fps, 16 px transparent margin, rounded transparent corners, automatic size ladder down to 320 px to stay under 1 MB
- **Save GIF fallback**: share or download the finished GIF for WhatsApp's Create sticker on Android and computers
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

Issues and pull requests are welcome. Keep it dependency-light, keep the tool itself minimal, and don't break the long-press-to-copy flow on iOS: the preview must stay a real animated GIF in an `<img>` (no `touch-callout: none`, no overlays intercepting touches on the GIF, no MP4 or WebP replacing the preview).

## License

[MIT](LICENSE) © Benjamin Bremer

---

<div align="center">
<sub>Not affiliated with X Corp. or WhatsApp/Meta. GIFs belong to their respective owners.</sub>
</div>
