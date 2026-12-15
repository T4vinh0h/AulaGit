function copiar(btn) {
  const texto = btn.previousElementSibling.innerText;
  navigator.clipboard.writeText(texto);
}
