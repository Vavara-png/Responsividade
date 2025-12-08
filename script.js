document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".header__menu-toggle");
  const menu = document.querySelector(".header__nav");

  // Adiciona o evento uma única vez
  toggle.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      menu.classList.toggle("header__nav--active");
    }
  });

  // Remove o menu ativo quando voltar para desktop
  function checkScreen() {
    if (window.innerWidth > 768) {
      menu.classList.remove("header__nav--active");
    }
  }

  // Executa ao carregar
  checkScreen();

  // Executa ao redimensionar
  window.addEventListener("resize", checkScreen);
});
