(() => {
  "use strict";
  const nodes = [...document.querySelectorAll("[data-pt]")];
  const english = nodes.map(node => node.textContent);
  const en = document.getElementById("en"), pt = document.getElementById("pt");
  function change(isPt) {
    nodes.forEach((node, i) => { node.textContent = isPt ? node.dataset.pt : english[i]; });
    document.documentElement.lang = isPt ? "pt-BR" : "en";
    document.title = isPt ? "Highlight.gg | Do replay ao highlight" : "Highlight.gg | Make every play count";
    en.setAttribute("aria-pressed", String(!isPt));
    pt.setAttribute("aria-pressed", String(isPt));
    document.querySelector("nav").setAttribute("aria-label", isPt ? "Navegação principal" : "Main navigation");
    document.querySelector(".langs").setAttribute("aria-label", isPt ? "Idioma" : "Language");
  }
  en.addEventListener("click", () => change(false));
  pt.addEventListener("click", () => change(true));
})();
