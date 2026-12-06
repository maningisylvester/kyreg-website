/* =========================================================
   EDIT HERE: all website content for
   Kakamega Youth In Red Empowerment Group (KYREG)

   How placeholders work:
   - Any value written in square brackets, like "[PHONE NUMBER]",
     is a placeholder. It shows on the site with a yellow dashed
     highlight so it is easy to spot.
   - Replace the whole value, including the brackets, with the
     real content. Example:  phone: "+254 712 345 678",
   - Keep the quote marks and the comma at the end of each line.
   - Every placeholder is also listed in PLACEHOLDERS.md.
   ========================================================= */

window.KYREG = {

  /* ---------- Group details (used on every page) ---------- */
  site: {
    name: "Kakamega Youth In Red Empowerment Group",
    shortName: "KYREG",
    location: "Kakamega, Kenya",
    tagline: "[ADD TAGLINE HERE]",

    phone: "[PHONE NUMBER]",               // e.g. "+254 7XX XXX XXX"
    email: "[EMAIL ADDRESS]",
    address: "[MEETING PLACE OR OFFICE ADDRESS]",
    meetingTimes: "[WHEN THE GROUP MEETS]", // e.g. "Saturdays, 2pm"

    // WhatsApp group invite link (looks like https://chat.whatsapp.com/XXXX)
    whatsappGroupLink: "[WHATSAPP GROUP INVITE LINK]",

    // Contact form: create a free form at https://formspree.io and paste
    // the form ID (the part after /f/). Until then the form opens the
    // visitor's email app addressed to the email above.
    formspreeId: "[FORMSPREE FORM ID]",

    // What the embedded map searches for. Replace with a more exact place
    // once you have one, e.g. "Kakamega Town Hall, Kakamega".
    mapQuery: "Kakamega, Kenya",

    // Social links. Delete any line you do not use.
    socials: [
      { name: "Facebook",  url: "[FACEBOOK PAGE LINK]" },
      { name: "Instagram", url: "[INSTAGRAM PROFILE LINK]" },
      { name: "TikTok",    url: "[TIKTOK PROFILE LINK]" },
      { name: "X",         url: "[X (TWITTER) PROFILE LINK]" }
    ]
  },

  /* ---------- Home page ---------- */
  home: {
    intro: "[ADD A SHORT INTRO ABOUT KYREG HERE: who you are, who you serve and what you do, in 2 or 3 sentences]",
    ctaText: "[ADD A SHORT CALL TO ACTION SENTENCE HERE]"
  },

  // Impact counter strip. Use plain numbers, e.g. value: "120" or "120+".
  // Numbers count up when they scroll into view.
  stats: [
    { value: "[NUMBER]", label: "[STAT 1 LABEL, e.g. Youth members]" },
    { value: "[NUMBER]", label: "[STAT 2 LABEL, e.g. Programs run]" },
    { value: "[NUMBER]", label: "[STAT 3 LABEL, e.g. Events held]" },
    { value: "[NUMBER]", label: "[STAT 4 LABEL, e.g. Years active]" }
  ],

  /* ---------- About page ---------- */
  about: {
    mission: "[ADD MISSION HERE]",
    vision: "[ADD VISION HERE]",
    historyIntro: "[ADD A SHORT HISTORY OF THE GROUP HERE: when and why it started]",
    values: [
      { title: "[VALUE 1]", text: "[WHAT THIS VALUE MEANS TO KYREG]" },
      { title: "[VALUE 2]", text: "[WHAT THIS VALUE MEANS TO KYREG]" },
      { title: "[VALUE 3]", text: "[WHAT THIS VALUE MEANS TO KYREG]" },
      { title: "[VALUE 4]", text: "[WHAT THIS VALUE MEANS TO KYREG]" }
    ],
    // History timeline, oldest first. Add or remove entries as needed.
    timeline: [
      { year: "[YEAR]", title: "[MILESTONE, e.g. Group founded]", text: "[WHAT HAPPENED]" },
      { year: "[YEAR]", title: "[MILESTONE]", text: "[WHAT HAPPENED]" },
      { year: "[YEAR]", title: "[MILESTONE]", text: "[WHAT HAPPENED]" }
    ]
  },

  /* ---------- Programs ----------
     featured: true shows the program on the home page (up to 3). */
  programs: [
    { title: "[PROGRAM 1 NAME]", summary: "[WHAT THE PROGRAM DOES]", details: "[WHO IT IS FOR, WHEN AND WHERE IT RUNS]", featured: true },
    { title: "[PROGRAM 2 NAME]", summary: "[WHAT THE PROGRAM DOES]", details: "[WHO IT IS FOR, WHEN AND WHERE IT RUNS]", featured: true },
    { title: "[PROGRAM 3 NAME]", summary: "[WHAT THE PROGRAM DOES]", details: "[WHO IT IS FOR, WHEN AND WHERE IT RUNS]", featured: true },
    { title: "[PROGRAM 4 NAME]", summary: "[WHAT THE PROGRAM DOES]", details: "[WHO IT IS FOR, WHEN AND WHERE IT RUNS]", featured: false }
  ],

  /* ---------- News and events ----------
     type: "news" or "event". Put the newest first.
     The first 3 items also appear on the home page. */
  news: [
    { type: "event", date: "[EVENT DATE]", title: "[UPCOMING EVENT TITLE]", text: "[EVENT DETAILS: time, venue, who can attend]" },
    { type: "news",  date: "[DATE]",       title: "[NEWS HEADLINE]",        text: "[SHORT NEWS SUMMARY]" },
    { type: "news",  date: "[DATE]",       title: "[NEWS HEADLINE]",        text: "[SHORT NEWS SUMMARY]" },
    { type: "event", date: "[EVENT DATE]", title: "[UPCOMING EVENT TITLE]", text: "[EVENT DETAILS: time, venue, who can attend]" }
  ],

  /* ---------- Leadership team ----------
     photo: path to a square photo, e.g. "assets/team/jane.jpg".
     Leave photo as "" to show a placeholder icon. */
  team: [
    { name: "[FULL NAME]", role: "[ROLE, e.g. Chairperson]",  bio: "[SHORT BIO]", photo: "" },
    { name: "[FULL NAME]", role: "[ROLE, e.g. Secretary]",    bio: "[SHORT BIO]", photo: "" },
    { name: "[FULL NAME]", role: "[ROLE, e.g. Treasurer]",    bio: "[SHORT BIO]", photo: "" },
    { name: "[FULL NAME]", role: "[ROLE, e.g. Organiser]",    bio: "[SHORT BIO]", photo: "" }
  ],

  /* ---------- Gallery ----------
     Save photos in assets/gallery/ (ideally 1200px wide JPGs under 250 KB)
     and point src at them. alt describes the photo for screen readers. */
  gallery: [
    { src: "assets/gallery/placeholder.svg", alt: "[DESCRIBE PHOTO 1]", caption: "[PHOTO 1 CAPTION]" },
    { src: "assets/gallery/placeholder.svg", alt: "[DESCRIBE PHOTO 2]", caption: "[PHOTO 2 CAPTION]" },
    { src: "assets/gallery/placeholder.svg", alt: "[DESCRIBE PHOTO 3]", caption: "[PHOTO 3 CAPTION]" },
    { src: "assets/gallery/placeholder.svg", alt: "[DESCRIBE PHOTO 4]", caption: "[PHOTO 4 CAPTION]" },
    { src: "assets/gallery/placeholder.svg", alt: "[DESCRIBE PHOTO 5]", caption: "[PHOTO 5 CAPTION]" },
    { src: "assets/gallery/placeholder.svg", alt: "[DESCRIBE PHOTO 6]", caption: "[PHOTO 6 CAPTION]" },
    { src: "assets/gallery/placeholder.svg", alt: "[DESCRIBE PHOTO 7]", caption: "[PHOTO 7 CAPTION]" },
    { src: "assets/gallery/placeholder.svg", alt: "[DESCRIBE PHOTO 8]", caption: "[PHOTO 8 CAPTION]" }
  ],

  /* ---------- Get involved ---------- */
  getInvolved: {
    ways: [
      { title: "Become a member", text: "[HOW TO JOIN: who can join, any requirements or fees]" },
      { title: "Volunteer",       text: "[HOW TO VOLUNTEER: what volunteers help with and how to sign up]" },
      { title: "[OTHER WAY TO HELP, e.g. Partner with us]", text: "[DETAILS]" }
    ]
  },

  // M-Pesa donations. Fill in the ones you use. Set a line to "" to hide it.
  mpesa: {
    paybill: "[PAYBILL NUMBER]",
    paybillAccount: "[ACCOUNT NUMBER]",
    till: "[TILL NUMBER]",
    registeredName: "[NAME SHOWN ON M-PESA CONFIRMATION]"
  }
};
