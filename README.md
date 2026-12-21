<div align="center">

# دفتر · Daftar

**A Persian poem page maker that runs entirely in your browser.**

[**▶ Open the app**](https://daftare-man.ir/) · [Report a bug](https://github.com/ParsaBordbar/Daftar/issues) · [فارسی](FA-README.md)

[![Deploy](https://github.com/ParsaBordbar/Daftar/actions/workflows/deploy.yml/badge.svg)](https://github.com/ParsaBordbar/Daftar/actions/workflows/deploy.yml)
[![License: GPL-3.0-only](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![No backend](https://img.shields.io/badge/backend-none-brightgreen)](#privacy-what-leaves-your-browser)
[![Poems: Ganjoor](https://img.shields.io/badge/poems-Ganjoor-8b5e34)](https://ganjoor.net)

<p>
  <img src="docs/page-kaghaz.png"  width="30%" alt="Rumi's ney-nameh on aged paper in Noto Nastaliq" />
  <img src="docs/page-shab.png"    width="30%" alt="The same poem on the night paper in Amiri naskh" />
  <img src="docs/page-zaferan.png" width="30%" alt="The same poem on saffron paper in Gulzar nastaliq" />
</p>

<sub>Rumi's نی‌نامه, exported at Instagram-story size — aged paper / نستعلیق · night / نسخ · saffron / گلزار</sub>

</div>

---

## What this is

Type or paste a Persian poem — or pull one straight out of the [Ganjoor](https://ganjoor.net) corpus — pick a
typeface and a paper, and export a finished book page as a high-resolution PNG sized for wherever you're posting it.

There is no server, no account, and no build step between you and the image. The whole app is a static bundle on
GitHub Pages.

> **Try it now → <https://daftare-man.ir/>**

## Feature tour

### The Persian canon, built in

Browse Ganjoor's ~234 poets and ~132,000 poems in-app, pick one, trim it to the beits you want, and drop it onto
the page with title, poet, and source filled in. Body type auto-fits whatever you selected.

Half-remember a hemistich? Full-text search finds the poems containing it, scoped either to the poet you're
browsing or across all of Ganjoor, with matches highlighted in the snippet.

### 19 Persian typefaces

Four groups — نستعلیق (nastaliq), نسخ (naskh), بی‌سریف (sans), تزئینی (decorative). Every face is free and openly
licensed, and each was checked for the Persian letters پ چ ژ گ ک ی before being added. Fonts load on demand, so
the initial visit loads only the fonts in use. The sans group includes [Noto Sans Arabic](https://fonts.google.com/specimen/Noto+Sans+Arabic).

### 8 paper themes

`کاغذ` aged paper · `شب` night · `لاجورد` lapis · `فیروزه` turquoise · `زعفران` saffron · `سپید` white ·
`انار` pomegranate · `زغال` charcoal — each with its own ink, accent, and gilt colours.

### Layout and ornament

Three verse layouts: one hemistich per line, paired hemistichs for the classical بیت, and ragged-right for
free verse (شعر نو). Manuscript ornaments: divider, double frame, corner pieces, or a شمسه rosette. You can also
choose from 60 Persianate artwork options from [NaarDoon](https://library.eranshahr.com/); the selected motif is
shown in previews, with contributor credits and links to the relevant NaarDoon collections shown
in the picker.

The paper-texture controls also include an original Eranshahr-inspired tilework pattern, built from CSS gradients
and layered over any paper theme.

NaarDoon images load directly from the [Sassanian collection](https://library.eranshahr.com/?mode=collection&value=Sassanian)
and [Miniature Painting collection](https://library.eranshahr.com/?mode=collection&value=Miniature+Painting).
They require an internet connection and are excluded from the app bundle and service worker precache.
Image and PDF exports depend on the library allowing cross-origin reads.

| NaarDoon artwork | Contributor | Live image |
| --- | --- | --- |
| Sasanian Flower/Leaf | Narges Nozaem | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6b0/7ff/7e6/6b07ff7e6018c307014746.png) |
| Sasanian Bird | Narges Nozaem | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6b0/6d5/95a/6b06d595ae9da924737608.png) |
| Sasanian water with birds and fish | Mohaddeseh Zarei | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6af/b48/eca/6afb48eca7072466227881.png) |
| Sasanian bird and fish | Mohaddeseh Zarei | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6af/b46/52d/6afb4652dc9dc216289476.png) |
| Sasanian bird | Mohaddeseh Zarei | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6af/b46/23b/6afb4623b1530366297458.png) |
| Sasanian lion | Mohaddeseh Zarei | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6af/b45/f0d/6afb45f0d1809209537396.png) |
| Sasanian lion and cubs | Mohaddeseh Zarei | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6af/b45/a1d/6afb45a1d152f601226229.png) |
| Sasanian lion cub | Mohaddeseh Zarei | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6af/b44/ff6/6afb44ff67b52942198880.png) |
| Sasanian plant | Mohaddeseh Zarei | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6af/b44/74e/6afb4474e529f482168238.png) |
| Sasanian water | Mohaddeseh Zarei | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6af/b43/efc/6afb43efc9521632499827.png) |
| Sasanian Decorative Border Motif | Mohaddeseh Zarei | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6af/0a7/70b/6af0a770bb5fe516312684.png) |
| Sasanian Bow Motif | Mohaddeseh Zarei | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6af/0a6/f4e/6af0a6f4e9649494245371.png) |
| Sasanian Hatchet Motif | Mohaddeseh Zarei | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6af/0a5/bec/6af0a5bece6eb283930453.png) |
| Sasanian Tree motif | Mohaddeseh Zarei | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6af/0a3/432/6af0a34321e51478215836.png) |
| رقصنده | Farzane Hi | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6ad/2fe/9e8/6ad2fe9e83f0e663931796.png) |
| Sasanian Bird | Fatemehzahra Horri | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6ac/93e/5b6/6ac93e5b69c31630167247.png) |
| Sassanian King | Negin Khorsandi | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6ac/663/a54/6ac663a542afd815421569.png) |
| Sassanian Ram | Negin Khorsandi | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6ac/663/081/6ac663081a964907539671.png) |
| Sassanian Motif | Negin Khorsandi | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6ac/661/ed7/6ac661ed7d5dc250633626.png) |
| Sassanian Motif | Negin Khorsandi | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6ac/661/16f/6ac66116f30ff930477735.png) |
| Little river creek | Mohammad Rasoulipour | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/bce/45e/628bce45e3192353208744.png) |
| Black and white bird / magpie | Zeinab Eslami | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/a9f/fe7/628a9ffe798c9896144617.png) |
| Herons | Zeinab Eslami | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/a9b/fdb/628a9bfdb01a2191103853.png) |
| Two ducks | Zeinab Eslami | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/a97/7a5/628a977a55ba5727206036.png) |
| Green parrot | Zeinab Eslami | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/a92/cd3/628a92cd3b0c2346274602.png) |
| Hoopoe | Zeinab Eslami | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/a8e/e29/628a8ee29a183328607933.png) |
| Goat on rock | Sadaf Kazemian | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/a78/896/628a7889612ed259885101.png) |
| Tree | Mojdeh Daneshvar | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/a6c/cce/628a6ccced600281107095.png) |
| Two Little Birds | Mohammad Rasoulipour | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/a6a/487/628a6a4877500302681058.png) |
| Tree with pink bloom | Mojdeh Daneshvar | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/9ac/956/6289ac95659d3396227734.png) |
| Tree and sparrows | Mojdeh Daneshvar | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/9ac/6b5/6289ac6b52ef2640477588.png) |
| Red sun umbrella with golden dragons | Mojdeh Daneshvar | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/9ab/f2b/6289abf2b21e4073047831.png) |
| Persian zebra | Mojdeh Daneshvar | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/9ab/c4e/6289abc4edcd0808602701.png) |
| Dancing man | Niloofar Karimi | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/936/d57/628936d5708ad781032598.png) |
| Stork | Zeinab Eslami | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/92a/52d/62892a52d8dc2773303986.png) |
| White Rooster | Mohammad Rasoulipour | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/919/a6d/628919a6d9255690672432.png) |
| Peacock | Zeinab Eslami | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/913/ee9/628913ee9ef47735419455.png) |
| Trumpet | Zeinab Eslami | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/87b/645/62887b645134e950905186.png) |
| Drum | Zeinab Eslami | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/87a/9d9/62887a9d96730378084678.png) |
| Blue dome | Mojdeh Daneshvar | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/851/877/6288518778a8e342626771.png) |
| Sasanian Flower Pattern | Narges Nozaem | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6a7/cbf/b2b/6a7cbfb2b33f9432989824.png) |
| Sasanian Circular Frame | Narges Nozaem | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6a7/a00/416/6a7a00416c7f1111569596.png) |
| Sasanian Palmette Leaves | Narges Nozaem | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6a7/a00/011/6a7a000114f05660994043.png) |
| Sasanian Roundel With Palmettes | Narges Nozaem | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6a7/9ff/1e2/6a79ff1e2d6de109681971.png) |
| Sasanian Pheasant In A Circular Frame | Narges Nozaem | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6a9/333/fdb/6a9333fdb3851285559798.png) |
| Sasanian Plate Lion Devouring A Deer | Narges Nozaem | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6a9/215/25d/6a921525d28a5816631217.png) |
| Sasanian Stag,Deer | Narges Nozaem | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6a9/1e2/622/6a91e26222f00451255296.png) |
| Sasanian Ram | Narges Nozaem | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6a9/1d0/cc6/6a91d0cc6773d408208715.png) |
| Sasanian Simurgh,Simorgh | Narges Nozaem | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6a8/078/0f4/6a80780f4591e821901675.png) |
| Sasanian Stag | Narges Nozaem | [PNG](https://library.eranshahr.com/storage/app/uploads/public/6a8/49e/145/6a849e14543a3452082602.png) |
| Man With A Bird | Sadaf Kazemian | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/3d0/167/6283d01673dc7083271655.png) |
| Simorgh Hunts | Niloofar Karimi | [PNG](https://library.eranshahr.com/storage/app/uploads/public/627/c21/8c2/627c218c201cc816659121.png) |
| Bowl Of Pomegranates | Mohammad Rasoulipour | [PNG](https://library.eranshahr.com/storage/app/uploads/public/627/7f6/5b1/6277f65b18866078561515.png) |
| Fruit Bowl Pears And Pomegranate | Mohammad Rasoulipour | [PNG](https://library.eranshahr.com/storage/app/uploads/public/627/54d/a54/62754da545f7c687078146.png) |
| Golden Lion | Mohammad Rasoulipour | [PNG](https://library.eranshahr.com/storage/app/uploads/public/627/2b0/4d1/6272b04d1a6bf400792249.png) |
| Man Playing Tar | Niloofar Karimi | [PNG](https://library.eranshahr.com/storage/app/uploads/public/629/47b/33f/62947b33f0c63299920096.png) |
| Man And Dervish | Niloofar Karimi | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/d3c/284/628d3c284d767150864008.png) |
| White Bird With Open Wings | Zeinab Eslami | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/be3/fbd/628be3fbd4b77844544955.png) |
| Hoopoe | Zeinab Eslami | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/a8e/e29/628a8ee29a183328607933.png) |
| Peacock | Zeinab Eslami | [PNG](https://library.eranshahr.com/storage/app/uploads/public/628/913/ee9/628913ee9ef47735419455.png) |

### 13 export sizes, at 1× / 2× / 3×

| Preset | 1× pixels | Preset | 1× pixels |
| --- | --- | --- | --- |
| Instagram story | 1080 × 1920 | Telegram | 1280 × 1600 |
| Instagram square | 1080 × 1080 | A4 print | 1240 × 1754 |
| Instagram portrait | 1080 × 1350 | A5 print | 874 × 1240 |
| Pinterest | 1000 × 1500 | Phone wallpaper | 1440 × 3120 |
| Pinterest long | 1000 × 2100 | Desktop wallpaper | 2560 × 1440 |
| LinkedIn | 1200 × 628 | | |
| LinkedIn square | 1200 × 1200 | | |
| X / Twitter | 1600 × 900 | | |

The A4 and A5 presets are 150 dpi at 1×, so export them at **2× for a true 300 dpi print file**
(2480 × 3508 and 1748 × 2480).

### Surprise me

The dice button (شانسی) drops a random Ganjoor poem onto the page — weighted toward the well-known poets so most
draws land on Hafez, Saadi, Rumi, Ferdowsi and friends, with the long tail of ~234 poets for the rest. The same
button inside the browser opens the poem there so you can pick the beits first.

### Your own picture behind the paper

Upload, drag-drop or paste (Ctrl+V) an image and it sits under the paper with an opacity slider; grain, vignette
and the other paper effects still render on top. The image is downscaled to 2600 px on the long edge and kept in
this browser only — it never goes into a share link.

### Undo, redo, keyboard

Every change is undoable (Ctrl+Z, Shift for redo; Cmd works too on a Mac); bursts of typing or a slider drag collapse into one step.
Shortcuts for export, copy, Ganjoor, new / duplicate page and page navigation are listed under «کلیدهای میانبر»
in the actions panel. Letters go by physical key, so a Persian layout works too.

### Works offline

A service worker precaches the app shell, bundled fonts and decor art on the first visit. Google-hosted faces and
Ganjoor poems are cached as you use them, so a face or poem you have opened once stays available without a
connection.

The install manifest includes the app identity, standalone display, app icons and phone/desktop screenshots. Its
relative URLs keep installs working both at the custom-domain root and under a GitHub Pages project path. On
supported browsers, install Daftar from the browser's install or add-to-home-screen command.

### Future Android APK

Daftar is currently a static PWA; this repository does not build or sign an APK. Packaging it later as an Android
Trusted Web Activity (TWA) will require a stable HTTPS domain and a Digital Asset Links file at
`/.well-known/assetlinks.json` containing the Android package ID and signing-certificate SHA-256 fingerprint.
Those app/signing details must be chosen before that verification file can be created.

### Share links that carry the whole page

The full page state is LZ-compressed into the URL fragment. Nothing is stored anywhere — the recipient opens the
link and gets your exact page, still editable.

## Privacy: what leaves your browser

| | Leaves your machine? |
| --- | --- |
| Your poem text, title, layout, and the exported PNG | **No.** Rendered and encoded locally; export never uploads. |
| Share links | **No.** The state lives in the URL fragment, which browsers never send to a server. |
| Background image | **No.** Stored in this browser's `localStorage` only, and left out of share links. |
| Browsing / reading Ganjoor poems | Yes — plain file reads from the `ganjoor-data` snapshot on jsDelivr. |
| Ganjoor full-text search | Yes — your search term is sent to Ganjoor's public API (`api.ganjoor.net`). |
| Page counter | A bare increment to a public counter service. No content, no identifiers. |

## Run it locally

```bash
git clone https://github.com/ParsaBordbar/Daftar.git
cd Daftar
npm install
npm run dev
```

| Script | Does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) then build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | [oxlint](https://oxc.rs) |
| `npm run deploy` | Build and push `dist/` to `gh-pages` from your machine |

## Deploy

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds with
`VITE_BASE=/` for the custom domain, copies `index.html` to `404.html` so deep links survive, and publishes to
Pages. Enable it once under **Settings → Pages → Source: GitHub Actions**, and set the custom domain there to
`daftare-man.ir`. `public/CNAME` keeps that setting from being reset on the next deploy.

DNS for the domain, at whoever hosts its records:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `parsabordbar.github.io` |

To publish from your machine instead, set `VITE_BASE` explicitly — the default in `vite.config.ts` is
lowercase `/daftar/` and GitHub Pages paths are case-sensitive:

```bash
VITE_BASE=/Daftar/ npm run deploy
```

## How it works

### Where the poems come from

[`ganjoor/ganjoor-data`](https://github.com/ganjoor/ganjoor-data) publishes the Ganjoor corpus as plain JSON over
jsDelivr with CORS open, so the app reads it straight from the CDN and still has no backend.

`src/lib/ganjoor.ts` fetches three file kinds — `manifest.json` for the poet list, `_cat.json` for a book or
chapter, and one file per poem — caching each in memory and `sessionStorage`. Ganjoor stores a beit as two verses
sharing a `CoupletIndex`, tagged `Right` (first hemistich) and `Left`; `toCouplets` maps that onto the page's
stanza model and drops editorial `Comment` verses.

The snapshot tracks `@main` by default. Pin a frozen revision with `VITE_GANJOOR_REF=<commit-sha>`.

> The `ganjoor-data` repository declares no license. The poems are classical and long out of copyright, and this
> app reads the data at runtime rather than redistributing it — but settle terms with the Ganjoor maintainers
> before vendoring a copy into your own repo.

### Why the export matches the preview

`html-to-image` can only inline fonts it can read, and it cannot read rules out of a cross-origin stylesheet. So
every face — bundled or Google-hosted — is fetched, base64-encoded, and injected as a data-URL `@font-face` at
runtime (`src/lib/fonts.ts`). That CSS is handed to `html-to-image` as `fontEmbedCSS`, which both guarantees the
PNG matches the preview and skips a redundant stylesheet walk on every export.

The page also lives in the DOM at its true logical size (1080 × 1920 and so on) and is shrunk with a CSS transform
only for preview — so the export is a pixel-exact capture, not a re-render at a different size.

### Configuration

| What | Where |
| --- | --- |
| Product name, URL, watermark, Persian copy | `src/lib/brand.ts` |
| Font roster | `src/lib/fonts.ts` |
| Paper themes | `src/lib/themes.ts` |
| Export sizes | `src/lib/formats.ts` |
| Counter endpoint | `src/lib/counter.ts`, or `VITE_COUNTER_NS` / `VITE_COUNTER_KEY` |
| Ganjoor data revision | `VITE_GANJOOR_REF` (default `main`) |
| Pages base path | `VITE_BASE` (default `/daftar/`) |

The counter defaults to a free public service. If it's unreachable, blocked, or rate-limited, the app falls back
to a local-only count and keeps working — so swapping it out is a one-file change with no other consequences.

## Font licensing

All 19 pickable faces are free and openly licensed. Seventeen are SIL OFL 1.1 fetched from Google Fonts at runtime,
so this repository does not redistribute them.

Two are bundled in [`public/fonts/`](public/fonts/README.md): **Mikhak** (SIL OFL 1.1) and **Tanha** (Bitstream
Vera Fonts License, author's changes in the public domain). Both licenses require their notice to ship alongside
the font, so `Mikhak-OFL.txt` and `Tanha-LICENSE.txt` must stay in that directory.

Ten previously bundled families were removed for asserting copyright without granting a license, or reserving all
rights outright — see the "Removed" section of `public/fonts/README.md`. The picker is generated from the `FONTS`
array in `src/lib/fonts.ts`, so adding or dropping a face is a one-file change.

## License

Copyright (C) 2026 Parsa Bordbar.

The original software code in Daftar is licensed under the [GNU General Public License, version 3 only](LICENSE)
(GPL-3.0-only). You may use, modify, and redistribute covered code under its terms. When you convey a covered
work, the GPL's conditions include preserving the license and making the corresponding source available; modified
covered works must remain under the GPL.

The GPL does **not** require sending changes upstream or contributing them to the Daftar developers. Merely using
the hosted app without receiving a copy is not conveying the software. This project uses GPLv3, not the AGPL.

The GPL applies only to material whose rights are licensed by this project. It does not relicense third-party
assets or dependencies, which remain under their own terms:

- **Bundled fonts** — Mikhak (SIL OFL 1.1) and Tanha (Bitstream Vera Fonts License). Keep
  `public/fonts/Mikhak-OFL.txt` and `public/fonts/Tanha-LICENSE.txt` in any fork or build. See
  [`public/fonts/README.md`](public/fonts/README.md).
- **Google-hosted fonts** — SIL OFL 1.1, fetched at runtime, never redistributed here.
- **NaarDoon artwork** — the 60 artwork options remain the artists' third-party works, with their contributor credits and
  collection links listed above. The source pages describe reuse but do not provide a formal per-item license.
  GPL does not grant additional rights to redistribute the artwork.
  Check and follow the artists' or library's separate permission terms when redistributing those assets.
- **Poems** — the Ganjoor corpus, read from the CDN at runtime. The texts are classical and out of copyright, but
  `ganjoor-data` itself declares no license; see [Where the poems come from](#where-the-poems-come-from).

---

<div align="center">

Built by [Parsa Bordbar](https://github.com/ParsaBordbar) · Poems by [Ganjoor](https://ganjoor.net)

</div>
