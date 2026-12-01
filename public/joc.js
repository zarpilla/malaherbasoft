// Landings de les aventures: l'escena que es toca i les captures ampliades. Sense JavaScript, les frases surten en
// una llista i l'enllaç de cada captura obre la imatge.
document.body.classList.add("js");

for (const toca of document.querySelectorAll(".toca")) {
  const diu = toca.querySelector(".diu"), noms = toca.querySelector(".noms"), escena = toca.querySelector(".escena");
  const punts = [...escena.querySelectorAll("button")], vist = new Set();
  const frases = [...toca.querySelectorAll(".frases dt")].map((dt) => [dt.textContent, dt.nextElementSibling.innerHTML]);
  const botons = frases.map(([nom], i) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = nom; b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => mira(i));
    noms.append(b);
    return b;
  });
  function mira(i) {
    vist.add(i);
    diu.innerHTML = `<span>${frases[i][1]}</span>`;
    botons.forEach((b, j) => { b.setAttribute("aria-pressed", j === i); b.classList.toggle("vist", vist.has(j)); });
    punts.forEach((p, j) => p.classList.toggle("ara", j === i));
  }
  punts.forEach((p, i) => p.addEventListener("click", () => mira(i)));
}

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
