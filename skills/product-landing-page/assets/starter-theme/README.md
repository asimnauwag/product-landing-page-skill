# Starter theme

Unstyled Shopify plumbing. Rename the `lp` prefix to one that is unique to your product, then design your own look on top.

- `snippets/lp-assets.liquid`: loads the CSS and JS. Render it at the top of every section.
- `snippets/lp-media.liquid`: one media slot. Video first, then image, then a hint shown only in the theme editor.
- `snippets/lp-buybar.liquid`: sticky buy bar. Render it once, from your hero.
- `sections/lp-faq.liquid`: an example section with settings, blocks and a preset.
- `assets/lp.css`, `assets/lp.js`: bare layout, lazy videos, accordion fix, sticky bar, theme editor hooks.

The sticky bar expects `data-lp-hero-button` on the hero button, `id="pricing"` on the pricing section and
`data-lp-buy` on the main plan's buy button.
