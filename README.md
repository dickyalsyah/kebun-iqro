# Kebun Iqro

Landscape-first iPad web reader in Bahasa Indonesia. Iqro 1 has 32 pages and Iqro 2–6 have 30 each. Scroll vertically within a page. The arrows remain available to change pages.

## Lesson source

Buku Iqro' by KH. As'ad Humam and Team Tadarus AMM Yogyakarta. The Arabic exercises and Indonesian notes are from [dyazincahya/iqro-json, EasyOCR snapshot](https://github.com/dyazincahya/iqro-json/tree/6ba3d1a4a6f46e5621763e90d0378a5e9ae59c78/iqro/easyocr). This family reader is for free, noncommercial education. See the [source project's attribution and usage notes](https://github.com/dyazincahya/iqro-json#tidak-untuk-di-komersialisasikan).

The source is a work in progress. Check vowel marks, instructions and reading order against an official printed copy with a teacher. Page 1 of Iqro 1 follows the family's supplied photo instead of the OCR, retaining the hamza and all three final pairs.

## Try it

From this directory run `python3 -m http.server 8080` and open `http://localhost:8080` on the Mac. For a same-Wi-Fi preview on iPad, use `http://<Mac-LAN-IP>:8080` in Safari. Stop the server with Control-C. Opening the HTML directly from Files won't load JavaScript modules.

## Install on iPad

Serve the app files from a static HTTPS host. Open that URL in Safari, use Share → Add to Home Screen, then launch the Home Screen app once while online to cache the books. Reopen in airplane mode to check. A plain HTTP LAN preview cannot register the offline worker. Landscape is preferred; rotate the device if iPadOS does not honor the orientation preference.

Choose a cover to resume reading. Use **←** and **→**, or tap the page counter to jump to a page. Open **Petunjuk** where available for the lesson note. Tap a letter to turn it and its marks red, tap another to move the highlight, or tap it again to clear. Bookmarks save page numbers locally; numbers from the earlier 33-page edition may refer to different material now.

## Maintain

No build step. `index.html` is the entry point. `iqro-style.html` is the earlier design study only. To regenerate the bundled `lessons.js`, run `node tools/import-lessons.mjs /path/to/iqro-json` with the snapshot above. Review the diff and bump the cache version in `sw.js` when publishing changes. Include both font licenses with the bundled fonts.
