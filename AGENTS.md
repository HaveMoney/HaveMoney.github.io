# Agent notes

This repository is the **published GitHub Pages output** for the 菟丝子 (tusizi) company site (`tusizi.net`). It is already-generated Hexo 5 HTML/CSS/JS. There is no `package.json`, theme source, `_config.yml`, or `source/` tree here.

## Cursor Cloud specific instructions

- There is nothing to install. The startup update script is a no-op (`true`). Do not run `npm install`, Hexo, or a SCSS compiler; the Hexo source and Bourbon/Materialize Sass partials are not in this checkout.
- Serve from the repository root over HTTP. Root-absolute asset URLs such as `/img/...` and `/favicons/...` break if you open `index.html` as `file://`.
- Start the local preview (idempotent: skip if port 8080 already answers):

```bash
python3 -m http.server 8080 --bind 0.0.0.0
```

- Open `http://127.0.0.1:8080/`. Core product actions are on the one-page homepage: project tiles open Materialize modals (`#project0` StarMap, `#project1` 你の日记, etc.), blog tiles open post modals, About tiles open team modals.
- Lint, unit tests, and a source build are not defined. Regeneration would require the unpublished Hexo project; do not treat `sass/` as a working stylesheet pipeline.
- Optional third-party scripts (Font Awesome CDN, Google Maps without a key, Mailchimp subscribe) are leftovers from the theme. They are not required to preview the site.
