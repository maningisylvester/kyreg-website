/* =========================================================
   SITE CONFIG: the one file to edit.
   Kakamega Youth In Red Empowerment Group (KYREG)

   - A value in square brackets, like "[NUMBER]", is a placeholder.
     The site marks it in gold so it is never mistaken for real info.
     Replace the whole value, brackets included.
   - Hidden sections stay hidden until you set show: true AND add
     real content. An empty section is never shown.
   - Every placeholder is listed in PLACEHOLDERS.md.
   ========================================================= */

window.SITE = {

  /* ---------- Contact ---------- */
  email: "kakamegayouthinred2023@gmail.com",

  // WhatsApp number in international format, e.g. "+254 712 345 678".
  // While this is a placeholder, the floating WhatsApp button stays hidden.
  whatsapp: "[NUMBER]",

  // Shown in "How to join", step 2.
  meeting: "[MEETING DAY, TIME AND PLACE]",

  /* ---------- Social links (Follow the work) ---------- */
  socials: [
    { name: "Facebook",  handle: "Kakamega Youth In Red", url: "https://www.facebook.com/profile.php?id=61560190666103" },
    { name: "TikTok",    handle: "@kyreg.youth.in.red",   url: "https://www.tiktok.com/@kyreg.youth.in.red" },
    // TODO: this is an invite link. Swap in the real profile URL
    // (https://www.instagram.com/HANDLE/) and the handle.
    { name: "Instagram", handle: "[INSTAGRAM HANDLE]",    url: "https://www.instagram.com/invites/contact/?i=1vv6572ooi7i7&utm_content=uq5hjtt" }
  ],

  /* ---------- "What we do" draft tag ----------
     Set to false once the team confirms the four focus areas. */
  workIsDraft: true,

  /* =========================================================
     HIDDEN SECTIONS
     Each stays hidden until show: true AND it has real content.
     ========================================================= */

  // Impact numbers. Example item: { value: "120", label: "Members" }
  impact: {
    show: false,
    items: []
  },

  // News and events, newest first.
  // Example item: { date: "12 Jan 2027", title: "Monthly meeting", text: "Details..." }
  news: {
    show: false,
    items: []
  },

  // Photo gallery. Save photos in assets/gallery/ (JPG, about 1200px wide, under 250 KB).
  // Example item: { src: "assets/gallery/meeting.jpg", alt: "Members at a meeting in Kakamega" }
  gallery: {
    show: false,
    items: []
  },

  // Leadership team. photo is optional (square JPG in assets/team/).
  // Example item: { name: "Full Name", role: "Chairperson", photo: "assets/team/name.jpg" }
  team: {
    show: false,
    items: []
  },

  // M-Pesa donations. Fill in what you use, leave the other as "".
  donate: {
    show: false,
    paybill: "",
    account: "",
    till: "",
    name: ""   // the name M-Pesa shows on confirmation
  }
};
