/* HAMBURGER MENU */
function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  const isOpen = menu.classList.toggle("open");
  icon.classList.toggle("open");
  icon.setAttribute("aria-expanded", String(isOpen));
}

/* PARALLAX BACKGROUND */
(function () {
  const layers = document.querySelectorAll("[data-speed]");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (!layers.length || reduceMotion) return;

  let ticking = false;

  function update() {
    const y = window.scrollY;
    layers.forEach(function (layer) {
      const speed = parseFloat(layer.dataset.speed);
      layer.style.transform = "translate3d(0," + y * speed + "px,0)";
    });
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  update();
})();

/* FOOTER YEAR */
(function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
