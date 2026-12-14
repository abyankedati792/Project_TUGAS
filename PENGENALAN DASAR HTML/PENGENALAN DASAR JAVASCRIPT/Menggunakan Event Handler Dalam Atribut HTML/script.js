function validasiInput() {
  const input = document.getElementById("input");

  if (input.value.trim() === "") {
    alert("Formulir tidak boleh kosong!");
    return false;
  }

  alert("Formulir berhasil dikirim!");
  return true;
}
