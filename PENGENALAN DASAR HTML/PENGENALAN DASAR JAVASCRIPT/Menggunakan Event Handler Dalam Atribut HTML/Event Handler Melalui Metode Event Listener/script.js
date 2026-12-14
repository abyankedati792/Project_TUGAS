const btn = document.getElementById("btn");
const text = document.querySelector(".text");

btn.addEventListener("click", function () {
  text.textContent = "Konten telah diubah";
  text.classList.add("aktif");
});
