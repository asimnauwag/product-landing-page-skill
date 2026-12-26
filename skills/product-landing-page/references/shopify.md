# Shopify: build and ship

## Section architecture
Use `assets/starter-theme/` to see how the plumbing works (schemas, asset loading, editor hooks). Write new
markup and CSS for each product, under its own prefix.
- **One section per page block,** following the section list agreed for this page. Each section renders `snippets/<prefix>-assets` first, which loads `assets/<product>.css` and `assets/<product>.js` once.
- **Every visible string, image, video, link and price is a setting.** Repeating items (features, steps, reels, reviews, questions, stats) are blocks.
- **Defaults count.** Settings missing from the template JSON fall back to the schema default, so a new setting with a good default shows up without touching the user's template.
- **Snippets:** `<prefix>-media` (video, then image or GIF, then an editor-only hint when empty) and `<prefix>-icon` (inline SVG icons).
- **The JS runs once and re-hooks** on `shopify:section:load/reorder/unload`, with no entrance animations in the editor (`request.design_mode`).
- **Generate, don't hand-copy.** If a script turns the local page into theme files, write any generated template outside `templates/` so it can never be uploaded over the user's edits by accident.
- **Use a product template** (`templates/product.<suffix>.json` plus the product's `templateSuffix`) when the page sells one product. That puts the buy buttons right on the page.

## Store connector facts
These were seen with the Shopify connector for Claude. Tool names and limits can change, so check what is available.
- **Check the store first.** A connector can be signed in to the wrong store. Read the shop info first, and ask the user to reconnect if it's wrong.
- **Blocked:** any file write to the MAIN theme. Writes to unpublished themes work.
- **Publishing** (`theme_publish`) works only for theme copies the connector made, and only do it when the user asks for it in that request. Otherwise they click Publish themselves.
- **Theme tools and uploads don't always see each other.** The `theme_bash` workspace may not show files you uploaded with `themeFilesUpsert`. Re-upload those instead of editing them there.
- **Deprecated:** `productByHandle`. Use `productByIdentifier(identifier:{handle:"…"})`.
- **Checksums:** theme file `checksumMd5` and `updatedAt` show whether something changed. JSON templates start with a `/* … */` auto-generated comment, so strip it before `json.loads`.
- **Reading files:** reading a big file body through the connector costs a lot of tokens. Theme CSS and JS can be fetched from the storefront CDN instead (`grep` the asset URL from the page HTML), but Shopify serves CSS minified, so its md5 won't match the source. Compare admin checksums instead.

## Upload method (staged upload, then upsert)
1. `stagedUploadsCreate(input:[{resource:FILE, filename, mimeType:"text/plain", httpMethod:PUT}])` returns `url` and `resourceUrl`.
2. `curl -X PUT -H "Content-Type: text/plain" --data-binary @file '<url>'` should return 200.
3. `themeFilesUpsert(themeId, files:[{filename:"sections/x.liquid", body:{type:URL, value:<resourceUrl>}}])`. It often returns an empty list while the job runs.
4. **Expect the first upsert to do nothing.** It can fail silently, mostly for large files or ones sent seconds after the upload. If so, use `fileCreate`, wait until the file URL returns 200, upsert that URL, then upsert again with `&r=2` added (or `?r=2` if it has no query), because Shopify caches a failed fetch.
5. Read back `files(filenames:[…]){ nodes{ filename checksumMd5 } }` and compare with `md5 -q` locally. Or fetch the preview once with curl and grep for a string that only the new version has. Don't tell the user it's pushed before this passes.
6. **Media goes to Files,** not the theme. Use a new filename for each new version, because the old one stays cached.
7. Don't paste big files into a tool call. Always go through the staged upload.

## Safe shipping checklist
1. Read the shop info: is it the right store?
2. List themes and find which one is MAIN. Ask, or check, which theme the user is looking at in the editor, since the header shows the name and Draft or Live.
3. **Pull live** to `pulled/live-YYYY-MM-DD/` and compare checksums with your local copies. If the user changed something, build on their version.
4. `themeDuplicate(id: MAIN, name: "<Store> · <Product> LP (<change>)")`.
5. **Wait until `theme.processing` is false before uploading.** The copy finishes in the background and overwrites anything uploaded earlier.
6. Upload only the files you changed. Prefer new self-contained files (a snippet with its own `<style>` and `<script>`) over editing shared CSS and JS you haven't re-pulled.
7. **Template edits** (copy changes): only if the template checksum still equals your pull. Change just the needed values with exact string replacement in the pulled file, keep Shopify's raw characters (it stores `’` and `·` literally, not as `\u` escapes), validate the JSON, upload, and read back.
8. Preview: `https://<store>/products/<handle>?preview_theme_id=<id>`. Screenshot it with `cdp-shot.mjs` at 1440 and 390. Hide the cookie banner and preview bar in `SETUP` (`#shopify-pc__banner,[id^=PBar]{display:none!important}`). Check behaviour with `INFO` (computed styles, `document.fonts.check`, element states, clicks).
9. Tell the user the preview link, what changed, and the publish steps: Online Store → Themes → the copy → Publish.
10. Right before publishing, confirm the live theme hasn't changed since the copy (compare `updatedAt` and checksums). If it has, re-apply the change on a fresh copy.
11. After it's published, verify the live page with curl and cdp-shot (headline text, clicks, accordions, the bar).

## Previewing a page that isn't published yet
- An unpublished page returns 404 at its own address, and so does a preview in a browser that isn't logged in to the store. That's expected, so don't investigate it.
- Preview the template on a page that is published: `https://<store>/pages/<published-page>?view=<template-suffix>&preview_theme_id=<id>`. Tell the user why the address looks like another page, or they'll ask.
- From the shell: `curl -L -c jar -b jar "<preview link>"`, then grep. Many requests in a row return 429, so check once.

## Small live changes without a new theme
The user can paste section-scoped CSS into a section's **Custom CSS** box in the theme editor. Give paste-ready
CSS or copy in a code block.

## Preview cookie gotcha
Opening a `preview_theme_id` link pins that browser to the theme. After the theme is unpublished, that browser
keeps showing the old version (old headline, old JS), while every other browser shows the new one. The fix is
to open `https://<store>/products/<handle>?preview_theme_id=` (empty value), click Exit preview, or clear the
site's cookies. Tell the user this whenever you hand over a preview link.

## Checkout notes
- **Subscription and checkout apps** can rewrite buy links when the page loads. New buy buttons should click the existing plan button rather than copy its link.
- **Currency:** markets can show the visitor's local currency at checkout. Say so in the fine print.
