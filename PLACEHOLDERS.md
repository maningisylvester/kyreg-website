# Placeholders and hidden sections

Everything still to fill in is in **`js/site-config.js`** unless noted. Replace the whole value, square brackets included. On the site, any bracketed value is marked in gold so it is never mistaken for real information. Delete a line here once it is done.

## Placeholders shown on the site

- [ ] `whatsapp`: `[NUMBER]`. Shown in How to join, step 1. While it is a placeholder, the floating WhatsApp button stays hidden and the mobile "Join KYREG" button opens an email instead.
- [ ] `meeting`: `[MEETING DAY, TIME AND PLACE]`. Shown in How to join, step 2.
- [ ] Instagram `handle`: `[INSTAGRAM HANDLE]`. Shown in Follow the work.
- [ ] **TODO Instagram URL:** the current link is an invite link (`https://www.instagram.com/invites/contact/?i=1vv6572ooi7i7&utm_content=uq5hjtt`). Swap in the real profile URL (`https://www.instagram.com/HANDLE/`) in `js/site-config.js` **and** in the JSON-LD `sameAs` list in `index.html`.
- [ ] **Hero photo** (in `index.html`): a flat block labelled "PHOTO: KYREG members at an event". Save a real photo as `assets/hero.jpg` and follow the comment above the block to swap it in.

## Content awaiting confirmation

- [ ] **What we do** is marked "DRAFT, TEAM TO CONFIRM". Once the team confirms the four focus areas (or edits them in `index.html`), set `workIsDraft: false`.

## Hidden sections (never shown empty)

Each stays hidden until you set `show: true` **and** add real content in `js/site-config.js`.

- [ ] **Impact numbers** (`impact`): real figures with labels.
- [ ] **News and events** (`news`): dated items.
- [ ] **Gallery** (`gallery`): photos in `assets/gallery/` with alt text.
- [ ] **Team** (`team`): names, roles, optional square photos in `assets/team/`.
- [ ] **Donate** (`donate`): M-Pesa Paybill and/or Till number, account number, and the registered name.

## Not final yet

- [ ] **Logo**: `assets/logo.svg` is temporary. Replace that one file when the final logo is chosen, then regenerate the PNG icons and `assets/og-image.jpg`.
- [ ] **Custom domain** (optional): if added, update the absolute URLs in `index.html`, `sitemap.xml` and `robots.txt`.
