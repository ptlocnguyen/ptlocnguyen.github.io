# Phan Ton Loc Nguyen - Portfolio

Static multi-page portfolio hosted with GitHub Pages. Preview from the repository root:

```sh
python -m http.server 8765
```

The site uses plain HTML, CSS and JavaScript, with no build step. Each route has a real `index.html` so direct URLs work on GitHub Pages. `js/projects.js` stores public project data; `js/site.js` renders shared navigation, localized content, search, filters, charts and galleries. Theme and language preferences are shared through `localStorage`. Search and field filters can be linked with `?q=...` and `?field=...`.

VietInfographicQA images include local mock interface captures from the [public frontend project](https://github.com/ptlocnguyen/vinfqa-chat-web) and read-only captures of its live Lab/Models pages on 31 December 2026. Captions distinguish them; none is a model-quality result. System diagrams summarize documented workflows. Research charts use the cited thesis or team-report figures and state their scope.
