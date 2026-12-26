# Product Landing Page Skill

An agent skill that plans, writes, designs, builds and ships a sales landing page for your product. I made it while building pages for my own digital products, and it works for products in general.

Most AI landing pages look the same and sound the same. This skill gives your coding agent rules for avoiding that: start from what the product really does, write like a person, and invent a new look for each product.

## What it does

- **Truth first.** It collects the real features, price and proof before writing. It won't invent reviews, stats or fake scarcity.
- **Copy that sounds human.** Several headline options, short sub-lines, and a job for every section.
- **A design with some character.** A dark, tactile style by default, or your own brand.
- **A local preview.** It builds plain HTML, CSS and JS and checks it with screenshots on laptop and phone sizes.
- **Shopify sections.** Text, images and prices stay editable in the theme editor, and changes go to an unpublished copy first.
- **Work after launch.** Funnel checks, quick wins and simple A/B tests.

## Install

For Claude Code:

```bash
git clone https://github.com/asimnauwag/product-landing-page-skill.git
mkdir -p ~/.claude/skills
cp -R product-landing-page-skill/skills/product-landing-page ~/.claude/skills/
```

For Codex, copy the same folder into `~/.agents/skills/` instead.

## Use

Ask for a page in your own words:

> Make a landing page for my Lightroom preset pack. Here's the folder and the price.

Or improve one you already have:

> The headline on my product page is boring. Give me better options.

## What you need

- A coding agent that supports `SKILL.md` skills
- Node.js 22 or newer and Google Chrome, for the screenshot script. On Windows or Linux, set `CHROME` to your browser's path.
- A Shopify store, only if you want theme sections

## What's inside

```
skills/product-landing-page/
  SKILL.md                    the workflow and hard rules
  references/copy.md          voice, truth and section jobs
  references/design.md        style, layout, motion and Safari fixes
  references/shopify.md       theme sections and safe shipping
  references/conversion.md    what to do after launch
  assets/starter-theme/       unstyled Shopify starter code
  assets/tactile-ui-prompt.md the default style as a prompt
  scripts/                    screenshot and image compare tools
```

## Contributing

Issues and pull requests are welcome. If a rule gave you a bad page, open an issue with a screenshot and what you asked for.

## License

MIT
