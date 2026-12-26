# Design

## The taste, in short
The default look is **clean, dark, tactile and a little bit fun**. It's a narrow target with a miss on each side:
- **Too plain or corporate:** "too professional". Thin type, no colour, no warmth.
- **Too decorated:** "AI slop". Beams, glow pools, rainbow gradients, tickers, effects added to look designed.
- **The middle:** lots of black and space, one heavy friendly font, a few confident colour moments, raised surfaces that feel physical, and real footage doing the talking.

When unsure, remove decoration and improve the finish. Polish reads as premium. Extra elements read as cheap.

## Find a new look for each product
Every product gets its own components. Shared taste, different page.
1. **Start from the product.** What does it look like, what does its user touch all day, what makes it different? Take one visual idea from that world and let it shape two or three elements. An interface borrowed from the buyer's own tool can work well.
2. **Borrow the useful part of that world, not its ornaments.** A control that does something is good. Fake tech dressing (corner brackets, camera focus marks, timecodes, ruler ticks, mono labels for show) looks dated.
3. **Write down what the last pages did** (hero, cards, steps, story, FAQ) and choose something different for each.
4. **Pick one memorable thing** and keep the rest quiet. Two gimmicks compete.
5. **Use a reference for its quality, not its parts.** When the user sends a site, name what makes it clean (spacing, contrast, restraint) and apply that.

## Colour
- **Ask for the palette.** Each product has its own. Black, white and greys carry the page, and the product colours are accents.
- **Give each colour one job** and write the jobs down. The buy button keeps the same colour everywhere.
- **Highlight one phrase per headline,** the part that carries the promise. The rest stays white.
- **One hue at a time.** A single-colour highlight looks clean. A gradient through every brand colour looks generated. If there are several accents, take turns down the page.
- **A highlight must look highlighted from its first letter.** If a gradient starts at pure white, half the phrase looks like normal text. Start at a light tint of the same hue and run left to right, continuing across split words and lines.
- **On a coloured band,** check contrast first. Plain black or white text is usually the cleanest answer.
- **No colour slop:** no beams, haze, glow pools or tinted stat boxes. Avoid purple and neon unless they're the product's own colours. Keep any glow small and tied to something that's lit.
- **Prices stay plain.** No gradient on them, and no red strike.

## Background and light
- Near-black that lifts very slightly toward the bottom gives depth. Flat black feels empty, and visible grey feels washed out. The right amount is barely noticeable, so tune it in small steps.
- One or two very faint, very soft lights at the edges are welcome. They stay behind everything and never sit under body text.
- Light can drift slowly to a new place as each section arrives. Keep it slow, eased and faint, so people feel it more than see it.
- Fades must be long and smooth, and end in empty space. A visible band or a cut-off through content "looks weird".

## The tactile finish
"Dark tactile" means surfaces look physical and lit from above. Flat translucent blurred cards were rejected. Every raised element has five layers:
1. A gradient surface, lighter at the top.
2. A 1px inset top highlight.
3. A 1px inset dark bottom edge.
4. A hairline border, white at about .07 to .1.
5. A soft drop shadow, plus a coloured glow for the primary button only.

- **Use it everywhere or nowhere.** One flat pill beside tactile cards looks unfinished, so carry it through pills, tiles, tracks and toggles.
- **Raised and recessed:** things you press are raised. Things that hold something (tracks, wells, screens) are recessed.
- **Buttons need personality.** Flat minimal buttons look boring. Give them gloss, an inner highlight, and a clear hover and press: lift about 2px, a sheen, then sink 1px.
- **Edge light must be smooth.** Draw it as a thin line fading at both ends with a separate soft radial glow. A box-shadow on a thin line keeps hard square ends and looks choppy.
- **No box inside a box.** Video in a card runs edge to edge under the card's own corners. A thick inset frame looks dated.
- **Large media often needs no frame.** A hero or comparison video looks better with only rounded corners and a soft shadow.

## Type
- One friendly sans for everything (Inter, or the system stack with Inter as fallback). No mono or serif accents for flavour, and no thin headlines.
- Headlines are heavy and short. Hierarchy comes from size and weight, not from more colours.
- **Every section heading gets one short sub-line.** No sub-text at all feels empty, and long sub-text goes unread. The hero's can be a little longer.
- Measure each headline line in the real font at 375px wide.

## Layout and balance
- **The hero fits one screen:** headline, sub, video, button and fine print without scrolling on a laptop.
- **Things side by side should match.** Pair a photo or video with a text block or card of the same height, so the two edges line up. A small image floating beside tall text looks accidental.
- **Even grids.** Merge or drop an item before leaving an orphan. Line up repeated parts, such as counts or buttons, along the bottom of each row.
- **Few, strong items.** Six good cards beat nine.
- **Every element earns its place.** If a bar, label or control does nothing for the buyer, remove it, then rebalance the margins around the gap.
- **Use the product's own icons** when it has them, instead of a generic set.
- **Phones:** stack in reading order, keep tap targets big, and check nothing scrolls sideways.

## Media
- **Footage is the proof.** Give it the most space on the page.
- **Never start on black.** Every video needs a poster made from its own first frame, or a good frame if the first is black.
- **Keep loops short.** About 2 to 3 seconds per step. Five felt too long.
- **Steps in sequence** are easier to follow when one plays after another, with a clear active state, than when all move at once. Pause them off screen.
- **Before and after uses the same clip,** and lets people control the comparison.
- **Show range, not everything.** Pick one strong example per category. Let the user choose the clips, because they know which look best.
- **Compress carefully:** H.264 at about CRF 22 to 24 with faststart, muted, `playsinline`. Lazy-load below the hero and compare a still against the source.
- **Never grade, darken or vignette their footage.**

## Motion
- Slow and eased for ambience, quick and springy for touch. No motion for its own sake.
- Entrances: a short fade with a small pull-up. Use fill `backwards`, never `both`, or a leftover filter stays on the element.
- One headline moment is enough, and it should act out the meaning of the word.
- **Accordions animate open,** one at a time, with the whole row clickable. A native `<details>` that snaps or doesn't open reads as broken.
- Reduced motion: everything is static or fully drawn.

## Sticky buy bar (concept)
- It shows once the hero button has scrolled away, and hides while the pricing section is on screen.
- Contents: what it is, the price, one button. On phones, drop everything but the name, price and button.
- Give it a design that belongs to this product.
- Move it to `<body>`, or the theme's stacking traps it under later sections. Use `inert` and `aria-hidden` while hidden.
- Its button goes through the same checkout as the main one.

## Match the real site
Read the store's live theme before styling, and write down:
- **Font size base:** many themes set `html{font-size:62.5%}`, so 1rem = 10px. Writing sizes in px avoids surprises.
- **Header:** if it is fixed, measure it and keep that much space clear at the top.
- **Behaviours to respect:** smooth scroll scripts, page transitions, and the stacking rules below.

## Safari and theme gotchas (each one was a real bug)
The theme ones depend on the store's theme. Check whether they apply before adding a fix.
- **Fixed backgrounds vanish on Shopify.** Some themes wrap each section in its own layer, which breaks screen-fixed children. Paint page-wide lights and gradients on `body:has(.prefix)::before`. This works locally and fails on the store, so check it there.
- **Themes can recolour text.** Some set a colour on every `p`, `span` and `div`, and white `!important` on headings. Hand the colour back with `:where(.prefix) :is(span,div,p){color:inherit}`, and be explicit on headings.
- **Empty divs are hidden** (`div:empty{display:none}`). Spacers and drawn shapes need an explicit `display`.
- **Gradient text.** WebKit won't paint a parent's `background-clip:text` onto a *positioned* child, so a struck word in a gradient headline vanished. Give every piece its own gradient (`.g` with `0 0/100% 200%`, and line 2 at `background-position:0 100%`).
- **Animated SVG.** Safari doesn't repaint SVG `<mask>` or `feTurbulence` content while it animates, so the scroll-drawn arrow broke into pieces. Rebuild paths per frame and use a canvas-made `<pattern>` for texture, with no masks or filters.
- **Stacking.** Some themes set `main, section, .section, .shopify-section {position:relative; z-index:1}`, so every section is its own layer and later sections paint over anything that spills out. Raise the section (`.shopify-section:has(.x){z-index:2}`) or move fixed elements to `<body>`.
- **Accordions.** Some theme accordion scripts call `preventDefault()` on every `<summary>` click and only re-open `<details>` that have an `.accordion-content` child. Plain `<details>` (FAQ, "See every feature", checkout popups) won't open. Fix it with a capture-phase document click listener that calls `stopPropagation()` for your own summaries.
- **Page template.** Many page templates wrap content in a narrow column and print an h1. Undo both for a full-width page (`.page-width:has(> .rte > .prefix){max-width:none;padding:0}`). Use `body:has(.prefix){overflow-x:clip}`, not on `html`.
- **Test in Safari and in a second browser.** If one browser shows an old version after a publish, it's probably stuck on a theme preview cookie (see shopify.md).

## Before you show a design
- Beside the user's other pages, does it look like a different product?
- Is there anything decorative that does nothing? Remove it.
- Do all raised surfaces share the same finish?
- Does the highlighted phrase stand out from its first letter?
- Do side-by-side blocks line up?
- Does every video show a picture before it plays?
- Does the hero fit one laptop screen, and do the headline lines fit a 375px phone?
- Do the FAQ, sliders and buy buttons work when clicked, in Safari too?
