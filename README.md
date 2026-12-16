# Shuqing Luo

Personal academic website built with Jekyll for GitHub Pages. The homepage, [publication archive](publications.md) and [awards page](awards.md) share a layout and content. All fonts, figures, and profile assets are served locally.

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

Add papers in reverse chronological order. Give each paper a unique lowercase `name` for its anchor, such as `#asyncspade`. Keep arXiv identifiers in quotes. An asterisk marks equal contribution. Set `preprint: true` for public preprints. To feature a paper, add `featured: true`, a short `desc` and a `figure` entry following the AsyncSpade example. Store the figure in `assets/figures/` and record its pixel dimensions, figure number, caption and alt text.

The website uses a public CV. Check for private contact details and unpublished submissions before replacing it.

## Featured figures

Each image is a lossless WebP rendering of the indicated figure or panel from the published paper. The website supplies a short caption. Select the image to inspect the labels at a larger size.

| Paper | Published source | Figure |
| --- | --- | --- |
| AsyncSpade | [ICML 2026, PDF page 5](https://raw.githubusercontent.com/mlresearch/v306/main/assets/luo26g/luo26g.pdf#page=5) | [6. Asynchronous decoding](assets/figures/asyncspade-fig6.webp) |
| Mozart | [NeurIPS 2025, PDF page 6](https://proceedings.neurips.cc/paper_files/paper/2025/file/a46c84276e3a4249ab7dbf3e069baf7f-Paper-Conference.pdf#page=6) | [5. 3.5D chiplet architecture](assets/figures/mozart-fig5.webp) |
| Occult | [ICML 2025, PDF page 5](https://raw.githubusercontent.com/mlresearch/v267/main/assets/luo25f/luo25f.pdf#page=5) | [4. efficient all2all communication](assets/figures/occult-fig4.webp) |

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
