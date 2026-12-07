// Mobilné menu (hamburger). Bez JavaScriptu ostanú odkazy v hlavičke viditeľné ako doteraz.
const head = document.querySelector(".site-head");
const button = head && head.querySelector(".menu-toggle");

if (button) {
  head.classList.add("has-menu");

  const setOpen = (open) => {
    head.classList.toggle("menu-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Zavrieť menu" : "Otvoriť menu");
  };

  button.addEventListener("click", () => setOpen(!head.classList.contains("menu-open")));

  // menu sa zavrie klávesom Escape, kliknutím na odkaz alebo mimo hlavičky
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && head.classList.contains("menu-open")) {
      setOpen(false);
      button.focus();
    }
  });
  head.querySelectorAll("nav a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("click", (e) => {
    if (!head.contains(e.target)) setOpen(false);
  });
}
