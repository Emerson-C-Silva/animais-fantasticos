export default function initScroll() {
  const scrollMenuInterno = document.querySelectorAll(
    '[data-menu="link"] a[href^="#"]'
  );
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
//Scroll Suave Link Interno
