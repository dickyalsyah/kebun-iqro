# Kebun Iqro

Landscape-first iPad web reader in Bahasa Indonesia. The six books have 33 single-page views. Iqro 1 uses the supplied first page as its spacing and reading-order reference. Later pages are original practice material. A teacher still needs to verify the Arabic, examples and sequence before use with a child.

## Try it

From this directory run `python3 -m http.server 8080` and open `http://localhost:8080` on the Mac. For a same-Wi-Fi preview on iPad, use `http://<Mac-LAN-IP>:8080` in Safari. Stop the server with Control-C. Opening the HTML directly from Files won't load JavaScript modules.

## Install on iPad

Serve the app files from a static HTTPS host. Open that URL in Safari, use Share → Add to Home Screen, then launch the Home Screen app once while online to cache the books. Reopen in airplane mode to check. A plain HTTP LAN preview cannot register the offline worker. Landscape is preferred; rotate the device if iPadOS does not honor the orientation preference.

Choose a cover to resume reading. Use **Sebelumnya** and **Selanjutnya**, or tap the page counter to jump to a page. Tap a letter to turn it and its marks red, tap another to move the highlight, or tap it again to clear. The reading position stays on this device and can be lost if site data is cleared. No microphone, login or analytics.

## Maintain

No build step. `index.html` is the entry point. `iqro-style.html` is the earlier design study only. Update `lessons.js` in reading order; keep each word intact. Bump the cache version in `sw.js` when publishing changes. Include both font licenses with the bundled fonts.
