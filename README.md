# BRein Studio website

Jekyll / Just the Docs. All six pages are Markdown files. GitHub Pages builds the site from `main` (repository root). Do not add `.nojekyll`.

- `index.md`: home
- `download.md`: installations
- `features.md`: scientific and technical capabilities
- `getting_started.md`: documentation
- `license.md`: academic license
- `acknowledgements.md`: ProB and third-party references
- `_sass/custom/custom.scss`: original style, lightly refreshed
- `assets/js/brein-release.js`: automatically resolves the latest complete stable release. Version 3.3.5 is the static fallback, including when JavaScript is disabled.
- `assets/policy-automaton.svg`: conceptual illustration extracted from the previous website.

Local preview (with Ruby and Bundler installed):

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1 --port 8082
```

Open http://127.0.0.1:8082. The original Gemfile and lockfile are retained; use a compatible Ruby/Bundler installation. Do not copy the old `_site`, Git history, credentials, private models or `infos.txt` into the website.
