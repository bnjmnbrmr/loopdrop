<div align="center">

<img src="favicon.svg" width="84" height="84" alt="Loopdrop logo" />

# Loopdrop

**Download GIFs or make WhatsApp stickers from X posts and videos in your browser.**

[![Live demo](https://img.shields.io/badge/live-sticker.bremlo.uk-25D366?style=for-the-badge)](https://sticker.bremlo.uk)
[![License: MIT](https://img.shields.io/badge/license-MIT-25D366?style=for-the-badge)](LICENSE)
[![No build step](https://img.shields.io/badge/build-none-128C7E?style=for-the-badge)](#development)
[![Runs in your browser](https://img.shields.io/badge/runs-in%20your%20browser-075E54?style=for-the-badge)](#privacy)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-25D366?style=for-the-badge)](#contributing)

</div>

---

**Live: [sticker.bremlo.uk](https://sticker.bremlo.uk)**

Paste an X post link, press and hold the finished GIF, tap Copy, paste it into WhatsApp. Check that the sticker moves before sending. No app to install, no account, nothing uploaded.

## Output modes

Choose **GIF download** for a direct download in the source aspect ratio without sticker margins or rounded corners. Choose **WhatsApp sticker** for a square preview. Long-press Copy becomes available when the finished sticker loads. Loopdrop remembers the selected mode in local storage when available.

### Discord

Copy the **media link** from Discord and paste it into Loopdrop. Discord external media links (including KLIPY MP4 previews) and direct static.klipy.com/ii/ links are also supported. Message links cannot access private chats. GIF downloads keep the original file. MP4, MOV and WebM attachments use the video converter. If the link expires, copy it again in Discord.

For a download link, use `/gif#url=` followed by the URL-encoded CDN link. Treat this link as private. Anyone with the signed URL may access the file until it expires.

### Quote posts

Loopdrop follows up to four quoted posts to find the GIF. If multiple clips are available, GIFs appear first. Selecting a clip updates the X link and, in download mode at `/gif`, the shareable post ID. Private or deleted posts may be unavailable.

### Direct links

- [Open GIF download mode](https://sticker.bremlo.uk/gif)
- Use `https://sticker.bremlo.uk/gif?post=POST_ID` with the digits after `/status/` to start conversion. The visitor taps **Download GIF** when ready.
- Alternatively, pass a URL-encoded HTTPS X or Twitter post link as `?url=`. Opening a direct link leaves the saved preference unchanged.

## Making a sticker

1. **Paste an X post link** (`x.com/…/status/…`) — or drop in your own GIF/video file.
2. The page builds a square, looping GIF (512 px, up to 30 fps, 1 MB target, trim up to 8 s with the slider) with a 16 px transparent margin, rounded transparent corners and one shared 255-color palette, and shows it in the preview as a real animated image.
3. **Press and hold the finished GIF → Copy.** Paste it into a WhatsApp chat and check the animation before sending.
4. **If the sticker is still**, try **Share GIF → Copy** on iPhone if available, or save the file and try **Stickers → Create** in WhatsApp. Animation support depends on the receiving app and clipboard.

On HTTPS and localhost the preview uses a temporary same-origin GIF URL. A service worker retrieves the file from the open tab without uploading or storing it. The URL only works in that tab while the result is active. Browsers without service workers use a data URL.

## Features

- **X links** resolved via the public [FxTwitter](https://github.com/FxEmbed/FxEmbed) API (VxTwitter fallback) — GIFs and videos, multiple media per post
- **Your own files**: drag & drop, file picker or paste — GIF, MP4, WebM, MOV
- **Smooth playback**: video capture runs at normal speed using `requestVideoFrameCallback`. Short clips target 30 fps. Longer clips use 20–30 fps to limit memory use on phones. [gifenc](https://github.com/mattdesl/gifenc) preserves the timing of held frames.
- **WhatsApp-ready output**: endless loop, 512 px square, up to 30 fps, 16 px transparent margin, rounded transparent corners, automatic size ladder down to 320 px targeting 1 MB
- **Save GIF fallback**: share or download the finished GIF for WhatsApp's Create sticker on Android and computers
- **Trim slider** for long clips (up to 8 s)
- **SEO/AEO/GEO ready**: meta description, Open Graph + Twitter cards, JSON-LD (`WebApplication`, `HowTo`, `FAQPage`) matching the visible FAQ

## Privacy

Conversion runs in your browser. Local files stay on your device. Loopdrop loads encoders from a CDN and looks up X posts via FxTwitter or VxTwitter. If a browser cannot fetch remote media directly, the site can fetch it for you. The Discord fallback receives the signed URL via POST and disables caching.

## Development

No build step — it's a single static page.

```bash
git clone https://github.com/bnjmnbrmr/loopdrop.git
cd loopdrop
npx serve .        # or any static file server
```

| File | Purpose |
| --- | --- |
| `index.html` | The whole app: UI, X link resolving, frame capture, GIF encoding, FAQ + structured data |
| `sticker-worker.js` | Serves the current GIF to the native image menu from tab memory |
| `favicon.svg` | Logo / favicon (chat bubble with loop arrow) |
| `apple-touch-icon.png` | 180×180 touch icon |
| `og-image.png` | 1200×630 Open Graph / Twitter card image |
| `manifest.webmanifest` | Web app manifest |

## Deploy

Any static host works (GitHub Pages, Cloudflare Pages, Netlify…). After deploying to a real domain, make `og:image` and `twitter:image` in `index.html` absolute URLs so crawlers pick up the share image.

## Contributing

Issues and pull requests are welcome. Keep it dependency-light, keep the tool itself minimal, and don't break the long-press-to-copy flow on iOS: the preview must stay a real animated GIF in an `<img>` (no `touch-callout: none` on ready stickers, no overlays intercepting touches on the finished sticker, no MP4 or WebP replacing the preview).

## License

[MIT](LICENSE) © Benjamin Bremer

---

<div align="center">
<sub>Not affiliated with X Corp. or WhatsApp/Meta. GIFs belong to their respective owners.</sub>
</div>
