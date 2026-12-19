# Kebun Iqro · Jilid 1–6

An Indonesian-language picture-book reader for a four-year-old beginner and a parent sharing an iPad. The adult models a new sound and listens while the child reads. The child can point, turn pages and return to a familiar animal without reading instructions.

**First release:** all six jilid, a bookshelf, a reader and an automatic bookmark. No audio, pronunciation tools, games, points, accounts or dashboard. The companion HTML is a design sample, not the complete books.

## Isi buku · proposed teaching sequence

| Jilid | Animal cue | Reading progression | Check with the parent |
|---|---|---|---|
| 1 | Pipit · burung | Isolated letters with fathah. Start with *a* and *ba*, then *ba* and *ta*. Slowly introduce the remaining letters and mix previously learned forms. | Can the child read familiar symbols in a different order? |
| 2 | Kelinci | Joined letters with fathah in initial, middle and final positions; short and long *a*. | Can the child recognize familiar shapes when joined and distinguish length? |
| 3 | Kura-kura | Kasrah and dammah, first separately, then mixed with fathah; short and long vowels. | Does the child look at the vowel mark when the letter stays the same? |
| 4 | Gajah | Tanwin, sukun and qalqalah in gradually longer groups. | Can the child read a closed syllable without adding another vowel? |
| 5 | Kucing | Guided examples of tasydid, alif-lam, and stopping at the end of a phrase. | Can the child apply the examples to a new short phrase? |
| 6 | Jerapah | Further nun sukun and tanwin patterns, connected passages and stopping. | Can the child read a new passage with a teacher's guidance? |

This is a scope map, not a transcription. Confirm sequence, exact glyphs and end-of-jilid checks with the family's teacher and edition. Use original reviewed lessons by default. If matching a particular book page for page, obtain the edition and permission to use its content first.

## First session · 2–3 minutes, stop whenever the child is ready

1. **Pilih buku.** Parent says “Yuk, pilih burung!” Open Jilid 1. On later visits show **Lanjut membaca** with the last animal, jilid and page.
2. **Contoh.** Parent points to the rightmost symbol and models its short sound once. Move to the left. Keep Latin spellings off the child's page.
3. **Giliranmu.** Show two familiar cards in a new order. Ask “Coba baca dari kanan.” Wait. If the child hesitates, point to one symbol and model it again. Let the child try without a time limit.
4. **Cukup dulu.** Close the book at any point. Next time start on the same page. Revisit a mixed row before adding another letter. The parent decides when to turn the page.

Proposed first pages, in **spoken order** (first item placed on the right): 01 *a, ba*; 02 *ba, a*; 03 *ba, ba, a*; 04 *a, ba, a*; 05 *ba, ta*; 06 *ta, ba, a*. Spread these over as many days as needed. Do not treat a page turn as mastery.

## iPad design

- Landscape: 3 × 2 book covers. Portrait: 2 × 3. Use the same animal, number and cover color consistently. Put illustrations on covers and in the reader header, away from the Arabic.
- Cream page, dark ink, large Naskh letters and generous space for dots and harakat. Start with two isolated items. Gradually move to short rows. Keep connected words intact. Use real Arabic text with `lang="ar" dir="rtl"` and logical source order.
- Indonesian controls: **Semua buku**, **Sebelumnya**, **Berikutnya**, **Lanjut membaca**. Pair icons and labels, use at least 64 CSS px touch targets and visible pressed states. Keep navigation separate from the right-to-left reading exercise. No swipe required.
- No automatic page turn. At the end of a jilid offer **Baca lagi** and **Semua buku**. All six books accessible from the start.

## Build plan

1. **Content first.** Confirm original versus edition-matched material. For each jilid prepare an ordered index of concepts, examples, cumulative practice and a final reading check. Have a qualified Iqro teacher review all Arabic and progression, beginning with the alif form used in lesson 1.
2. **Reader pilot.** The prototype uses static HTML, CSS, JavaScript modules and bundled Noto Naskh Arabic. Lessons are ordered arrays of whole reading units in `lessons.js`. Review the draft with a teacher before family use.
3. **Complete all six books.** Add the reviewed materials to the same reader. Check for missing pages, broken ordering, missing marks and clipped joined text. Compare each displayed page with its approved source on the actual iPad.
4. **Home Screen and offline use.** Install from Safari using Add to Home Screen. Cache app, fonts, covers and all six books after first load. Save the current book and last page per book locally. Restore after reopening and fall back to the bookshelf if a saved ID is missing.

**Ready when:** the child can find Pipit, the parent can resume any book, Arabic stays correct in both orientations, all six reviewed books open in airplane mode after setup, and the child can read a familiar item in a new order without relying on an illustration.

## Research notes

[Solite Kids](https://solitekids.com/en/apps/iqro-anak-belajar-mengaji-1-6/) and its [book menu](https://solitekids.com/wp-content/uploads/2026/02/2-3-1024x577.png) show six color-coded volumes; the [reader image](https://solitekids.com/wp-content/uploads/2026/02/3-3-1024x577.png) shows Arabic rows and bookmarking. These are public promotional observations, not an installed-app test. [An-Nuha study](https://annuha.ppj.unp.ac.id/index.php/annuha/article/download/161/74) and [UIN Sunan Kalijaga teaching guide](https://digilib.uin-suka.ac.id/id/eprint/57386/1/METODE%20PEMBELAJARAN%20AL-QUR%E2%80%99AN%20Kumpulan%20Metode-Metode%20Belajar%20Huruf%20Al-Qur%E2%80%99an.pdf) inform the direct-reading approach.
