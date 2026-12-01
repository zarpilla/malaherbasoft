// Les captures s'amplien aquí mateix; sense JavaScript, l'enllaç obre la imatge.
const dlg = document.querySelector("dialog"), big = dlg.querySelector("img");
document.addEventListener("click", (e) => {
  const a = e.target.closest("a.zoom");
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  big.src = a.href; big.alt = a.querySelector("img").alt;
  dlg.showModal();
});
dlg.addEventListener("click", () => dlg.close());
dlg.addEventListener("close", () => big.removeAttribute("src"));
// En canviar de ciutat, el vídeo que es deixa de veure s'atura.
document.querySelector(".films").addEventListener("change", () => document.querySelectorAll(".films video").forEach((v) => v.pause()));
