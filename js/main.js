/* =========================================================
   KYREG site script: shared header/footer, navigation,
   content rendering, counters, lightbox and contact form.
   Content lives in js/content.js, not here.
   ========================================================= */
(function () {
  "use strict";

  var C = window.KYREG || {};
  var S = C.site || {};
  var page = document.body.getAttribute("data-page") || "";

  var NAV = [
    { id: "home", href: "index.html", label: "Home" },
    { id: "about", href: "about.html", label: "About" },
    { id: "programs", href: "programs.html", label: "Programs" },
    { id: "gallery", href: "gallery.html", label: "Gallery" },
    { id: "news", href: "news.html", label: "News & Events" },
    { id: "team", href: "team.html", label: "Team" },
    { id: "contact", href: "contact.html", label: "Contact" }
  ];

  /* ---------- Helpers ---------- */

  // A value in square brackets is a placeholder still waiting for real content.
  function isPh(v) { return typeof v === "string" && /^\s*\[[\s\S]*\]\s*$/.test(v); }
  function has(v) { return typeof v === "string" && v.trim() !== "" && !isPh(v); }

  // Returns a text node, or a highlighted span for placeholders.
  function txt(v) {
    v = v == null ? "" : String(v);
    if (isPh(v)) {
      var s = document.createElement("span");
      s.className = "ph";
      s.textContent = v;
      return s;
    }
    return document.createTextNode(v);
  }

  // Tiny element builder: el("p", {className: "x"}, child, "text", ...)
  function el(tag, props) {
    var node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        if (k === "className") node.className = props[k];
        else if (k === "html") node.innerHTML = props[k]; // only for trusted static markup (icons)
        else if (k in node && k.indexOf("aria") !== 0 && k.indexOf("data") !== 0) node[k] = props[k];
        else node.setAttribute(k, props[k]);
      });
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      if (Array.isArray(c)) c.forEach(function (x) { if (x) node.appendChild(typeof x === "string" ? txt(x) : x); });
      else node.appendChild(typeof c === "string" ? txt(c) : c);
    }
    return node;
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  }
  function list(v) { return Array.isArray(v) ? v : []; }

  var ICONS = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 22c0-5 4-8.5 9-8.5s9 3.5 9 8.5z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3z"/></svg>'
  };

  /* ---------- Shared header ---------- */
  function buildHeader() {
    var host = $("#site-header");
    if (!host) return;
    host.className = "site-header";
    host.innerHTML = "";

    var navList = el("ul", null, NAV.map(function (n) {
      var a = el("a", { href: n.href }, n.label);
      if (n.id === page) a.setAttribute("aria-current", "page");
      return el("li", null, a);
    }));
    var cta = el("a", { href: "get-involved.html", className: "nav-cta" }, "Get Involved");
    if (page === "get-involved") cta.setAttribute("aria-current", "page");
    navList.appendChild(el("li", null, cta));

    var nav = el("nav", { className: "site-nav", id: "site-nav", "aria-label": "Main" }, navList);
    var toggle = el("button", {
      className: "nav-toggle", type: "button",
      "aria-controls": "site-nav", "aria-expanded": "false", "aria-label": "Open menu"
    }, el("span", { className: "nav-toggle-bars", "aria-hidden": "true" }));

    var brand = el("a", { className: "brand", href: "index.html" },
      el("img", { src: "assets/logo-160.png", alt: "", width: 48, height: 48 }),
      el("span", { className: "brand-text" },
        el("strong", null, "KYREG"),
        el("small", null, "Kakamega Youth In Red Empowerment Group"))
    );
    brand.setAttribute("aria-label", "Kakamega Youth In Red Empowerment Group (KYREG), home");

    host.appendChild(el("div", { className: "container header-inner" }, brand, toggle, nav));
    host.appendChild(el("div", { className: "rainbow-bar", "aria-hidden": "true" }));

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("is-open") && !host.contains(e.target)) setOpen(false);
    });
    window.matchMedia("(min-width: 1000px)").addEventListener("change", function () { setOpen(false); });
  }

  /* ---------- Social links ---------- */
  function socialList() {
    return el("ul", { className: "social-links" }, list(S.socials).map(function (s) {
      if (has(s.url)) {
        return el("li", null, el("a", { href: s.url, target: "_blank", rel: "noopener" },
          s.name, el("span", { className: "visually-hidden" }, " (opens in a new tab)")));
      }
      return el("li", null, el("span", { className: "social-pill" }, s.name + ": ", txt(s.url)));
    }));
  }

  function phoneNode(v) { return has(v) ? el("a", { href: "tel:" + v.replace(/[^\d+]/g, "") }, v) : txt(v); }
  function emailNode(v) { return has(v) ? el("a", { href: "mailto:" + v }, v) : txt(v); }

  /* ---------- Shared footer ---------- */
  function buildFooter() {
    var host = $("#site-footer");
    if (!host) return;
    host.className = "site-footer";
    host.innerHTML = "";

    var about = el("div", null,
      el("div", { className: "footer-brand" },
        el("img", { src: "assets/logo-160.png", alt: "", width: 64, height: 64, loading: "lazy" }),
        el("strong", null, "Kakamega Youth In Red Empowerment Group (KYREG)")),
      el("p", null, txt(S.tagline)),
      socialList()
    );

    var links = el("nav", { "aria-label": "Footer" },
      el("h2", null, "Explore"),
      el("ul", { className: "footer-links" },
        NAV.concat([{ href: "get-involved.html", label: "Get Involved" }]).map(function (n) {
          return el("li", null, el("a", { href: n.href }, n.label));
        }))
    );

    var contact = el("div", null,
      el("h2", null, "Contact"),
      el("ul", { className: "footer-links" },
        el("li", null, phoneNode(S.phone)),
        el("li", null, emailNode(S.email)),
        el("li", null, txt(S.address)),
        el("li", null, S.location || "Kakamega, Kenya"))
    );

    host.appendChild(el("div", { className: "rainbow-bar", "aria-hidden": "true" }));
    host.appendChild(el("div", { className: "container footer-inner" }, about, links, contact));
    host.appendChild(el("div", { className: "footer-bottom" },
      el("div", { className: "container" },
        "© " + new Date().getFullYear() + " Kakamega Youth In Red Empowerment Group (KYREG). All rights reserved.")));
  }

  /* ---------- Simple bindings: <span data-bind="site.tagline"></span> ---------- */
  function bindText() {
    $all("[data-bind]").forEach(function (node) {
      var v = get(node.getAttribute("data-bind"));
      node.innerHTML = "";
      node.appendChild(txt(v == null ? "" : v));
    });
  }

  /* ---------- Section renderers (run only if the container exists) ---------- */
  var R = {};

  R["stats"] = function (host) {
    list(C.stats).forEach(function (s) {
      var val = el("span", { className: "stat-value" });
      if (isPh(s.value)) val.appendChild(txt(s.value));
      else { val.textContent = s.value; val.setAttribute("data-count", s.value); }
      host.appendChild(el("div", { className: "stat" }, val, el("span", { className: "stat-label" }, txt(s.label))));
    });
  };

  function programCard(p, i, showDetails) {
    return el("article", { className: "card" },
      el("span", { className: "badge", "aria-hidden": "true" }, String(i + 1)),
      el("h3", null, txt(p.title)),
      el("p", null, txt(p.summary)),
      showDetails ? el("p", { className: "card-meta" }, txt(p.details)) : null
    );
  }
  R["featured-programs"] = function (host) {
    list(C.programs).filter(function (p) { return p.featured; }).slice(0, 3)
      .forEach(function (p, i) { host.appendChild(programCard(p, i, false)); });
  };
  R["programs-list"] = function (host) {
    list(C.programs).forEach(function (p, i) { host.appendChild(programCard(p, i, true)); });
  };

  function newsCard(n) {
    var isEvent = n.type === "event";
    return el("article", { className: "card" },
      el("span", { className: "tag " + (isEvent ? "tag-event" : "tag-news") }, isEvent ? "Event" : "News"),
      el("p", { className: "card-meta" }, txt(n.date)),
      el("h3", null, txt(n.title)),
      el("p", null, txt(n.text))
    );
  }
  R["latest-news"] = function (host) {
    list(C.news).slice(0, 3).forEach(function (n) { host.appendChild(newsCard(n)); });
  };
  R["events-list"] = function (host) {
    list(C.news).filter(function (n) { return n.type === "event"; }).forEach(function (n) { host.appendChild(newsCard(n)); });
  };
  R["news-list"] = function (host) {
    list(C.news).filter(function (n) { return n.type !== "event"; }).forEach(function (n) { host.appendChild(newsCard(n)); });
  };

  R["values"] = function (host) {
    list(C.about && C.about.values).forEach(function (v) {
      host.appendChild(el("article", { className: "card" }, el("h3", null, txt(v.title)), el("p", null, txt(v.text))));
    });
  };
  R["timeline"] = function (host) {
    list(C.about && C.about.timeline).forEach(function (t) {
      host.appendChild(el("li", null,
        el("div", { className: "timeline-year" }, txt(t.year)),
        el("h3", null, txt(t.title)),
        el("p", null, txt(t.text))));
    });
  };

  R["team-grid"] = function (host) {
    list(C.team).forEach(function (m) {
      var photo = has(m.photo)
        ? el("img", { src: m.photo, alt: has(m.name) ? "Photo of " + m.name : "Team member photo", width: 140, height: 140, loading: "lazy", decoding: "async" })
        : el("span", { className: "avatar-blank", html: ICONS.person });
      host.appendChild(el("article", { className: "card team-card" },
        el("div", { className: "avatar" }, photo),
        el("h3", null, txt(m.name)),
        el("p", { className: "team-role" }, txt(m.role)),
        el("p", null, txt(m.bio))));
    });
  };

  R["ways"] = function (host) {
    list(C.getInvolved && C.getInvolved.ways).forEach(function (w, i) {
      host.appendChild(el("article", { className: "card" },
        el("span", { className: "badge", "aria-hidden": "true" }, String(i + 1)),
        el("h3", null, txt(w.title)),
        el("p", null, txt(w.text))));
    });
  };

  R["whatsapp-join"] = function (host) {
    var link = S.whatsappGroupLink;
    var btn = el("a", { className: "btn btn-whatsapp", html: ICONS.whatsapp });
    btn.appendChild(document.createTextNode(" Join our WhatsApp group"));
    if (has(link)) {
      btn.href = link; btn.target = "_blank"; btn.rel = "noopener";
      btn.appendChild(el("span", { className: "visually-hidden" }, " (opens WhatsApp in a new tab)"));
      host.appendChild(btn);
    } else {
      btn.setAttribute("aria-disabled", "true");
      btn.setAttribute("role", "link");
      host.appendChild(btn);
      host.appendChild(el("p", { className: "note" }, "Link: ", txt(link)));
    }
  };

  R["mpesa"] = function (host) {
    var m = C.mpesa || {};
    function copyBtn(value, label) {
      if (!has(value)) return null;
      var b = el("button", { type: "button", className: "copy-btn" }, "Copy");
      b.setAttribute("aria-label", "Copy " + label);
      b.addEventListener("click", function () {
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText(value).then(function () {
          b.textContent = "Copied";
          setTimeout(function () { b.textContent = "Copy"; }, 1800);
        });
      });
      return b;
    }
    function row(label, value) {
      if (value === "" || value == null) return null;
      return el("div", null, el("dt", null, label), el("dd", null, txt(value), copyBtn(value, label)));
    }
    if (m.paybill) {
      host.appendChild(el("div", { className: "mpesa-box" },
        el("div", { className: "mpesa-head" }, el("h3", null, "M-Pesa Paybill")),
        el("div", { className: "mpesa-body" },
          el("dl", { className: "mpesa-numbers" },
            row("Business number", m.paybill),
            row("Account number", m.paybillAccount),
            row("Name shown", m.registeredName)),
          el("ol", { className: "steps" },
            el("li", null, "Open M-PESA on your phone"),
            el("li", null, "Select Lipa na M-PESA, then Pay Bill"),
            el("li", null, "Enter the business number and account number above"),
            el("li", null, "Enter the amount and your M-PESA PIN, then confirm")))));
    }
    if (m.till) {
      host.appendChild(el("div", { className: "mpesa-box" },
        el("div", { className: "mpesa-head" }, el("h3", null, "M-Pesa Till (Buy Goods)")),
        el("div", { className: "mpesa-body" },
          el("dl", { className: "mpesa-numbers" },
            row("Till number", m.till),
            row("Name shown", m.registeredName)),
          el("ol", { className: "steps" },
            el("li", null, "Open M-PESA on your phone"),
            el("li", null, "Select Lipa na M-PESA, then Buy Goods and Services"),
            el("li", null, "Enter the till number above"),
            el("li", null, "Enter the amount and your M-PESA PIN, then confirm")))));
    }
  };

  R["contact-details"] = function (host) {
    function item(icon, accent, label, valueNode) {
      return el("li", null,
        el("span", { className: "contact-icon", html: ICONS[icon], style: "--accent: var(--" + accent + ")" }),
        el("div", null, el("strong", null, label), valueNode));
    }
    host.appendChild(item("phone", "red", "Phone", phoneNode(S.phone)));
    host.appendChild(item("mail", "blue", "Email", emailNode(S.email)));
    host.appendChild(item("pin", "purple", "Location", el("span", null, txt(S.address), el("br"), S.location || "")));
    host.appendChild(item("clock", "red", "Meetings", txt(S.meetingTimes)));
  };

  R["social-links"] = function (host) { host.appendChild(socialList()); };

  R["map"] = function (host) {
    var q = has(S.mapQuery) ? S.mapQuery : "Kakamega, Kenya";
    host.appendChild(el("iframe", {
      src: "https://maps.google.com/maps?q=" + encodeURIComponent(q) + "&z=14&output=embed",
      title: "Map showing " + q,
      loading: "lazy",
      referrerpolicy: "no-referrer-when-downgrade",
      allowfullscreen: ""
    }));
  };

  R["gallery-grid"] = function (host) {
    var items = list(C.gallery);
    items.forEach(function (g, i) {
      var altText = isPh(g.alt) ? "Gallery photo " + (i + 1) + " (description to be added)" : g.alt;
      var btn = el("button", { type: "button", className: "gallery-item", "data-index": String(i) },
        el("img", { src: g.src, alt: altText, width: 400, height: 400, loading: "lazy", decoding: "async" }),
        el("span", { className: "gallery-caption", "aria-hidden": "true" }, txt(g.caption)));
      btn.setAttribute("aria-label", "Open photo " + (i + 1) + " of " + items.length + ": " + altText);
      host.appendChild(btn);
    });
    setupLightbox(host, items);
  };

  function renderAll() {
    Object.keys(R).forEach(function (id) {
      var host = document.getElementById(id);
      if (host) { host.innerHTML = ""; R[id](host); }
    });
  }

  /* ---------- Lightbox (native <dialog>: focus trap and Esc built in) ---------- */
  function setupLightbox(grid, items) {
    var dlg = $("#lightbox");
    if (!dlg || typeof dlg.showModal !== "function") return;
    var img = $("img", dlg), cap = $("figcaption", dlg);
    var idx = 0, opener = null;

    function show(i) {
      idx = (i + items.length) % items.length;
      var g = items[idx];
      img.src = g.src;
      img.alt = isPh(g.alt) ? "Gallery photo " + (idx + 1) : g.alt;
      cap.innerHTML = "";
      cap.appendChild(txt(g.caption));
      cap.appendChild(document.createTextNode("  (" + (idx + 1) + " / " + items.length + ")"));
    }
    grid.addEventListener("click", function (e) {
      var b = e.target.closest(".gallery-item");
      if (!b) return;
      opener = b;
      show(parseInt(b.getAttribute("data-index"), 10));
      dlg.showModal();
      $(".lb-close", dlg).focus();
    });
    $(".lb-close", dlg).addEventListener("click", function () { dlg.close(); });
    $(".lb-prev", dlg).addEventListener("click", function () { show(idx - 1); });
    $(".lb-next", dlg).addEventListener("click", function () { show(idx + 1); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { if (opener) opener.focus(); });

    var startX = null;
    dlg.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  /* ---------- Counters ---------- */
  function setupCounters() {
    var nodes = $all("[data-count]");
    if (!nodes.length) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function run(node) {
      var raw = node.getAttribute("data-count");
      var m = raw.match(/^([^\d]*)([\d,]+)(.*)$/);
      if (!m || reduce) { node.textContent = raw; return; }
      var target = parseInt(m[2].replace(/,/g, ""), 10), start = null, dur = 1400;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var val = Math.round(target * (1 - Math.pow(1 - p, 3)));
        node.textContent = m[1] + val.toLocaleString("en-KE") + m[3];
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) { nodes.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: .4 });
    nodes.forEach(function (n) { n.textContent = "0"; io.observe(n); });
  }

  /* ---------- Contact form ---------- */
  function setupForm() {
    var form = $("#contact-form");
    if (!form) return;
    var status = $("#form-status");
    function say(msg, ok) { status.textContent = msg; status.className = "form-status " + (ok ? "ok" : "err"); }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (form.elements["_gotcha"] && form.elements["_gotcha"].value) return; // spam trap

      var name = form.elements["name"].value.trim();
      var email = form.elements["email"].value.trim();
      var message = form.elements["message"].value.trim();

      if (has(S.formspreeId)) {
        say("Sending...", true);
        fetch("https://formspree.io/f/" + encodeURIComponent(S.formspreeId), {
          method: "POST",
          headers: { "Accept": "application/json" },
          body: new FormData(form)
        }).then(function (r) {
          if (r.ok) { form.reset(); say("Thank you! Your message has been sent.", true); }
          else say("Sorry, the message could not be sent. Please try again or contact us by phone.", false);
        }).catch(function () {
          say("Sorry, the message could not be sent. Please check your connection and try again.", false);
        });
      } else if (has(S.email)) {
        var body = message + "\n\nFrom: " + name + " (" + email + ")";
        window.location.href = "mailto:" + S.email +
          "?subject=" + encodeURIComponent("Website message from " + name) +
          "&body=" + encodeURIComponent(body);
        say("Opening your email app...", true);
      } else {
        say("The contact form is not connected yet. Please use the phone number or social links on this page.", false);
      }
    });
  }

  /* ---------- Go ---------- */
  buildHeader();
  buildFooter();
  bindText();
  renderAll();
  setupCounters();
  setupForm();
})();
