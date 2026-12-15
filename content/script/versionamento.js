function copiar(btn) {
  const texto = btn.previousElementSibling.innerText;
  navigator.clipboard.writeText(texto);
  btn.innerText = "Copiado!";
  setTimeout(() => btn.innerText = "Copiar", 1000);
}
