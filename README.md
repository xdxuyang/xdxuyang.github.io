# Xu Yang's academic homepage

A Jekyll site for GitHub Pages. The homepage provides a short introduction and recent news; publications, news, and service have dedicated pages.

## Update content

- `_data/news.yml`: news entries, newest first. Each item has `date` and `text` fields.
- `_data/publications.yml`: three lists, `review`, `journals`, and `conferences`. Each entry is an HTML string. Keep each list in descending year order; put undated entries last. Format authors as initials and surname (for example, `X. Yang`), journals by full title, and conferences by common abbreviation followed by year. Move a paper from `review` to the appropriate published list when it appears in a journal or proceedings.
- `index.html`: biography, research interests, and profile links.
- `service.html`: academic service.
- `_layouts/academic.html` and `assets/css/academic.css`: shared layout and visual style.

The data files use JSON syntax, which is valid YAML. Preprints without a confirmed publication are listed under Under Review; verify their actual status before publishing. Some Scholar records abbreviate long author lists and should be checked against the paper.

To preview with Ruby and Bundler installed, run `bundle install` and `bundle exec jekyll serve`, then open the local address shown by Jekyll. GitHub Pages builds the site after changes are pushed to the publishing branch.
