# jusyind-afk / project index

[Open the portfolio](https://jusyind-afk.github.io/) · [简体中文](README.zh-CN.md)

A bilingual, dependency-free index of eight open-source projects. Pick a project to see an original SVG illustration, a question it tackles and a direct link to the demo or guide. The illustrations are diagrams, not benchmark results. [Field notes](https://jusyind-afk.github.io/blog/) contains three reproducible code walkthroughs.

Open `docs/index.html` locally or run `python -m http.server 8080 --directory docs --bind 127.0.0.1`. No API keys, tracking or build step. GitHub Pages serves `/docs` from `main`.

The fragment stores the language and selection, for example `#zh/splitprobe`. Browser back/forward restores both. Edit the trusted catalog and illustration functions in `docs/projects.js` together when adding projects.
