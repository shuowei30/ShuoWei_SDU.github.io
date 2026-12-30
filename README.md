# Shuo Wei's Homepage

This repository hosts the personal homepage of **Shuo Wei**.

Website: <https://shuowei30.github.io/ShuoWei_SDU.github.io/>

## Contents

- `index.md` contains the introduction. Profile links are in `_config.yml`.
- `_data/publications.yml` stores preprints and journal articles. Author links are in `_data/coauthors.yml`.
- `_data/talks.yml` lists talks and conferences.
- `_layouts/homepage.html` and `_includes/` render the page.
- `assets/css/homepage.css` controls the responsive layout and dark theme.
- `assets/papers.js` adds paper search and BibTeX copying. The papers and citations also work without JavaScript.
- `assets/img/petersen.svg` is the navigation mark and favicon.

## Maintenance

The site is built with Jekyll and deployed by GitHub Pages from the root of the `main` branch.

Add a preprint at the top of `preprints` in `_data/publications.yml`. Keep each arXiv identifier in quotes. The template builds the abstract, PDF and BibTeX links from the entry.

```yaml
  - title: "A Proof of Mader's Subdivision Conjecture"
    authors: [Yufei Chang, Yangyang Cheng, Zhilan Wang, Shuo Wei]
    arxiv: "2612.22664"
    lean: "https://github.com/shuowei30/Mader-Subdivision-Conjecture"
```

The optional `lean` field works in either list. Omit it when no public formalization is available. A paper can also have a short `summary` or a `bib_title` with LaTeX notation. For a journal article, follow the entry under `articles` and use `pdf` only for a direct PDF link.

## Acknowledgement

This homepage is adapted from the [Minimal Light](https://github.com/yaoyao-liu/minimal-light) Jekyll theme, with custom content, layout, and styling for Shuo Wei's profile.
