# Website—standing instructions

One git repo, published to GitHub Pages at adam-costa.com. Root vault rules still apply; this file adds the website-specific ones.

## Repo layout

- `_source/` — authoring source. Chapters and essays live in `_source/financial-freedom/`, `_source/productivity/`, and `_source/life/`, one `.md` per page. Landing pages and the homepage stay flat in `_source/`.
- `_source/images/` — image source. The build copies only the images actually used into `Website/images/`.
- `Website/images/` — **generated**. Don't edit by hand and don't treat it as a duplicate of `_source/images/`; GitHub Pages serves it, so it has to be committed.
- `tools/` — the browser tools, published at adam-costa.com/tools/.
- `_to_delete/` — quarantine. Files staged for removal, awaiting review. Never read from it, never build from it.
- Never delete `CNAME`.

`tools/How to publish.md` is the single process doc for everything website-related. It's a private working note, kept out of the repo via `tools/.gitignore`. **Whenever a new website process comes up—publishing, navbar, domains, repo layout—update that doc. Don't create a new one.**

## Publishing

```bash
cd Website/_source
python3 build_site.py
python3 patch_nav.py
```

Then commit and push. `build_site.py` builds in place into `Website/` by default and only refreshes the generated sections—financial-freedom, productivity, life, privacy, disclaimer, homepage, 404. It leaves `tools/`, `CNAME`, and `style.css` untouched. Preview without touching the live tree with `SITE_OUT=/tmp/site python3 build_site.py`.

Running `build_site.py` without `patch_nav.py` leaves the nav links relative instead of absolute. Always run both.

## The section-folder rule

`read_page` picks a page by globbing `_source/*/[slug].md` and falls back to the flat `_source/[slug].md`. Two consequences:

1. The section-folder copy wins. Edit those, not the flat files.
2. **Any subfolder of `_source/` is a candidate section folder.** Don't create scratch or archive folders inside `_source/`—a folder named `_to_delete` or `_old` there will be globbed and can silently win a page. Put them one level up, in `Website/`.

## Tool pages

- Each tool is a single self-contained HTML file in `tools/`. Data-heavy tools keep their data in a sibling `.js` file.
- Shared chrome—the site header, nav dropdown, footer, and base resets—lives in `tools/tools-shared.css`. Link it; don't paste another copy inline. Tool-specific styling stays inline in the page.
- `exhale-standalone.html` is deliberately self-contained. Leave it fully inline.
- `launch.html` is unlisted on purpose: not in the nav, not in `tools/index.html`, and carrying a noindex tag. Queues live in browser local storage only, never in the repo.
- New tools need a card in `tools/index.html` and a nav entry.
