# Florent Delorme — personal website

A responsive graphite-and-lime portfolio with technical project illustrations, light/dark themes, accessible navigation, and reduced-motion support. Based on the December 2026 résumé. No build step or dependencies.

## Preview

Run `python3 -m http.server 8000` in this folder and open http://localhost:8000.

## Publish on GitHub Pages

1. Create a public GitHub repository named `florent765.github.io`.
2. Upload the contents of this folder to its root (including `.nojekyll`).
3. In Settings → Pages, choose Deploy from a branch, `main`, and `/ (root)`.
4. The site will appear at https://florent765.github.io/.

For a project repository, the same files work under a repository subpath.

## Edit

- `index.html`: profile, experience, projects, and contact details.
- `style.css`: responsive layout and light/dark colors.
- `script.js`: theme preference and section navigation.
- `resume.html`: printable résumé; the Print / save PDF button opens the browser print dialog.

The original PDF could be read but could not be downloaded in this session. The included résumé is an HTML version based on its text. If you add the original PDF later, change the CV link to point to it.

Project result numbers come from the supplied résumé. Project diagrams are schematic, not additional benchmark results. Repository-specific links were not available, so the website links to the verified GitHub profile. No analytics, backend, or cookies are included; localStorage only remembers the theme. Google Fonts are optional; system fonts are used when offline.

## Design references

- https://karpathy.ai/ — direct personal introduction and experience.
- https://lilianweng.github.io/ — restrained technical presentation.
- https://eugeneyan.com/ — concise profile and work-first organization.
