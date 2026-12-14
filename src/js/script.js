document.addEventListener("DOMContentLoaded", () => {
  
  // === 1. MODO CLARO / OSCURO (Bootstrap 5 nativo) ===
  const themeToggle = document.getElementById("theme-toggle");
  const htmlElement = document.documentElement;

  // Comprobar preferencia guardada
  const savedTheme = localStorage.getItem("theme") || "light";
  htmlElement.setAttribute("data-bs-theme", savedTheme);
  if (themeToggle) {
    themeToggle.textContent = savedTheme === "dark" ? "Modo Claro" : "Modo Oscuro";

    themeToggle.addEventListener("click", () => {
      const currentTheme = htmlElement.getAttribute("data-bs-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      
      htmlElement.setAttribute("data-bs-theme", newTheme);
      localStorage.setItem("theme", newTheme);
      themeToggle.textContent = newTheme === "dark" ? "Modo Claro" : "Modo Oscuro";
    });
  }

  // === 2. VALIDACIÓN DE FORMULARIO (Estilo Bootstrap) ===
  const form = document.getElementById("contact-form");

  if (form) {
    form.addEventListener("submit", (e) => {
      // Si los campos HTML5 nativos (required, minlength, type="email") fallan
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      } else {
        alert("¡Formulario enviado con éxito!");
      }

      // Añade la clase de Bootstrap para mostrar visualmente los errores (.is-invalid)
      form.classList.add("was-validated");
    }, false);
  }

  // === 3. AUDIO DE FONDO E INTERACCIÓN ===
  const backgroundMusic = document.getElementById("background-music");
  const backgroundMusicToggle = document.getElementById("background-music-toggle");
  const clickSound = document.getElementById("click-sound");

  if (backgroundMusic && backgroundMusicToggle) {
    backgroundMusic.volume = 0.12;
    const musicIcon = backgroundMusicToggle.querySelector("i");

    const updateMusicToggle = () => {
      const isMuted = backgroundMusic.muted;
      const label = isMuted ? "Activar música de fondo" : "Silenciar música de fondo";

      backgroundMusicToggle.setAttribute("aria-pressed", String(!isMuted));
      backgroundMusicToggle.setAttribute("aria-label", label);
      backgroundMusicToggle.title = label;

      if (musicIcon) {
        musicIcon.classList.toggle("bi-volume-mute-fill", isMuted);
        musicIcon.classList.toggle("bi-volume-up-fill", !isMuted);
      }
    };

    updateMusicToggle();

    backgroundMusicToggle.addEventListener("click", () => {
      if (backgroundMusic.paused) {
        backgroundMusic.muted = false;
        const playback = backgroundMusic.play();

        if (playback !== undefined) {
          playback.then(updateMusicToggle).catch((error) => {
            backgroundMusic.muted = true;
            updateMusicToggle();
            console.error("No se pudo reproducir la música de fondo.", error);
          });
        } else {
          updateMusicToggle();
        }

        return;
      }

      backgroundMusic.muted = !backgroundMusic.muted;
      updateMusicToggle();
    });
  }

  if (clickSound) {
    document.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("#background-music-toggle")) {
        return;
      }

      clickSound.currentTime = 0;
      clickSound.play().catch((error) => {
        console.error("No se pudo reproducir el sonido de teclado.", error);
      });
    });
  }
});