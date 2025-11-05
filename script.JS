// Mostrar botão de "voltar ao topo" quando rolar a página
const topBtn = document.getElementById("topBtn");

window.onscroll = function() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

// Função para voltar ao topo
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Efeito ao clicar em "Ler mais"
const buttons = document.querySelectorAll(".btn-leia");
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Em breve você poderá ler o post completo! 💖");
  });
});
