// =========================================================
// Aryana Kabir portfolio: small helpers (no libraries needed)
// =========================================================

// 1. Show the "Resume" link only when resume.pdf exists on the site.
fetch("resume.pdf", { method: "HEAD" })
  .then(function (response) {
    if (response.ok) {
      document.querySelectorAll("[data-resume]").forEach(function (el) {
        el.hidden = false;
      });
    }
  })
  .catch(function () {});

// 2. Underline the menu link for the section you are looking at.
var menuLinks = document.querySelectorAll(".pill-nav a[href^='#']");
if ("IntersectionObserver" in window) {
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        var link = document.querySelector('.pill-nav a[href="#' + entry.target.id + '"]');
        if (!link) return;
        if (entry.isIntersecting) {
          menuLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  ["about", "projects", "contact"].forEach(function (id) {
    var section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

// 3. Stretch the big outlined name so it fills the width of the screen.
var scriptWrap = document.querySelector(".script-wrap");
var scriptName = document.querySelector(".script-name");

function fitScriptName() {
  if (!scriptWrap || !scriptName) return;
  scriptName.style.fontSize = "100px";
  var textWidth = scriptName.getBoundingClientRect().width;
  var available = scriptWrap.clientWidth;
  if (textWidth > 0) {
    scriptName.style.fontSize = (100 * available / textWidth) * 0.97 + "px";
  }
}

fitScriptName();
window.addEventListener("resize", fitScriptName);
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(fitScriptName);
}
