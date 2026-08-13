/* Portal de Documentação — comportamento (sem dependências).
   - Tema dark/light persistente
   - Sumário automático (TOC) a partir dos h2/h3 do conteúdo
   - Scrollspy: destaca a seção visível no TOC
   - Menu lateral mobile
   - Âncoras clicáveis nos títulos                                            */
(function () {
  "use strict";

  /* ---------- Tema ---------- */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("portal-theme"); } catch (e) {}
  if (saved) root.setAttribute("data-theme", saved);
  else if (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) root.setAttribute("data-theme", "dark");

  function toggleTheme() {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("portal-theme", next); } catch (e) {}
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = next === "dark" ? "☀" : "☾";
  }

  /* ---------- Menu mobile ---------- */
  function toggleMenu() {
    var sb = document.querySelector(".sidebar");
    var sc = document.querySelector(".scrim");
    if (!sb) return;
    var open = sb.classList.toggle("is-open");
    if (sc) sc.classList.toggle("is-open", open);
  }

  /* ---------- TOC + scrollspy + âncoras ---------- */
  function slugify(t) {
    return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 60);
  }

  function buildTOC() {
    var content = document.querySelector(".content");
    var toc = document.querySelector(".toc");
    if (!content) return;
    var heads = content.querySelectorAll("h2, h3");
    var links = [];
    var tocLinks = [];

    heads.forEach(function (h) {
      if (!h.id) h.id = slugify(h.textContent);
      // âncora clicável
      var a = document.createElement("a");
      a.href = "#" + h.id; a.className = "anchor"; a.textContent = "#";
      a.setAttribute("aria-label", "Link para esta seção");
      h.appendChild(a);

      if (toc) {
        var link = document.createElement("a");
        link.href = "#" + h.id;
        link.textContent = h.textContent.replace(/#$/, "").trim();
        link.className = h.tagName === "H3" ? "lvl-3" : "lvl-2";
        toc.appendChild(link);
        tocLinks.push(link);
      }
      links.push(h);
    });

    if (toc && tocLinks.length) {
      var label = document.createElement("div");
      label.className = "toc__label"; label.textContent = "Nesta página";
      toc.insertBefore(label, toc.firstChild);
    }

    /* scrollspy */
    if (!links.length || !tocLinks.length) return;
    var byId = {};
    tocLinks.forEach(function (l) { byId[l.getAttribute("href").slice(1)] = l; });
    var current = null;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          if (current) current.classList.remove("is-active");
          var l = byId[en.target.id];
          if (l) { l.classList.add("is-active"); current = l; }
        }
      });
    }, { rootMargin: "-80px 0px -70% 0px", threshold: 0 });
    links.forEach(function (h) { obs.observe(h); });
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    buildTOC();
    var t = document.getElementById("theme-toggle");
    if (t) { t.addEventListener("click", toggleTheme); t.textContent = root.getAttribute("data-theme") === "dark" ? "☀" : "☾"; }
    var m = document.getElementById("menu-toggle");
    if (m) m.addEventListener("click", toggleMenu);
    var sc = document.querySelector(".scrim");
    if (sc) sc.addEventListener("click", toggleMenu);
  });
})();
