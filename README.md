# Blogger Studio Dark Mode

An eye-friendly, zero-flash dark mode browser extension (Manifest V3) for the Blogger dashboard, layout editor, theme editor, and post composer.

Built for writers and editors who spend long hours on Blogger and want a comfortable dark workspace without blinding white flashes, inverted photos, or unreadable post titles.

---

## Features

- **Zero white flash** — Applies saved settings at `document_start` before the page paints.
- **3 curated dark presets**:
  - **Slate** — Balanced charcoal tone for everyday editing.
  - **Midnight** — Deeper, high-contrast dark theme for dim rooms.
  - **Warm Dim** — Soft low-blue-light sepia tint for late-night writing.
- **Brightness slider** — Fine-tune screen dimness from `75%` to `105%` (defaults to `94%`).
- **Keep post writing canvas light** — Optionally keep the Compose/HTML editor bright while the rest of Blogger stays dark, making it easy to inspect pasted white backgrounds or preview light-theme posts.
- **Natural media & previews** — Keeps photos, profile avatars, videos, canvases, color pickers, and theme preview iframes in their original colors.
- **Readable editor inputs** — Explicitly preserves `color-scheme: light` before applying the CSS filter so post titles, placeholders, and typing cursors stay crisp and light instead of double-inverting to black.
- **Instant toggle shortcut** — Press `Alt + Shift + D` on any Blogger tab to toggle dark mode on or off without opening the popup.
- **Cross-tab sync & minimal permissions** — Settings persist via `chrome.storage.sync` and update all open Blogger tabs immediately. Requires only the `storage` permission.

---

## Supported Sites

- `https://www.blogger.com/*`
- `https://blogger.com/*`
- `https://draft.blogger.com/*`

Works on any Chromium-based browser that supports Manifest V3 (Google Chrome, Microsoft Edge, Brave, Opera, Vivaldi).

---

## Installation (Load Unpacked)

1. **Download or clone** this repository to a folder you plan to keep on your computer.
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   ```
   *(If downloading as a ZIP from GitHub, extract it first.)*
2. Open your browser's extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave: `brave://extensions`
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the folder containing `manifest.json`.
5. Refresh any open Blogger tab and click the extension icon in your toolbar to customize presets.

---

## Usage & Controls

| Control | Description |
| --- | --- |
| **Power switch** | Turn dark mode on or off globally across Blogger tabs. |
| **Theme Preset** | Switch between `Slate`, `Midnight`, and `Warm Dim`. |
| **Brightness slider** | Adjust overall brightness (`75%`–`105%`). |
| **Keep post writing canvas light** | Double-inverts the Compose/HTML editor so the writing area stays light. |
| `Alt + Shift + D` | Toggle dark mode instantly with a brief on-screen toast. |

---

## Project Structure

```text
├── manifest.json     # Extension configuration (Manifest V3)
├── content.js        # Applies settings at document_start, syncs editor iframes, handles shortcut
├── dark.css          # CSS filter presets, media preservation, and input contrast fixes
├── popup.html        # Toolbar popup markup
├── popup.css         # Toolbar popup styles
├── popup.js          # Popup state and chrome.storage.sync bindings
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

---

## How It Works

Instead of relying on Google's frequently changing, obfuscated Material class names, the extension applies a tuned `invert() hue-rotate(180deg)` filter at the document root and selectively double-inverts media elements (`img`, `picture`, `video`, `canvas`, `embed`, `object`, `.goog-palette`, empty inline `background-image` thumbnails, and theme preview iframes). This keeps every Blogger screen—Posts, Stats, Comments, Earnings, Pages, Layout, Theme, and Settings—consistently dark even as Blogger updates its UI.

A `MutationObserver` in `content.js` watches for newly mounted same-origin Compose editor iframes during single-page navigation so embedded post images stay un-inverted automatically.

---

## Troubleshooting

- **"Manifest file is missing or unreadable"** — Make sure you select the folder that directly contains `manifest.json` (not an outer wrapper folder created when unzipping).
- **Changes don't appear after updating files** — Click the reload icon (`↻`) on your extension card in `chrome://extensions`, then refresh your Blogger tab.
- **Unwanted dark text in an input field** — Reload the extension and confirm you're on `v1.0.2` or newer, which enforces `color-scheme: light` before inversion.

---

## Privacy

Blogger Studio Dark Mode collects zero analytics, sends no network requests, and only stores your chosen theme preferences (`enabled`, `preset`, `brightness`, and `lightEditor`) in `chrome.storage.sync`.

---

## License

MIT License — feel free to use, modify, and share.
