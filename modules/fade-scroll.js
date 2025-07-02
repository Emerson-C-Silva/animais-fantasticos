export default function initAnimacaoScroll() {
  const sections = document.querySelectorAll('[data-anime="scroll"]');

  if (sections.length) {
    function animaScroll() {
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top - window.innerHeight * 0.6 < 0)
          section.classList.add("ativo");
        else if (section.classList.contains("ativo")) {
          section.classList.remove("ativo");
        }
      });
    }

    animaScroll();

    window.addEventListener("scroll", animaScroll);
  }
}
//Animação ao Scroll
