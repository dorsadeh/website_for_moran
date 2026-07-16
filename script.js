/* Language switching and the header's colour flip.
   Both languages live in the DOM; Hebrew renders with JS off. */

(function () {
  "use strict";

  var STORAGE_KEY = "moran-lang";

  var TITLES = {
    he: "מורן רוזנטל — טיפול רגשי בגוף-נפש, סדנאות וקבוצות",
    en: "Moran Rosenthal — body-mind emotional therapy, workshops and groups"
  };

  var root = document.documentElement;
  var toggle = document.getElementById("langToggle");

  function setLang(lang) {
    root.lang = lang;
    root.dir = lang === "he" ? "rtl" : "ltr";
    document.title = TITLES[lang];

    var nodes = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].hidden = nodes[i].getAttribute("data-lang") !== lang;
    }

    var portrait = document.getElementById("portrait");
    if (portrait) {
      portrait.alt = portrait.getAttribute("data-alt-" + lang);
    }

    var nav = document.querySelector(".site-nav");
    if (nav) {
      nav.setAttribute("aria-label", lang === "he" ? "ניווט ראשי" : "Main navigation");
    }
    if (toggle) {
      toggle.setAttribute(
        "aria-label",
        lang === "he" ? "Switch to English" : "מעבר לעברית"
      );
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* private browsing — the choice just won't persist */
    }
  }

  var saved;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    saved = null;
  }
  setLang(saved === "en" ? "en" : "he");

  if (toggle) {
    toggle.addEventListener("click", function () {
      setLang(root.lang === "he" ? "en" : "he");
    });
  }

  /* Header text flips from cream to ink where the page's ground
     turns light. The sentinel marks that crossing. */
  var sentinel = document.getElementById("lightSentinel");
  var head = document.getElementById("siteHead");

  if (sentinel && head && "IntersectionObserver" in window) {
    new IntersectionObserver(
      function (entries) {
        var e = entries[0];
        head.classList.toggle("is-light", e.boundingClientRect.top <= 0);
      },
      { rootMargin: "-72px 0px 0px 0px", threshold: 0 }
    ).observe(sentinel);
  }
})();
