# Upload your updated portfolio

This release includes the complete site with your five-color palette, continuous scrolling, a compact sticky header with a straight active-section underline, an animated background network on the right, expandable entries, illustrations without captions, single-line skills, and a vertically centered About heading.

The small transition taglines above Research and Projects have been removed. Those sections now begin directly with their names.

## Preview first

Extract the ZIP and double-click `PREVIEW.html`. It is self-contained, so it opens in your browser without installing anything. Click Research or Projects, scroll the page, and click an entry's title to expand it.

## Upload to GitHub

1. Open your existing `gkrajnik.github.io` repository. You can save a backup with **Code > Download ZIP**.
2. On your computer, open the `github-files` folder from this package.
3. On GitHub, select **Add file > Upload files**.
4. Drag **all the contents inside `github-files`** into the upload area. This includes `_data`, `_includes`, `_layouts`, `assets`, the Markdown files, `_config.yml`, and `Gemfile`.
5. Keep the folders intact. Upload their contents directly to your repository root by dragging the folders themselves; do not upload the outer `github-files` folder or the ZIP.
6. Commit the changes to `main`. Files with the same paths replace their previous versions.
7. In **Settings > Pages**, use **Deploy from a branch**, **main**, and **/(root)** for GitHub's standard Jekyll publishing. Keep an existing custom workflow only if it builds Jekyll with these files.
8. Wait for the Pages build in **Actions**, then refresh `https://gkrajnik.github.io/`.

Keep your existing README and unrelated files. If an old root `index.html` exists, remove it so `index.md` is the sole homepage source. Remove `.nojekyll` if it exists because the source needs Jekyll processing.

Upload only the contents of `github-files`. `START_HERE.md`, `ALL_CODE.md`, and `PREVIEW.html` are for your reference and do not need to be uploaded.

## What to edit later

| Change | File |
| --- | --- |
| Name, email, GitHub link, description | `_config.yml` |
| Homepage introduction | `index.md`, the `introduction:` line |
| About heading and paragraph | `index.md` |
| Large homepage headline | `_layouts/home.html` |
| Research and project titles, summaries, details, skills, images | `_data/work.yml` |
| Colors, spacing, typography, mobile layouts | `assets/css/style.css` |
| Header and footer | `_layouts/default.html` |
| Scrolling behavior and reveal animations | `assets/js/site.js` |
| Background network shape | `_includes/network.svg` |

Research and project content now lives in `_data/work.yml`. The root `research.md` and `projects.md` files preserve your old URLs by forwarding them into the continuous page. Edit the data file to change entries.

## Add another project

Copy an existing entry in `_data/work.yml`. Use `category: Project` to show it under Projects, or `category: Research` for Research. Give it a unique lowercase `id`, then replace the title, meta, summary, tools, image, details, and optional repository fields. Keep the YAML indentation intact.

To use a real plot or screenshot, upload it to `assets/images`, change that entry's `image:` path, and update `image_alt:`. Existing illustrations are workflow schematics rather than measured results.

## Read or copy all code

`ALL_CODE.md` contains the complete contents of every source file, labeled by its path. It is also useful if you prefer creating or replacing files individually in GitHub's editor.

## Local Jekyll build

With Ruby and Bundler installed, run these from your repository folder:

```sh
bundle install
bundle exec jekyll serve
```

The preview in this package is rendered from the supplied source using a compatible Liquid/Markdown preview pipeline. See `VALIDATION.md` for the checks actually performed and any remaining limitations. The site has not been pushed or published by this release.
