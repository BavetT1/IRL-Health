// One language at a time: #ru shows Russian, anything else English.
// Russian browsers land on Russian. Contents links scroll without touching the hash.
if (!location.hash && /^ru\b/i.test(navigator.language || "")) {
  history.replaceState(null, "", "#ru");
}

function syncLanguage() {
  const lang = location.hash === "#ru" ? "ru" : "en";
  document.documentElement.lang = lang;
  document.body.dataset.lang = lang;
  document.querySelectorAll(".lang a").forEach((a) => {
    a.setAttribute("aria-current", String(a.hash === "#" + lang));
  });
}

document.querySelectorAll(".l").forEach((block) => {
  const list = block.querySelector(".toc ol");
  if (!list) return;
  block.querySelectorAll(".text section > h2").forEach((h2) => {
    const a = document.createElement("a");
    a.href = "#" + block.lang;
    a.textContent = h2.textContent;
    a.addEventListener("click", (event) => {
      event.preventDefault();
      h2.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
    const li = document.createElement("li");
    li.append(a);
    list.append(li);
  });
});

window.addEventListener("hashchange", () => { syncLanguage(); scrollTo(0, 0); });
syncLanguage();
