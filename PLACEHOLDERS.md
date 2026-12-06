# Placeholders still waiting for real content

Every placeholder on the site is listed here. On the live site each one shows with a **yellow dashed highlight**, so you can also spot them by browsing.

**Where to edit:** almost all of these are in [`js/content.js`](js/content.js). Replace the whole value, including the square brackets. When you fill one in, tick it off or delete its line here.

---

## Group details (`site` in js/content.js)

Shown in the footer on every page, on the home hero and on the contact page.

- [ ] `tagline`: `[ADD TAGLINE HERE]`
- [ ] `phone`: `[PHONE NUMBER]`
- [ ] `email`: `[EMAIL ADDRESS]`
- [ ] `address`: `[MEETING PLACE OR OFFICE ADDRESS]`
- [ ] `meetingTimes`: `[WHEN THE GROUP MEETS]`
- [ ] `whatsappGroupLink`: `[WHATSAPP GROUP INVITE LINK]` (the join button stays greyed out until this is set)
- [ ] `formspreeId`: `[FORMSPREE FORM ID]` (optional; without it the contact form opens the visitor's email app, once `email` is set)
- [ ] `mapQuery`: currently `Kakamega, Kenya` (real, but only town level; change to an exact place if you want the map pin precise)
- [ ] `socials`: `[FACEBOOK PAGE LINK]`, `[INSTAGRAM PROFILE LINK]`, `[TIKTOK PROFILE LINK]`, `[X (TWITTER) PROFILE LINK]` (delete any you do not use)

## Home page (`home`, `stats`)

- [ ] `home.intro`: `[ADD A SHORT INTRO ABOUT KYREG HERE: ...]`
- [ ] `home.ctaText`: `[ADD A SHORT CALL TO ACTION SENTENCE HERE]` (also shown at the bottom of About, Programs and Team)
- [ ] `stats`: 4 counters, each with `[NUMBER]` and a label `[STAT 1 LABEL ...]` to `[STAT 4 LABEL ...]`

## About page (`about`)

- [ ] `about.mission`: `[ADD MISSION HERE]`
- [ ] `about.vision`: `[ADD VISION HERE]`
- [ ] `about.historyIntro`: `[ADD A SHORT HISTORY OF THE GROUP HERE: ...]`
- [ ] `about.values`: 4 values, each `[VALUE n]` and `[WHAT THIS VALUE MEANS TO KYREG]`
- [ ] `about.timeline`: 3 milestones, each `[YEAR]`, `[MILESTONE]` and `[WHAT HAPPENED]` (add or remove entries freely)

## Programs page (`programs`)

- [ ] 4 programs, each `[PROGRAM n NAME]`, `[WHAT THE PROGRAM DOES]`, `[WHO IT IS FOR, WHEN AND WHERE IT RUNS]`
- Set `featured: true` on up to 3 to show them on the home page.

## News and events page (`news`)

- [ ] 4 items (2 events, 2 news), each `[DATE]` or `[EVENT DATE]`, a title and a summary
- The first 3 items also appear on the home page.

## Team page (`team`)

- [ ] 4 leaders, each `[FULL NAME]`, `[ROLE ...]`, `[SHORT BIO]`
- [ ] Photos: save square photos in `assets/team/` and set `photo: "assets/team/name.jpg"`

## Gallery page (`gallery`)

- [ ] 8 photo slots, each using `assets/gallery/placeholder.svg` with `[DESCRIBE PHOTO n]` and `[PHOTO n CAPTION]`
- Save real photos in `assets/gallery/` (about 1200px wide, JPG, under 250 KB each), then update `src`, `alt` and `caption`. Add or remove slots freely.

## Get involved page (`getInvolved`, `mpesa`)

- [ ] `getInvolved.ways`: "Become a member" text `[HOW TO JOIN: ...]`
- [ ] `getInvolved.ways`: "Volunteer" text `[HOW TO VOLUNTEER: ...]`
- [ ] `getInvolved.ways`: third way `[OTHER WAY TO HELP ...]` and `[DETAILS]` (or delete it)
- [ ] `mpesa.paybill`: `[PAYBILL NUMBER]`
- [ ] `mpesa.paybillAccount`: `[ACCOUNT NUMBER]`
- [ ] `mpesa.till`: `[TILL NUMBER]`
- [ ] `mpesa.registeredName`: `[NAME SHOWN ON M-PESA CONFIRMATION]`
- If you only use Paybill or only Till, set the other to `""` and its box disappears.

## Outside js/content.js

- [ ] Real photos for the gallery and team (see above).
- [ ] Custom domain (optional): if you get one, replace `https://maningisylvester.github.io/kyreg-website/` in every HTML `<head>`, `sitemap.xml` and `robots.txt`.
