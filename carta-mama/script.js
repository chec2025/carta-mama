const btnCarta = document.getElementById("btnCarta");
const mensaje = document.getElementById("mensaje");
const pdf = document.getElementById("pdf");
const musica = document.getElementById("musica");
const btnMusica = document.getElementById("btnMusica");

let musicaSonando = false;
let lluviaActiva = false;

btnCarta.addEventListener("click", () => {
  mensaje.classList.remove("oculto");
  pdf.classList.remove("oculto");
  btnMusica.classList.remove("oculto");

  if (!musicaSonando) {
    musica.play();
    musicaSonando = true;
  }

  activarMelodys();
});

btnMusica.addEventListener("click", () => {
  if (musica.paused) {
    musica.play();
    btnMusica.textContent = "⏸";
  } else {
    musica.pause();
    btnMusica.textContent = "▶";
  }
});

function crearMelody() {
  const img = document.createElement("img");
  img.src = "200.gif";
  img.className = "melody";
  img.style.left = Math.random() * 100 + "vw";
  img.style.setProperty("--x", Math.random());
  img.style.width = 40 + Math.random() * 30 + "px";
  document.body.appendChild(img);

  setTimeout(() => {
    img.remove();
  }, 7000);
}

function activarMelodys() {
  if (lluviaActiva) return;
  lluviaActiva = true;
  setInterval(crearMelody, 600);
}
