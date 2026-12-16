# Shuqing Luo

Personal academic website built with Jekyll for GitHub Pages. The homepage, [publication archive](publications.md) and [awards page](awards.md) share a layout and content. All fonts, illustrations, and profile assets are served locally.

## Editing

| Content | Source |
| --- | --- |
| Biography | [index.md](index.md) |
| Name, email, profile links, portrait and CV paths | [_config.yml](_config.yml) |
| Papers, preprints, author order and citations | [_data/publications.yml](_data/publications.yml) |
| Experience, education and reviewing | [_includes/experience.html](_includes/experience.html) |
| Honors and awards | [_includes/awards.html](_includes/awards.html) |
| Public CV | [Shuqing_Luo_CV.pdf](assets/Shuqing_Luo_CV.pdf) |
| Styles and browser behavior | [site.css](assets/site.css) and [site.js](assets/site.js) |

Add papers in reverse chronological order. Give each paper a unique lowercase `name` for its anchor, such as `#asyncspade`. Keep arXiv identifiers in quotes. An asterisk marks equal contribution. Set `preprint: true` for public preprints. To feature a paper, add `featured: true`, a short `desc`, descriptive `alt` text and a matching SVG in `assets/figures/`.

The website uses a public CV. Check for private contact details and unpublished submissions before replacing it.

## Local preview

With Jekyll installed, run the following commands in the repository root.

```sh
jekyll build --safe --strict_front_matter
jekyll serve
```

Check [the homepage](http://localhost:4000/), [publications](http://localhost:4000/publications/) and [awards](http://localhost:4000/awards/). Restart Jekyll after changing the configuration.

The site uses standard Liquid and Markdown and requires no custom plugins. The configuration excludes example pages, documents and assets inherited from the original template. Those files remain in Git history and in the source tree. The site targets the default GitHub Pages domain.

## Credits

The original template is covered by the [MIT license](LICENSE). The bundled Inter, Source Serif 4 and Noto Serif fonts have their own [SIL Open Font Licenses](assets/fonts/).
