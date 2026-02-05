// =======================
// DATA FINAL
// =======================
const dataFinal = new Date("2026-02-06T00:00:00").getTime();
let intervaloContador;

// =======================
// MOSTRAR FINAL
// =======================
function mostrarFinal() {
  const container = document.querySelector(".container");
  const contador = document.getElementById("contador");
  const titulo = document.querySelector(".container h1");
  const mensagem = document.querySelector(".mensagem");

  if (!container) return;

  if (contador) contador.remove();

  if (titulo) {
    titulo.textContent = "Chegou o nosso dia 💖";
    titulo.style.opacity = 0;
    titulo.style.transform = "translateY(20px)";
    setTimeout(() => {
      titulo.style.transition = "opacity 1s ease, transform 1s ease";
      titulo.style.opacity = 1;
      titulo.style.transform = "translateY(0)";
    }, 100);
  }

  if (mensagem) {
    mensagem.textContent =
      "Nosso primeiro ano juntos é só o começo do nosso para sempre 💖";
    mensagem.style.opacity = 0;
    mensagem.style.transform = "translateY(20px)";
    setTimeout(() => {
      mensagem.style.transition = "opacity 1s ease, transform 1s ease";
      mensagem.style.opacity = 1;
      mensagem.style.transform = "translateY(0)";
    }, 600);
  }

  const botao = document.createElement("button");
  botao.textContent = "Clique aqui 💕";
  botao.classList.add("botao-romantico");
  botao.onclick = irParaSurpresa;

  container.appendChild(botao);

  localStorage.setItem("contadorFinalizado", "true");
}

// =======================
// ATUALIZA CONTADOR
// =======================
function atualizarContador() {
  const dias = document.getElementById("dias");
  const horas = document.getElementById("horas");
  const minutos = document.getElementById("minutos");
  const segundos = document.getElementById("segundos");

  if (!dias) return;

  const agora = Date.now();
  const diferenca = dataFinal - agora;

  if (diferenca <= 0) {
    clearInterval(intervaloContador);
    mostrarFinal();
    return;
  }

  dias.textContent = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  horas.textContent = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
  minutos.textContent = Math.floor((diferenca / (1000 * 60)) % 60);
  segundos.textContent = Math.floor((diferenca / 1000) % 60);
}

// =======================
// INICIALIZA CONTADOR
// =======================
if (document.getElementById("contador")) {
  if (localStorage.getItem("contadorFinalizado") === "true") {
    mostrarFinal();
  } else {
    intervaloContador = setInterval(atualizarContador, 1000);
    atualizarContador();
  }
}

// =======================
// BOTÃO SURPRESA
// =======================
function irParaSurpresa() {
  document.body.classList.add("fade-out");
  setTimeout(() => {
    window.location.href = "surpresa.html";
  }, 800);
}

// =======================
// CORAÇÕES
// =======================
const heartsContainer = document.querySelector(".hearts-container");

if (heartsContainer) {
  function criarCoracao() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 4 + 6 + "s";
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
  }

  setInterval(criarCoracao, 300);
}

// =======================
// CARROSSEL (SURPRESA)
// =======================
const carousel = document.querySelector(".carousel");

if (carousel) {
  const slides = document.querySelectorAll(".slide");
  const next = document.querySelector(".next");
  const prev = document.querySelector(".prev");
  let index = 0;

  function mostrarSlide(i) {
    slides.forEach(s => s.classList.remove("active"));
    slides[i].classList.add("active");
  }

  next.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    mostrarSlide(index);
  });

  prev.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    mostrarSlide(index);
  });

  setInterval(() => {
    index = (index + 1) % slides.length;
    mostrarSlide(index);
  }, 4000);

  let startX = 0;
  carousel.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  });

  carousel.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) next.click();
    if (endX - startX > 50) prev.click();
  });
}

const audio = document.getElementById("audio");
const botaoMusica = document.getElementById("botao-musica");
const iconeMusica = document.getElementById("icone-musica");

if (botaoMusica && audio) {
  audio.volume = 0.6;

  botaoMusica.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      iconeMusica.classList.remove("fa-play");
      iconeMusica.classList.add("fa-pause");
    } else {
      audio.pause();
      iconeMusica.classList.remove("fa-pause");
      iconeMusica.classList.add("fa-play");
    }
  });
}
