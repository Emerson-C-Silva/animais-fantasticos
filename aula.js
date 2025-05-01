/* const animais = document.getElementById("animais");
console.log(animais.innerText);

const gridSection = document.getElementsByClassName("grid-section");
console.log(gridSection);

const primeiraLi = document.querySelector("li");
console.log(primeiraLi);

const primeiraUl = document.querySelector("ul");
console.log(primeiraUl);

const linksInterno = document.querySelector('[href^="#"]');
console.log(linksInterno);

const animaisImg = document.querySelectorAll(".animais img");
console.log(animaisImg);

const gridSectionHTML = document.getElementsByClassName("grid-section");
console.log(gridSectionHTML);

const gridSectionNode = document.querySelectorAll(".grid-section");
console.log(gridSectionNode);

gridSectionNode.forEach(function (item, index) {
  console.log(index);
});

const arrayGrid = Array.from(gridSectionHTML);
arrayGrid.forEach(function (item) {
  console.log(item);
});

// Retorne no console todas as imagens do site
const allImg = document.querySelectorAll("img");
console.log(allImg);

// Retorne no console apenas as imagens que começaram com a palavra imagem
const ImgStart = document.querySelectorAll('img[src^="img/imagem"]');
console.log(ImgStart);

// Selecione todos os links internos (onde o href começa com #)
const linksInternos = document.querySelectorAll('[href^="#"]');
linksInternos.forEach(function (item) {
  console.log(item);
});

// Selecione o primeiro h2 dentro de .animais-descricao
const firstH2 = document.querySelector(".animais-descricao h2");
console.log(firstH2);

// Selecione o último p do site
const lastP = document.querySelectorAll("p");
console.log(lastP[lastP.length - 1]); 

// Mostre no console cada parágrado do site
const paragrafo = document.querySelectorAll("p");
console.log(paragrafo);

// Mostre o texto dos parágrafos no console
paragrafo.forEach((item) => console.log(item.innerText));

// Como corrigir os erros abaixo:
const imgs = document.querySelectorAll("img");

imgs.forEach((item, index) => console.log(item, index));

let i = 0;
imgs.forEach(() => console.log(i++));

imgs.forEach(() => i++);
*/

// Adicione a classe ativo a todos os itens do menu
const ativo = document.querySelectorAll(".menu a");
ativo.forEach((item) => {
  item.classList.add("ativo");
});

// Remove a classe ativo de todos os itens do menu e mantenha apenas no primeiro

ativo.forEach((item) => {
  item.classList.toggle("ativo");
});

ativo[0].classList.add("ativo");

// Verifique se as imagens possuem o atributo alt
const img = document.querySelectorAll("img");
img.forEach((item) => {
  const imgs = item.hasAttribute("alt");
  console.log(imgs);
});

// Modifique o href do link externo no menu
const linkExterno = document.querySelector('a[href^="https"]');
linkExterno.setAttribute("href", "mudado");
