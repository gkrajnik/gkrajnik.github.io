/* Section navigation, scroll progress, and optional reveal animation. */
(function () {
  "use strict";
  const scroller = document.getElementById("site-scroll");
  const header = document.getElementById("site-header");
  const progress = document.getElementById("reading-progress");
  const links = Array.from(document.querySelectorAll("[data-nav]"));
  const sections = links.map(link => document.getElementById(link.dataset.nav));
  if (!scroller || !header || !progress || !sections.length) return;
  let scheduled = false;

  function updateNavigation() {
    const origin = scroller.getBoundingClientRect().top;
    const readingLine = header.offsetHeight + scroller.clientHeight * .18;
    let current = sections[0].id;
    sections.forEach(section => {
      if (section.getBoundingClientRect().top - origin <= readingLine) current = section.id;
    });
    const maxScroll = scroller.scrollHeight - scroller.clientHeight;
    if (maxScroll > 0 && scroller.scrollTop >= maxScroll - 4) current = sections[sections.length - 1].id;
    links.forEach(link => {
      if (link.dataset.nav === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    progress.style.width = (maxScroll > 0 ? Math.min(100, Math.max(0, scroller.scrollTop / maxScroll * 100)) : 0) + "%";
    scheduled = false;
  }

  function scheduleUpdate() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateNavigation);
    }
  }
  scroller.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  document.querySelectorAll("details").forEach(details => details.addEventListener("toggle", scheduleUpdate));

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { root: scroller, threshold: .08 });
    document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
  }
  reducedMotion.addEventListener("change", event => {
    if (event.matches) document.documentElement.classList.remove("motion-ready");
  });
  updateNavigation();
})();
