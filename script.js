// ==========================================================
//   Любовное письмо — интерактив
// ==========================================================

// есть ли у устройства мышь (чтобы не рисовать курсор на телефоне)
const hasHover = window.matchMedia("(hover: hover)").matches;

// таймер парящих сердечек на стартовом экране
let heartTimer = null;

// ---------- Открытие письма ----------
function openLetter() {
  const flash = document.querySelector(".flash");
  const intro = document.getElementById("intro");
  const letter = document.getElementById("letter");
  const music = document.getElementById("music");
  const toggle = document.getElementById("musicToggle");

  // останавливаем фоновые сердечки интро
  clearInterval(heartTimer);
  heartTimer = null;

  // затемняем экран в белое
  flash.style.opacity = "1";

  // когда экран стал белым — меняем содержимое
  setTimeout(() => {
    intro.style.display = "none";
    letter.style.display = "block";
    window.scrollTo(0, 0);

    // сразу проявляем то, что уже попало в кадр
    requestAnimationFrame(reveal);

    // музыка (запускается по клику пользователя — воспроизведение разрешено)
    if (music) {
      music.volume = 0.4;
      const played = music.play();
      if (played && played.catch) {
        played
          .then(() => {
            if (toggle) toggle.textContent = "🔊";
          })
          .catch(() => {
            // если браузер всё же заблокировал — покажем кнопку, чтобы включить вручную
            if (toggle) toggle.textContent = "🔈";
          });
      }
    }
    if (toggle) toggle.style.display = "flex";

    // плавно убираем белую вспышку
    setTimeout(() => {
      flash.style.opacity = "0";
    }, 400);
  }, 600);
}

// ---------- Музыка ----------
function toggleMusic() {
  const music = document.getElementById("music");
  const toggle = document.getElementById("musicToggle");
  if (!music) return;

  if (music.paused) {
    music.play();
    if (toggle) toggle.textContent = "🔊";
  } else {
    music.pause();
    if (toggle) toggle.textContent = "🔇";
  }
}

// ---------- Плавное появление блоков при прокрутке ----------
const REVEAL_SELECTOR =
  ".block, .memory, .center-photo, .memory-board, .love-letter, .love-button";

function reveal() {
  const trigger = window.innerHeight - 80;
  document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    if (el.getBoundingClientRect().top < trigger) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", reveal, { passive: true });

// ---------- Альбом ----------
function openAlbum() {
  const album = document.getElementById("album");
  if (album) album.style.display = "flex";
  heartBurst();
}

function backHome() {
  const album = document.getElementById("album");
  const letter = document.getElementById("letter");
  const intro = document.getElementById("intro");

  if (album) album.style.display = "none";
  if (letter) letter.style.display = "none";
  if (intro) intro.style.display = "flex";

  // сбрасываем появление, чтобы при повторном открытии всё снова красиво проявилось
  document
    .querySelectorAll(REVEAL_SELECTOR)
    .forEach((el) => el.classList.remove("show"));

  window.scrollTo(0, 0);

  // снова запускаем фоновые сердечки на стартовом экране
  startIntroHearts();
}

// ---------- Салют из сердечек ----------
function heartBurst() {
  for (let i = 0; i < 14; i++) {
    const h = document.createElement("div");
    h.className = "burst-heart";
    h.textContent = "❤";
    h.style.left = 50 + (Math.random() * 26 - 13) + "%";
    h.style.fontSize = 14 + Math.random() * 22 + "px";
    h.style.animationDuration = 2.4 + Math.random() * 1.8 + "s";
    h.style.setProperty("--dx", Math.random() * 220 - 110 + "px");
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 4600);
  }
}

// ---------- Парящие сердечки на стартовом экране ----------
function startIntroHearts() {
  const intro = document.getElementById("intro");
  if (!intro) return;

  clearInterval(heartTimer);
  heartTimer = setInterval(() => {
    const h = document.createElement("div");
    h.className = "float-heart";
    h.textContent = "❤";
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = 10 + Math.random() * 22 + "px";
    h.style.animationDuration = 5 + Math.random() * 5 + "s";
    h.style.setProperty("--dx", Math.random() * 90 - 45 + "px");
    h.style.setProperty("--rot", Math.random() * 40 - 20 + "deg");
    intro.appendChild(h);
    setTimeout(() => h.remove(), 10000);
  }, 550);
}

// ==========================================================
//   Курсор-сердечко + след (только для устройств с мышью)
// ==========================================================
if (hasHover) {
  const cursor = document.createElement("div");
  cursor.className = "cursor";
  cursor.innerHTML = "<span>❤</span>";
  document.body.appendChild(cursor);

  const HOVER_SELECTOR =
    ".envelope-wrap, .envelope, .seal, .love-button, .music-toggle, .back-button";

  // позиция + увеличение над кликабельным
  document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
    cursor.classList.add("active");

    if (e.target.closest && e.target.closest(HOVER_SELECTOR)) {
      cursor.classList.add("hover");
    } else {
      cursor.classList.remove("hover");
    }
  });

  // прячем сердечко, когда мышь уходит за пределы окна
  document.addEventListener("mouseout", (e) => {
    if (!e.relatedTarget) cursor.classList.remove("active");
  });

  // след из сердечных искр (с ограничением частоты — чтобы было легко и плавно)
  let lastTrail = 0;
  document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastTrail < 45) return;
    lastTrail = now;

    const trail = document.createElement("div");
    trail.className = "trail";
    trail.style.left = e.clientX + "px";
    trail.style.top = e.clientY + "px";
    document.body.appendChild(trail);

    setTimeout(() => trail.remove(), 650);
  });
}

// запускаем фоновые сердечки, как только загрузился стартовый экран
startIntroHearts();
