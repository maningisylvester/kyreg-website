/* =========================================================
   KYREG site script. Content values live in js/site-config.js.
   - Fills [data-config] slots, marking placeholders in gold
   - Mobile menu, floating WhatsApp, draft tag
   - Optional sections: shown only when enabled AND non-empty
   - Subtle reveal on scroll (respects reduced motion)
   ========================================================= */
(function () {
  "use strict";

  var S = window.SITE || {};

  /* ---------- Helpers ---------- */
  function isPh(v) { return typeof v === "string" && /^\s*\[[\s\S]*\]\s*$/.test(v); }
  function real(v) { return typeof v === "string" && v.trim() !== "" && !isPh(v); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function el(tag, attrs) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "className") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null) continue;
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return n;
  }

  // Text node for real values; a gold, clearly-marked span for placeholders.
  function val(v) {
    if (isPh(v)) {
      var m = el("mark", { className: "ph", title: "Placeholder: not set yet" }, v);
      m.appendChild(el("span", { className: "visually-hidden", text: " (not set yet)" }));
      return m;
    }
    return document.createTextNode(v == null ? "" : String(v));
  }

  function waLink(num) { return "https://wa.me/" + String(num).replace(/[^\d]/g, ""); }
  var hasWA = real(S.whatsapp);
  var mailto = "mailto:" + S.email;

  /* ---------- Config slots ---------- */
  $all("[data-config]").forEach(function (n) {
    var key = n.getAttribute("data-config"), v = S[key];
    n.textContent = "";
    if (key === "whatsapp" && hasWA) {
      n.appendChild(el("a", { href: waLink(v), target: "_blank", rel: "noopener noreferrer" }, v));
    } else if (key === "email") {
      n.appendChild(el("a", { href: mailto }, v));
    } else {
      n.appendChild(val(v));
    }
  });

  $all("[data-email-link]").forEach(function (a) {
    a.href = mailto;
    // Allow the address to break before "@" on narrow screens.
    var at = S.email.indexOf("@");
    a.textContent = "";
    a.appendChild(document.createTextNode(S.email.slice(0, at)));
    a.appendChild(document.createElement("wbr"));
    a.appendChild(document.createTextNode(S.email.slice(at)));
  });

  // Mobile join button: WhatsApp when set, otherwise email.
  $all("[data-join-link]").forEach(function (a) {
    if (hasWA) { a.href = waLink(S.whatsapp); a.target = "_blank"; a.rel = "noopener noreferrer"; }
    else a.href = mailto + "?subject=" + encodeURIComponent("I would like to join KYREG");
  });

  // Floating WhatsApp: only with a real number.
  var wa = $("#wa-float");
  if (wa && hasWA) { wa.href = waLink(S.whatsapp); wa.hidden = false; }

  // Draft tag on "What we do".
  var draft = $("#work-draft");
  if (draft) draft.hidden = S.workIsDraft === false;

  /* ---------- Social rows ---------- */
  var socials = $("#social-rows");
  if (socials && Array.isArray(S.socials)) {
    socials.textContent = "";
    S.socials.forEach(function (s) {
      if (!real(s.url)) return;
      var a = el("a", { className: "social-row", href: s.url, target: "_blank", rel: "noopener noreferrer" },
        el("span", { className: "social-name", text: s.name }),
        el("span", { className: "social-handle" }, val(s.handle)),
        el("span", { className: "social-arrow", "aria-hidden": "true", text: "→" }),
        el("span", { className: "visually-hidden", text: " (opens in a new tab)" }));
      socials.appendChild(el("li", null, a));
    });
  }

  /* ---------- Optional sections ---------- */
  function items(key) {
    var c = S[key];
    return c && c.show === true && Array.isArray(c.items) ? c.items : [];
  }
  function reveal(id) { var s = document.getElementById(id); if (s) s.hidden = false; }

  var impact = items("impact").filter(function (i) { return real(i.value) && real(i.label); });
  if (impact.length) {
    var ig = $("#impact-grid");
    impact.forEach(function (i) {
      ig.appendChild(el("div", null,
        el("p", { className: "impact-value", text: i.value }),
        el("p", { className: "impact-label", text: i.label })));
    });
    reveal("impact");
  }

  var news = items("news").filter(function (i) { return real(i.title); });
  if (news.length) {
    var nl = $("#news-rows");
    news.forEach(function (i) {
      nl.appendChild(el("li", { className: "news-row" },
        el("p", { className: "label label-red", text: i.date || "" }),
        el("h3", { text: i.title }),
        el("p", { text: i.text || "" })));
    });
    reveal("news");
  }

  var team = items("team").filter(function (i) { return real(i.name); });
  if (team.length) {
    var tg = $("#team-grid");
    team.forEach(function (i) {
      var ph = el("div", { className: "team-photo" });
      if (real(i.photo)) ph.appendChild(el("img", { src: i.photo, alt: "Photo of " + i.name, width: "400", height: "400", loading: "lazy", decoding: "async" }));
      tg.appendChild(el("div", null, ph, el("h3", { text: i.name }), el("p", { text: i.role || "" })));
    });
    reveal("team");
  }

  var gallery = items("gallery").filter(function (i) { return real(i.src) && real(i.alt); });
  if (gallery.length) {
    var gg = $("#gallery-grid"), dlg = $("#lightbox"), idx = 0, opener = null;
    var big = $("img", dlg);
    function show(i) { idx = (i + gallery.length) % gallery.length; big.src = gallery[idx].src; big.alt = gallery[idx].alt; }
    gallery.forEach(function (g, i) {
      var b = el("button", { type: "button", "aria-label": "View photo: " + g.alt },
        el("img", { src: g.src, alt: g.alt, width: "400", height: "400", loading: "lazy", decoding: "async" }));
      b.addEventListener("click", function () {
        opener = b; show(i);
        if (dlg.showModal) dlg.showModal(); else window.open(g.src);
      });
      gg.appendChild(b);
    });
    $("[data-lb=prev]", dlg).addEventListener("click", function () { show(idx - 1); });
    $("[data-lb=next]", dlg).addEventListener("click", function () { show(idx + 1); });
    $("[data-lb=close]", dlg).addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    dlg.addEventListener("close", function () { if (opener) opener.focus(); });
    reveal("gallery");
  }

  var d = S.donate || {};
  if (d.show === true && (real(d.paybill) || real(d.till))) {
    var dg = $("#donate-grid");
    if (real(d.paybill)) {
      dg.appendChild(el("div", null,
        el("h3", { text: "M-Pesa Paybill" }),
        el("dl", null,
          el("dt", { className: "label", text: "Business number" }), el("dd", { className: "donate-value", text: d.paybill }),
          real(d.account) ? el("dt", { className: "label", text: "Account number" }) : null,
          real(d.account) ? el("dd", { className: "donate-value", text: d.account }) : null)));
    }
    if (real(d.till)) {
      dg.appendChild(el("div", null,
        el("h3", { text: "M-Pesa Till (Buy Goods)" }),
        el("dl", null,
          el("dt", { className: "label", text: "Till number" }), el("dd", { className: "donate-value", text: d.till }))));
    }
    if (real(d.name)) $("#donate-name").appendChild(document.createTextNode("Check that M-Pesa shows the name " + d.name + " before you confirm."));
    reveal("donate");
  }

  /* ---------- Mobile menu ---------- */
  var menu = $("#menu"), openBtn = $("#menu-open"), closeBtn = $("#menu-close");
  function setMenu(open) {
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    openBtn.setAttribute("aria-expanded", String(open));
    if (open) closeBtn.focus(); else openBtn.focus();
  }
  if (menu && openBtn) {
    openBtn.addEventListener("click", function () { setMenu(true); });
    closeBtn.addEventListener("click", function () { setMenu(false); });
    $all("a", menu).forEach(function (a) {
      a.addEventListener("click", function () { menu.hidden = true; document.body.classList.remove("menu-open"); openBtn.setAttribute("aria-expanded", "false"); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) setMenu(false);
      // keep focus inside the open menu
      if (e.key === "Tab" && !menu.hidden) {
        var f = $all("a, button", menu), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var rev = $all(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    rev.forEach(function (n) { n.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    rev.forEach(function (n) { io.observe(n); });
  }
})();
