# KYREG website: project rules

## Group name (use exactly as written)

**Kakamega Youth In Red Empowerment Group (KYREG)**

- Never shorten, reword or re-capitalise it ("Youth In Red", capital I), even if supplied copy writes "Youth in Red".
- After the full name has appeared once on a page, "KYREG" on its own is fine.
- Location: Kakamega, Kenya.

## Design direction

Confident, human, editorial. It must not look AI-generated or templated.

### Hard rules

- No gradients, glows, shadows, glassmorphism, emoji, or icon-in-a-card grids.
- No divider lines, rules or borders anywhere. Separate sections with space and background colour only. The only exceptions: the 2px ink outline on the mobile menu button (a control) and focus outlines.
- Square corners everywhere (`border-radius: 0`), buttons included.
- No em dashes (U+2014) in copy, comments or docs. Check: `git grep -nP "\x{2014}"` must return nothing.
- Do not paint every section red. The three main colours are red, ink and paper.

### Colours (CSS variables in `css/styles.css`)

| Variable | Hex | Use |
|----------|-----|-----|
| `--red` | `#D4291F` | Brand (from the logo), buttons, numerals, labels |
| `--red-dark` | `#B52218` | Red button hover |
| `--ink` | `#1B1614` | Headlines, dark bands |
| `--paper` | `#F6F1EA` | Main background |
| `--paper-2` | `#EFE7DC` | Alternate section background, row hover |
| `--gold` | `#F2B01E` | Small accent only: highlighter behind one word, "draft" tags, arrows on dark, placeholder marks |
| `--body` | `#3B322E` | Body text |
| `--mute` | `#6B5B58` | Small labels |
| `--soft` | `#E9DEDB` | Text on dark |
| `--photo` | `#E6DDD1` | Empty photo block |

Contrast notes: red on paper is about 4.5:1, so small red text only on `--paper`, never on `--paper-2`. White on red is about 5:1.

### Type

- Headings: Bricolage Grotesque 700 to 800, tight tracking (-1px to -2px at large sizes).
- Body: Public Sans 400 to 700. Both from Google Fonts with `display=swap`.
- Desktop: h1 76px/1.02, section h2 56px, lead 40px/1.2 (700), body 18px/1.6. Labels 14px, 700, uppercase, letter-spacing 2px.
- Mobile: h1 46px, h2 36px, lead 26px, body 17px.

### Layout

- Container max-width 1200px, side padding 40px (20px mobile). 12-column grid, 40px gap.
- Section padding 96px desktop, 48px mobile. Breakpoint about 820px (`min-width: 821px`).
- Motion: sections fade and rise 16px on scroll, button hover darkens red, row hover uses `--paper-2`. Respect `prefers-reduced-motion`.
- Touch targets at least 44px. One h1 per page. Skip link.

## Rule: no invented facts

- Never make up facts: no founding year, numbers, partners, names, dates, achievements, quotes, or Kenya Red Cross claims.
- Unknown values use a bracketed placeholder like `[NUMBER]`, kept in `js/site-config.js`. `main.js` marks any bracketed value in gold so it never looks real.
- Never show an empty section. Gallery, news and events, team, impact numbers and donate stay hidden until `show: true` AND real content are set in `js/site-config.js`.
- Every placeholder and hidden section is listed in `PLACEHOLDERS.md`. Remove items when they are filled.
- "What we do" is a draft. The gold tag goes away when `workIsDraft: false`.

## Logo

- Temporary mark: `assets/logo.svg`. Header, footer and favicon all point at this one file, so swapping the logo means replacing that file.
- The PNG icons (`favicon-32`, `apple-touch-icon`, `icon-192`, `icon-512`) and `og-image.jpg` are rendered from it. Regenerate them when the logo changes.
- `assets/logo.png` is the group's earlier circular logo, kept for reference and not used on the site.

## Tech

- Plain HTML, CSS and vanilla JS. No build step, no frameworks, no libraries. Combined CSS and JS under 150 KB.
- Single page with anchors: `#top`, `#who`, `#work`, `#join`, `#follow` (plus hidden `#impact`, `#news`, `#gallery`, `#team`, `#donate`).
- Relative paths in `index.html`. `404.html` uses absolute `/kyreg-website/` paths because GitHub Pages serves it at any depth (so it looks unstyled on a local server, which is expected).
- Absolute URLs (canonical, Open Graph, JSON-LD, sitemap, robots) use `https://maningisylvester.github.io/kyreg-website/`. Update them all if a custom domain is added.
- JSON-LD in `index.html` repeats the email and social URLs from `site-config.js`. Keep them in step.
- Social links open in a new tab with `rel="noopener noreferrer"`.
- Small, logical commits; push to `origin main`. GitHub Pages deploys from `main` root.

## File structure

```
kyreg-website/
├── index.html          The whole site: header, hero, ink band, who, mission/vision,
│                       what we do, how to join, follow, footer, plus hidden sections
├── 404.html            Not-found page
├── css/styles.css      All styles; variables at the top
├── js/site-config.js   EDIT HERE: placeholders, contact, socials, draft flag, section flags and content
├── js/main.js          Config binding, menu, hidden sections, WhatsApp button, reveal
├── assets/             logo.svg (temporary mark), icons, og-image.jpg, logo.png (old logo)
├── sitemap.xml, robots.txt, site.webmanifest
├── PLACEHOLDERS.md     Every placeholder still to fill and every hidden section
└── CLAUDE.md           This file
```
