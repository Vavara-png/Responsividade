document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".header__menu-toggle");
  const menu = document.querySelector(".header__nav");

  // Função que verifica se está em modo mobile/tablet
  function checkScreen() {
    if (window.innerWidth <= 768) {
      // Ativa o evento de clique no hambúrguer
      toggle.addEventListener("click", () => {
        menu.classList.toggle("header__nav--active");
      });
    } else {
      // Remove o menu ativo e garante que o hambúrguer não apareça em desktop
      menu.classList.remove("header__nav--active");
    }
  }

  // Executa ao carregar
  checkScreen();

  // Executa ao redimensionar a tela
  window.addEventListener("resize", checkScreen);
});
