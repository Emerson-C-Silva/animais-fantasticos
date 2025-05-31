import initTabNav from "./animacoes/navtab.js";
import initAccordion from "./animacoes/accordion.js";
import initScroll from "./animacoes/scroll-interno.js";
import initAnimacaoScroll from "./animacoes/fade-scroll.js";

initTabNav();
initAccordion();
initScroll();
initAnimacaoScroll();

// navegação por tab
/*
function initTabNav() {
  const tabMenu = document.querySelectorAll('[data-tab="menu"] li');
  const tabContent = document.querySelectorAll('[data-tab="content"] section');

  if (tabMenu.length && tabContent.length) {
    tabContent[0].classList.add("ativo");

    function activeTab(index) {
      tabContent.forEach((section) => {
        section.classList.remove("ativo");
      });
      tabContent[index].classList.add("ativo"),
        tabContent[index].classList.add(tabContent[index].dataset.anime);
    }

    tabMenu.forEach((itemMenu, index) => {
      itemMenu.addEventListener("click", () => {
        activeTab(index);
      });
    });
  }
}
initTabNav();

//Accordion List
function initAccordion() {
  const accordionList = document.querySelectorAll('[data-fac="accordion"] dt');
  const activeClass = "ativo";
  if (accordionList.length) {
    accordionList[0].classList.add(activeClass);
    accordionList[0].nextElementSibling.classList.add(activeClass);

    function activeAccordion() {
      this.classList.toggle(activeClass);
      this.nextElementSibling.classList.toggle(activeClass);
    }

    accordionList.forEach((item) => {
      item.addEventListener("click", activeAccordion);
    });
  }
}
initAccordion();

//Scroll Suave Link Interno
const scrollMenuInterno = document.querySelectorAll(
  '[data-menu="link"] a[href^="#"]'
);

function initScroll() {
  function scrollSection(event) {
    event.preventDefault();
    const href = event.currentTarget.getAttribute("href");
    const section = document.querySelector(href);

    //WINDOW.SCORLLTO()
    //window.scrollTo({
    //top: section.offsetTop,
    //behavior: "smooth",
    //});

    //ELEMENT.SCROLLINTOVIEW()
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  scrollMenuInterno.forEach((link) => {
    link.addEventListener("click", scrollSection);
  });
}
initScroll();

//Animação ao Scroll
function initAnimacaoScroll() {
  const sections = document.querySelectorAll('[data-anime="scroll"]');

  if (sections.length) {
    function animaScroll() {
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top - window.innerHeight * 0.6 < 0)
          section.classList.add("ativo");
        else section.classList.remove("ativo");
      });
    }

    animaScroll();

    window.addEventListener("scroll", animaScroll);
  }
}

initAnimacaoScroll();
*/
