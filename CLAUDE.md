# KYREG website: project rules

## Group name (use exactly as written)

**Kakamega Youth In Red Empowerment Group (KYREG)**

- Never shorten, reword or re-capitalise it ("Youth In Red", capital I).
- After the full name has appeared once on a page, "KYREG" on its own is fine.
- Location: Kakamega, Kenya.

## Brand colours

| Role | Name | Hex |
|------|------|-----|
| Lead (backgrounds, header, buttons) | Red | `#D4291F` (exact logo background) |
| Text on red | White | `#FFFFFF` |
| Accent | Orange | `#F26B21` |
| Accent | Yellow | `#FBB91A` |
| Accent | Green | `#2E9E48` |
| Accent | Teal | `#1B9AAA` |
| Accent | Blue | `#0B6BA3` |
| Accent | Purple | `#6B2FA0` |

Colours live as CSS custom properties at the top of `css/styles.css`. Accents are mainly decorative (rings, bars, borders, icon tiles). Do not put small white text on yellow, orange, green or teal: it fails contrast. Use dark text (`--ink`) there.

Look: bold, youthful, energetic, with a rainbow-ring motif echoing the six figures in the logo.

## Rule: no invented facts

- Never make up facts about the group: no names, numbers, dates, programs, achievements, partners, phone numbers, addresses, quotes or stories.
- Where real content has not been supplied, use an obvious bracketed placeholder such as `[ADD MISSION HERE]` or `[PHONE NUMBER]`.
- Every placeholder must be listed in `PLACEHOLDERS.md`. When one is filled in, remove it from that list.
- Placeholders in `js/content.js` are detected automatically (any value that starts with `[` and ends with `]`) and shown with a dashed yellow highlight so they are easy to spot on the site.

## Rule: no em dashes

- Do not use the em dash character (U+2014) anywhere in copy, code comments or docs. Use a comma, colon, full stop or brackets instead.
- Check before committing: `git grep -nP "\x{2014}"` must return nothing.

## Tech

- Plain HTML, CSS and vanilla JS. No build step, no frameworks, no npm.
- Mobile-first CSS. System fonts only (fast, no external requests).
- Relative paths everywhere, because GitHub Pages serves the site from `/kyreg-website/`.
- Absolute URLs (canonical, Open Graph, sitemap) use `https://maningisylvester.github.io/kyreg-website/`. If a custom domain is added, update them all (search for that address).
- Images: `loading="lazy"`, explicit `width`/`height`, meaningful `alt` text.
- Accessibility: skip link, visible focus styles, keyboard-usable menu and lightbox, `prefers-reduced-motion` respected.
- Small, logical commits; push to `origin main` as you go.

## File structure

```
kyreg-website/
├── index.html            Home: hero, intro, impact counters, featured programs, latest news, call to action
├── about.html            Mission, vision, values, history timeline
├── programs.html         Program cards
├── gallery.html          Photo grid with lightbox
├── news.html             News and upcoming events
├── team.html             Leadership profile cards
├── get-involved.html     Ways to join/volunteer, WhatsApp button, M-Pesa donations
├── contact.html          Contact details, socials, form, map
├── 404.html              Not-found page (GitHub Pages uses it automatically)
├── css/styles.css        All styles (colour variables at the top)
├── js/content.js         EDIT HERE: all group content and contact details in one file
├── js/main.js            Shared header/footer, nav, counters, lightbox, form, page renderers
├── assets/               logo.png (original), resized logos, favicons, og-image.jpg, gallery/
├── sitemap.xml, robots.txt, site.webmanifest
├── PLACEHOLDERS.md       Every placeholder still waiting for real content
└── CLAUDE.md             This file
```

## Where to edit content

Almost everything (contact details, socials, WhatsApp link, M-Pesa details, stats, mission, values, timeline, programs, news, team, gallery) is in `js/content.js`. The shared header, nav and footer are built by `js/main.js`, so a nav change is made once there. Page `<title>` and meta descriptions are in each HTML file's `<head>`.
