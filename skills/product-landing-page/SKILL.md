---
name: product-landing-page
description: Plan, write, design, build and ship a premium sales landing page for a product, especially digital products (plugins, packs, presets, templates, courses, apps), with an original look for each one. It covers a truth sheet from the real product, natural-voice copy, a dark tactile design style, a local preview, Shopify theme sections that can be edited in the theme editor, safe shipping to an unpublished theme copy, and conversion work after launch. Use it whenever the user wants a landing page, sales page or product page, or wants to improve, rewrite, restyle, add a section to, fix or raise the conversion rate of one, even if they only say "make the page better", "add a sticky bar", "the headline is boring" or "publish it".
---

# Product landing page

This skill holds what was learned building and selling real digital products: how to judge design, how to write
copy that sounds human, and how to ship safely. The rules came from real corrections. Follow them by default, and
ask before breaking one. If the user has their own brand or taste, theirs wins over the defaults here.

## Take the concept, invent the page
**This skill teaches taste and rules. It is not a kit of parts.** The worst result is a page that reuses an
earlier page's sections. Adding new colours and glows on top of the same sections makes it worse.
- **Carries over between products:** the job each section does, the taste rules, the finish quality, the voice, the truth rules and the shipping process.
- **Never carries over:** headlines, section titles, card designs, layouts, signature gimmicks, palettes, or numbers. Examples in these files only show what a rule means. Don't reuse them.
- **Test before showing:** put the new page beside the user's other product pages. If any section could be swapped between them without anyone noticing, redesign it.
- **The exception is when the user asks:** if they point at a part of an old page ("I want that button"), match that part closely, and only that part.

A good result: the page reads like a real person talking, every claim is true, it looks clean and premium with
some personality, it works in Safari and on phones, and the user's own edits are never lost.
A bad result: a reskin of an older page, AI-sounding copy, invented facts, colour slop, clutter, or a push that wipes
something the user changed in the theme editor.

## Read these first
- `references/copy.md`: voice, truth rules, urgency and the copy for each section. Read it before you write a word.
- `references/design.md`: the user's design sense, how to find a new look, the tactile finish, motion, media, and Safari and phone gotchas. Read it before you style anything.
- `references/shopify.md`: how to build theme sections and ship without breaking the live store. Read it before any Shopify call.
- `references/conversion.md`: what to do after launch (funnel, trial billing, quick wins, testing).
- `assets/starter-theme/`: small, unstyled Shopify starter (asset loading, media slot, FAQ section, sticky bar, editor hooks). Use it for the **plumbing**, then design your own markup and CSS on top.
- `assets/tactile-ui-prompt.md`: the style as a prompt the user can paste into other tools.

## How the user works
- **Show, don't describe.** Build it and show it. For headlines or a look they're unsure about, render the options in the real page style, side by side, and give your pick.
- **Do exactly what they point at.** "Remove these 2" means those 2. Don't strip or restyle the rest because you guess they'd like it. If you think more should go, say so and leave it.
- **One request, one change, one check.** Make it, push it if they're viewing the store, check it once, stop. No side investigations, no unasked fixes. A small change should not turn into a long hunt.
- **Ask once when a layout instruction doesn't match what you see** ("put it on the right" while it's already on the right). One short question with options beats two wrong tries.
- **Expect tuning in small steps.** "Lighter", then "too bright", then an exact hex. Move halfway back, not all the way, and use their hex exactly when they give one. Keep the previous version one step away.
- **"Try it" means try it.** Build it reversible, and say how to go back.
- **Never say it's live until you've seen it live.** A push can fail silently. Check for one new string, then report.
- **Plan only means plan only.** If they say "just plan, no execution", don't change files or the store.
- **Publishing is their call, every time.** See hard rule 7.
- **Keep copy and messages short.** Lead with what changed and the link. No long paragraphs, no filler.

## The workflow

### 1. Intake: get the truth first
Collect these before writing anything. Ask only for what you can't find yourself.
- **What the product really does.** Read the shipping build, docs or spec. Write a short truth sheet: features that ship, limits, platform and version support, and what's only on one platform. Specs overpromise.
- **The offer.** Read the price, compare-at price, status and variant from the store, never from memory or a guess. Get the real checkout links. If the page and the store disagree, stop and ask which is right.
- **The numbers.** Item counts, supported versions, languages: confirm each with the user or the build. Wrong counts and versions have slipped through before.
- **Proof.** Real reviews only (screenshots or DMs from real creators, with handle and follower count). If there are none yet, build the section but keep it hidden until real ones arrive. Never invent quotes, ratings, stats or customer counts.
- **The founder story.** Ask the user, in their own words: what came before, what annoyed them about it, what they built because of it. Don't write it for them from guesses. Frame the older product as having a ceiling, never as a failure.
- **Assets.** Demo or promo video, short loops of the product working, before and after of the same clip, real results, a founder photo, the product's own icons. List what's missing early, so nothing ships as a placeholder.
- **What must stay private.** Ask before showing a full library or catalogue. Competitors copy it, and buyers don't need all of it.
- **References.** Study the pages they send for what works (section jobs, proof, offer framing, cleanliness). Report patterns and what none of them do. Take ideas, not layouts.
- **Palette.** Ask for the product's colours. Don't assume the last product's.
- **Store.** Which store, and whether the page lives on a product template (best, because the buy buttons are right there) or a page.

### 2. Plan the sections
Agree the section list before building. Aim for about 10. More than that is usually too much. Give each
section one job (`references/copy.md` → "What each section must do") and merge any two that do the same one.
Put the offer before the founder story, so buyers who are ready don't scroll past it.

### 3. Copy
Write it section by section using `references/copy.md`. Offer several headline options with your pick. Run the
read-aloud test and the truth check on every line before you show it.

### 4. Find the look, then build locally
Use `references/design.md` → "Find a new look for each product". Build plain HTML, CSS and JS with a short class
prefix unique to the product, so it never collides with the theme. Serve it with caching turned off, or the user
will say "no changes I see". Then screenshot it:

```bash
node <skill-folder>/scripts/cdp-shot.mjs <url-or-file> 1440 860 out/prefix "return 0"
```

`cdp-shot.mjs` runs headless Chrome. Its arguments are the file or URL, width, height, output prefix, and one
JS snippet per screenshot that returns a scrollY. The optional env vars are `DPR`, `SETUP` (JS to run before
the shots), `CHROME` (path to the browser), `INFO` (a JS expression printed per shot), `HOVER=x,y` and `LOCALE`. `png.mjs crop|diff` crops
or compares screenshots. Before you show anything, run the checklist at the end of
`references/design.md`.

### 5. Turn it into theme sections
Every text, image, video, link and price becomes a setting, and repeating items become blocks, so the user can
edit the page in the theme editor. Follow `references/shopify.md` → "Section architecture".
If the page isn't going on Shopify, skip this step and ship the plain HTML, CSS and JS with the host the user already uses.

### 6. Ship safely
Follow `references/shopify.md` → "Safe shipping checklist". In short:
1. Confirm which store is connected.
2. Pull the live files.
3. Duplicate the live theme.
4. Wait until `processing` is false.
5. Upload only the files you changed.
6. Read back the checksums.
7. Check the preview for one new string, then screenshot it.
8. Hand the user the preview link and the publish steps.
9. After it's published, verify the live page: price, buy link, accordions, videos.

### 7. After launch
Use `references/conversion.md`. Measure the funnel before changing the page, and check that trials actually
bill.

## Hard rules (never break)
1. **Truth.** Only claim what the shipping product does. No invented prices, reviews, ratings, counts, percentages or results. Real offers only, never fake scarcity.
2. **The price is static.** Nothing on the page may change it: no timer, date or script. The user changes prices themselves. Add a timer only when they ask, set it as they say, and tell them what the page shows when it runs out.
3. **No em or en dashes** in any copy. Use a full stop, comma or colon, and write ranges as "1 to 8".
4. **Natural voice.** Full sentences a person would say. No staccato fragment lists, no taglines posing as sentences, no hype verbs.
5. **Original page.** No sections, headlines or layouts carried over from another product (see "Take the concept, invent the page").
6. **Never overwrite the user's edits.** Once the user has edited a template in the theme editor, it's theirs. Don't re-upload it. Change sections, snippets and assets, or give them paste-ready text. Before any template upload, compare checksums against a fresh pull. Other sessions may have shipped changes too, so always start from what's live now.
7. **Publish only when the user says so in that request.** "Push it" means the preview copy. "Publish" means live. Never edit the MAIN theme's files directly. Check which theme is MAIN right before publishing.
8. **Leave their footage alone.** No grading, darkening or vignettes on videos or photos. Compress without visible loss, and strip location data from personal photos.
9. **Nothing unfinished goes live.** No black video boxes, "preview soon" tiles, placeholder quotes or empty sections. Hide them.
10. **Every change must work in Safari and on a 375 to 390px phone.**
