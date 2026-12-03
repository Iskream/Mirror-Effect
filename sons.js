let ambiente;

function iniciarAmbiente(arquivo, volume = 0.15) {
  if (ambiente) {
    ambiente.pause();
  }

  ambiente = new Audio(`Sons/${arquivo}.wav`);

  ambiente.loop = true;
  ambiente.volume = volume;

  ambiente.play().catch(erro => {
    console.error(erro);

    if (erro.name === "NotAllowedError") {
      document.addEventListener("click", () => {
        ambiente.play().catch(console.error);
      }, { once: true });
    }
  });
}

function pararAmbiente() {
  if (ambiente) {
    ambiente.pause();
  }
}

function retomarAmbiente() {
  if (ambiente) {
    ambiente.play().catch(console.error);
  }
}

function tocarSom(arquivo, volume = 0.5) {
  const som = new Audio(`Sons/${arquivo}.wav`);

  som.volume = volume;
  som.play().catch(console.error);
}

function mudarPagina(pagina, som = "SFX_Next_Page", volume = 0.5) {
  tocarSom(som, volume);

  setTimeout(() => {
    window.location.href = pagina;
  }, 500);
}