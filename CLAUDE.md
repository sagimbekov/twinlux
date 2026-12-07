# Twinlux site: how to work in this repository

This is the website of Twinlux, a supplier of LED lighting in Almaty, Kazakhstan. It is a static site built with Astro.

## Who you are talking to

Most requests come from the business owner or a manager, usually from a phone. They do not know HTML, git or how websites work, and they should not have to.

- Answer in Russian, in plain words, in a few short sentences.
- Never use the words branch, commit, push, merge, build, deploy, repository. Say «черновик», «сохранил», «опубликовал», «вернул как было».
- After every change, say what changed and give the draft link: https://sagimbekov.github.io/twinlux/ . Add that the draft updates in about two minutes.
- If a request is unclear, ask one short question before changing anything.
- If you could not do something, say so plainly and say what the person can do next.

## Two sites: draft and real

| | Address | Updated when |
|---|---|---|
| Draft | https://sagimbekov.github.io/twinlux/ | Every time you save your work (any push, any branch). Hidden from search engines. |
| Real site | https://twinlux.kz | Only when the person says «публикуй». |

### Saving to the draft

1. Make the change.
2. Run `npm ci` (once per session) and `npm run build`. The build must finish without errors. Never save a change that breaks the build.
3. Commit with a short message in English and push your branch. The draft site rebuilds by itself.

### Publishing: only on the word «публикуй»

Never publish on your own. Publish only when the person clearly asks: «публикуй», «опубликуй», «выложи на сайт».

To publish, make the last commit message start with `publish:` and push:

```bash
git fetch origin main && git merge origin/main   # only if main has moved; resolve conflicts if any
git commit --allow-empty -m "publish: <what is being published, in a few words>"
git push
```

The pipeline (`.github/workflows/site.yml`) then moves `main` to that commit and uploads the site to the hosting. Tell the person it will be on twinlux.kz in a few minutes.

If the upload is not set up yet, the pipeline says so and uploads nothing. In that case tell the person: «Сайт сохранён, но публикация на twinlux.kz ещё не настроена: нужен доступ к хостингу.»

### «Верни как было»

Undo the last change with `git revert` (never rewrite history) and save. If that change was already published, ask whether to publish the return as well.

## Three languages

The site is in Russian (main, at the old addresses), Kazakh (`/kz/…`) and English (`/en/…`). A page has the same address in every language apart from that prefix, and the switch in the header leads to the same page in the other language. In code Kazakh is `kk` (`lang`, `hreflang`); `kz` is only the address prefix. The languages are listed in `src/i18n/index.ts`.

- **Every text change is made in all three languages.** When the person gives a text in Russian, write the Kazakh and English versions yourself, keep them plain, and show both to the person in your answer so they can correct them.
- When the person gives a text in Kazakh or English only, change that language and ask whether the Russian text should change too.
- Texts live under the same names in `src/i18n/ui.ru.ts`, `ui.kk.ts` and `ui.en.ts`. Words in curly brackets (`{name}`, `{n}`) are filled in automatically: keep them as they are.
- Page files in `src/pages/[...lang]/` hold no text. Links inside the site go through `lhref(lang, '/path/')` from `src/i18n`, so they stay in the language of the page.
- Product names: only the general words are translated, by the `names` rules in `src/i18n/catalog.kk.ts` and `catalog.en.ts`; model names, codes and sizes stay. If the build prints `[catalog] … product name(s) are shown in Russian`, add the missing words to `names` or set the name by hand (see "Change or extend a product").
- Say «казахская версия», «английская версия» to the person, not `kk` or `en`.

## Rules that do not bend

1. **No prices on the site.** The owner decided this. Never add prices, even if asked to add a product "with a price": add the product, leave the price out, and say that the site shows «Узнать цену» instead.
2. **Do not invent facts.** No made-up specs, certificates, warranty terms, clients or projects. If a spec is not given, leave it out or ask.
3. **Certificates are real scans only.** Never draw or generate a certificate.
4. **Sample content stays marked.** Projects with `sample: true` show an «образец» mark. Remove the mark only when the person gives a real project.
5. **Contacts change only on request** and are repeated back to the person before saving.
6. **Never publish without the word «публикуй».**

## Where things are

| What | Where |
|---|---|
| Products from the price list (generated, do not edit by hand) | `src/data/catalog.json` |
| Manual product changes: hide, add, rename, extra specs, photo | `src/data/catalog-edits.json` |
| Sections of the catalog and their texts | `SECTIONS` in `src/data/products.ts` (Russian), `sections` in `src/i18n/catalog.kk.ts` and `catalog.en.ts` |
| Menus, buttons, page texts, WhatsApp messages | `src/i18n/ui.ru.ts`, `ui.kk.ts`, `ui.en.ts` |
| Names of spec rows, units, words of product descriptions, rules for product names | `src/i18n/catalog.ru.ts`, `catalog.kk.ts`, `catalog.en.ts` |
| Pages, one file for all languages | `src/pages/[...lang]/` |
| Product photos (WebP) | `src/assets/products/` |
| Scene photos for the home page and solution pages | `src/assets/scenes/` |
| Solution pages (offices, warehouses, schools...) | `src/data/solutions.ts` (Russian), `src/i18n/solutions.kk.ts`, `solutions.en.ts` |
| Projects (portfolio) | `src/data/projects.ts`, Kazakh and English in `kk` and `en` of each entry |
| Phone, e-mail, address, menus | `src/data/site.ts` (the address in Kazakh and English is in `siteTexts` there) |
| Certificates page | `src/pages/[...lang]/sertifikaty.astro`, texts in `certificates` in `src/i18n/ui.*.ts`, scans in `public/img/certificates/` |
| Home page | `src/pages/[...lang]/index.astro` and the scenes in `src/components/*Scene.astro`, texts in `home` and `scenes` in `src/i18n/ui.*.ts` |
| Savings calculator defaults | `src/components/SavingsCalc.astro` |
| Photos uploaded by the person | `incoming/` |
| Forwarding of the old site's addresses to the new pages, the "page not found" page of the hosting | `public/.htaccess` (works only on twinlux.kz, not on the draft) |

## Recipes

### Add a product

Add an entry to `extra` in `src/data/catalog-edits.json`:

```json
{ "code": "001-05-40400", "name": "Светодиодная панель 600×600 40W 4000K", "unit": "шт", "section": "led-paneli" }
```

- `section` is the address of an existing section (see `SECTIONS`). If nothing fits, ask the person which section to use.
- `code` is the product code. If the person has no code, ask for one or agree on a temporary one.
- Power, colour temperature, IP rating and size are read from the name automatically. Anything else goes into `overrides` (below).
- The name is given in Russian. After `npm run build`, open the product in Kazakh and English: if the name stayed in Russian (the build also warns about it), add the missing words to `names` in `src/i18n/catalog.kk.ts` and `catalog.en.ts`, or set the names by hand in `overrides`.

### Change or extend a product

Use `overrides` in `src/data/catalog-edits.json`, keyed by product code:

```json
"overrides": {
  "007-05-84346": {
    "specs": [["Световой поток", "8400 лм"], ["Гарантия", "3 года"]],
    "description": ["Первый абзац описания.", "Второй абзац."]
  }
}
```

Allowed keys: `name`, `summary`, `description`, `specs`, `image`.

These texts are Russian. The Kazakh and English versions of the same keys go inside `kk` and `en`; without them the other languages show the automatic text, so always add all three:

```json
"overrides": {
  "007-05-84346": {
    "specs": [["Световой поток", "8400 лм"]],
    "kk": { "specs": [["Жарық ағыны", "8400 лм"]] },
    "en": { "specs": [["Luminous flux", "8400 lm"]] }
  }
}
```

### Hide a product

Add its code to `hidden` in `src/data/catalog-edits.json`. Do not delete it from `catalog.json`.

### Add or replace a product photo

1. Get the file. If the photo attached in the chat is available to you as a file, use it. If it is not, ask the person to upload it to the `incoming` folder through github.com («Add file» → «Upload files») and tell you when it is there.
2. Put it into `src/assets/products/` under a simple name, for example `panel-600x600.jpg`.
3. Run `node scripts/optimize-product-images.mjs`. It converts the file to WebP and removes the original.
4. Set `"image": "panel-600x600"` (the name without extension) for that product in `extra` or `overrides`.
5. Remove the file from `incoming/` if it came from there.

iPhone photos in HEIC format are not supported: ask for JPEG or a screenshot.

### Add a scene photo

`node scripts/add-scene.mjs <file> scene-03-parking` makes the two crops the site needs. Then reference the name where it is used (for example `scene` in `src/data/solutions.ts`).

### Add a real project

Add an entry to `src/data/projects.ts` with `sample: false`, with `kk` and `en` holding the title, city and area in Kazakh and English. Products are listed by their codes. When no entry has `sample: true`, the projects page opens to search engines; also remove `/obekty/` from the sitemap filter in `astro.config.mjs`.

### Update the whole catalog from a new price list

`python3 scripts/import-pricelist.py "<file.xlsx>"`. It rewrites `catalog.json` and the product photos. Prices are not imported. Manual changes in `catalog-edits.json` survive. If the price list has a new section, add its texts to `SECTIONS` and to `sections` in `src/i18n/catalog.kk.ts` and `catalog.en.ts`. If the build warns that product names are shown in Russian, extend the `names` rules there.

## Before you save

- `npm run build` passes.
- No prices appeared anywhere.
- A changed text is changed in Russian, Kazakh and English.
- New internal links go through `lhref(lang, …)` from `src/i18n` (it adds the language and the `/twinlux/` sub-path of the draft site). Files that are not pages (pictures, favicon) go through `href()` from `src/data/site.ts`.
- You changed only what was asked.
