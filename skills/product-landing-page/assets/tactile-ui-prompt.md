# Dark tactile UI (neo-skeuomorphism)

A dark, physical look: glossy primary button, raised icon tiles and soft cards.
Copy the prompt below into any AI design or code tool, and swap the blue for your own product colour.

```
Design in a dark tactile UI style (also called neo-skeuomorphism or soft skeuomorphism,
like Raycast, Linear and Vercel). Flat dark UI, but every element looks like a real,
slightly raised object lit from above. Minimal and premium, never shiny or cartoony.

Page: near-black background (#000 to #0C0C10). Font: Inter.

Every tactile element is built from five layers:
1. Surface: vertical gradient, lighter at the top.
   Dark elements: linear-gradient(180deg, #202027, #111116).
2. Top highlight: a 1px inset light line on the top edge, like light catching it.
   box-shadow: inset 0 1px 0 rgba(255,255,255,.10)  (up to .55 on coloured buttons)
3. Bottom edge: a 1px inset dark line at the bottom for thickness.
   inset 0 -1px 0 rgba(0,0,0,.22)
4. Hairline border: 1px solid rgba(255,255,255,.07 to .10).
5. Depth: a soft drop shadow underneath, e.g. 0 6px 16px rgba(0,0,0,.45).

Primary button (glossy blue pill):
- border-radius 999px, padding 15px 32px, Inter 700, 13px, UPPERCASE, letter-spacing 1px, white text, arrow icon after the label.
- background: linear-gradient(180deg, #3d84ff, #1257e5)
- box-shadow: inset 0 1px 0 rgba(255,255,255,.55), inset 0 -1px 0 rgba(0,0,0,.22),
  0 0 0 1px rgba(13,74,206,.55), 0 8px 22px rgba(18,87,229,.38), 0 18px 46px rgba(0,0,0,.45)
- Hover: lift 2px, brighten (#5596ff to #1a63f0), stronger blue glow, arrow nudges 4px.
  A soft white sheen (skewed -25deg, rgba(255,255,255,.18)) sweeps across left to right.
- Press: sink 1px, add a small inner shadow (inset 0 2px 8px rgba(0,0,0,.25)).
- Secondary button: same shape, dark surface linear-gradient(#141414, #000),
  inset 0 1px 0 rgba(255,255,255,.42), inset 0 -1px 0 rgba(255,255,255,.08), 0 10px 30px rgba(0,0,0,.5).

Icon tile: 38x38px, radius 11px, dark surface gradient (#202027 to #111116),
1px border rgba(255,255,255,.1), inset 0 1px 0 rgba(255,255,255,.1), 0 6px 16px rgba(0,0,0,.45).
18px white outline icon (rgba(255,255,255,.92)) centred.

Card: radius 24px, padding 32px 30px, border 1px rgba(255,255,255,.07),
background: linear-gradient(180deg, rgba(255,255,255,.04), transparent 55%), #0C0C10,
box-shadow: inset 0 1px 0 rgba(255,255,255,.07), 0 18px 40px rgba(0,0,0,.35).
Text inside: title white 700, secondary rgba(255,255,255,.62), muted rgba(255,255,255,.4).

Coloured variants (badges, pills, plan cards) keep the same five layers, tinted:
- Blue: surface #1a2a4d to #0d152c, border rgba(61,132,255,.5),
  highlight inset 0 1px 0 rgba(160,195,255,.28), glow 0 0 22px rgba(31,109,255,.25).
- Gold (use sparingly, never for text): surface #2d2410 to #141006, border rgba(219,177,68,.5),
  highlight inset 0 1px 0 rgba(236,220,155,.3), glow 0 0 22px rgba(219,177,68,.2).

Rules: one primary colour (blue) for the main action. Accent colours only on a few chosen elements.
Glows stay soft and low opacity. No neon, no heavy glassmorphism blur, no box inside a box.
Motion: 0.3s cubic-bezier(.25,.8,.25,1) on hover and press.
```
