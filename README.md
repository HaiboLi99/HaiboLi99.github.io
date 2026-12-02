# Haibo Li's personal website

## Local development

Install the Ruby version in `.ruby-version` and the Bundler version listed under `BUNDLED WITH` in `Gemfile.lock`.

```sh
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve
```

To run a production build, use `JEKYLL_ENV=production bundle exec jekyll build`.
Keep `Gemfile.lock` in Git so local and GitHub Pages builds use the same dependencies. Bundler's installation directory, `vendor/`, stays local.

## Acknowledgment

I cloned this template from [https://github.com/sbryngelson/academic-website-template.](https://github.com/sbryngelson/academic-website-template)


