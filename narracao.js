function narrar() {
  window.speechSynthesis.cancel();

  const texto = document.querySelector("#historia").innerText;

  const narracao = new SpeechSynthesisUtterance(texto);

  narracao.lang = "pt-BR";
  narracao.rate = 0.85;
  narracao.pitch = 0.4;
  narracao.volume = 0.80;

  window.speechSynthesis.speak(narracao);
}

function pararNarracao() {
  window.speechSynthesis.cancel();
}