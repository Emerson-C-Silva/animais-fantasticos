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


// Verifique a distância da primeira imagem
// em relação ao topo da página
const distanciaTop = document.querySelector("img");
console.log(distanciaTop.offsetTop);

// Retorne a soma da largura de todas as imagens
const somaImg = document.querySelectorAll("img");
let soma = 0;
const somas = somaImg.forEach((img) => {
  soma += img.offsetWidth;
  console.log(img.offsetWidth);
});
console.log(soma);

// Verifique se os links da página possuem
// o mínimo recomendado para telas utilizadas
// com o dedo. (48px/48px de acordo com o google)
const link = document.querySelectorAll("a");
link.forEach((item) => {
  const altura = item.offsetHeight;
  const largura = item.offsetWidth;
  if (altura >= 48 && largura >= 48) {
    console.log(item, "esta dentro do minimo solicitado");
  } else {
    console.log(item, "menor que o minimo");
  }
});

// Se o browser for menor que 720px,
// adicione a classe menu-mobile ao menu
const small = window.matchMedia("(max-width: 720px)");
if (small.matches) {
  const menu = document.querySelector(".menu");
  menu.classList.add("menu-mobile");
}
  

// Quando o usuário clicar nos links internos do site,
// adicione a classe ativo ao item clicado e remova dos
// demais itens caso eles possuam a mesma. Previna
// o comportamento padrão desses links
const links = document.querySelectorAll('a[href^="#"]');

function clickClass(event) {
  event.preventDefault();
  console.log(event.target);
  links.forEach((link) => {
    link.classList.remove("ativo");
  });
  event.target.classList.add("ativo");
}

links.forEach((link) => {
  link.addEventListener("click", clickClass);
});

// Selecione todos os elementos do site começando a partir do body,
// ao clique mostre exatamente quais elementos estão sendo clicados
const elemento = document.querySelectorAll("body *");

function aqui(e) {
  console.log(e.currentTarget);
}

elemento.forEach((clicou) => {
  clicou.addEventListener("click", aqui);
});

// Utilizando o código anterior, ao invés de mostrar no console,
// remova o elemento que está sendo clicado, o método remove() remove um elemento
//function remover(event) {
//event.currentTarget.remove();
//}

//elemento.forEach((clicou) => {
//clicou.addEventListener("click", remover);
//});

// Se o usuário clicar na tecla (t), aumente todo o texto do site.
function aumentar(event) {
  if (event.key === "t") document.documentElement.classList.toggle("grande");
}

window.addEventListener("keydown", aumentar);


// Duplique o menu e adicione ele em copy
const menu = document.querySelector("nav");
const cloneMenu = menu.cloneNode(true);
const footer = document.querySelector(".copy");
const copy = footer.querySelector("p");
footer.replaceChild(cloneMenu, copy);

// Selecione o primeiro DT da dl de Faq
const faq = document.querySelector(".faq");
const dl = faq.querySelector("dt");
console.log(dl);

// Selecione o DD referente ao primeiro DT
const proxdd = dl.nextElementSibling;
console.log(proxdd);

// Substitua o conteúdo html de .faq pelo de .animais
const animais = document.querySelector("#animais");
faq.innerHTML = animais.innerHTML;


//CONSTRUCTOR FUNCTION

// Transforme o objeto abaixo em uma Constructor Function
function Pessoa(nome, idade) {
  this.nome = nome;
  this.idade = idade;
  this.andar = function () {
    console.log(nome + " andou");
  };
}

// Crie 3 pessoas, João - 20 anos,
// Maria - 25 anos, Bruno - 15 anos
const joao = new Pessoa("João", 20);
const maria = new Pessoa("Maria", 25);
const bruno = new Pessoa("Bruno", 15);

// Crie uma Constructor Function (Dom) para manipulação
// de listas de elementos do dom. Deve conter as seguintes
// propriedades e métodos:
//
// elements, retorna NodeList com os elementos selecionados
// addClass(classe), adiciona a classe a todos os elementos
// removeClass(classe), remove a classe a todos os elementos

function Dom(seletor) {
  const elemento = document.querySelectorAll(seletor);
  this.elements = elemento;
  this.addClass = function (classe) {
    elemento.forEach((item) => {
      item.classList.add(classe);
    });
  };
  this.removeClass = function (classe) {
    elemento.forEach((item) => {
      item.classList.remove(classe);
    });
  };
}

const listaLI = new Dom("li");


//PROTOTYPE

// Crie uma função construtora de Pessoas
// Deve conter nome, sobrenome e idade
// Crie um método no protótipo que retorne
// o nome completo da pessoa
function Pessoa(nome, sobrenome, idade) {
  this.nome = nome;
  this.sobrenome = sobrenome;
  this.idade = idade;
}

Pessoa.prototype.nomeCompleto = function () {
  console.log(this.nome + " " + this.sobrenome);
};

const emerson = new Pessoa("Emerson", "C", 25);

// Liste os métodos acessados por
// dados criados com NodeList,
// HTMLCollection, Document
console.log(NodeList.prototype);
console.log(HTMLCollection.prototype);
console.log(Document.prototype);

// Liste os construtores dos dados abaixo
const li = document.querySelector("li");

li;
//'HTMLLIElement'
li.click;
//'Function'
li.innerText;
//'String'
li.value;
//'Number'
li.hidden;
//'Boolean'
li.offsetLeft;
//'Number'
li.click();
//'undefined'

// Qual o construtor do dado abaixo:
li.hidden.constructor.name;
//'String'


//NATIVE, HOST E USER

// Liste 5 objetos nativos
Object;
String;
Array;
Function;

// Liste 5 objetos do browser
NodeList;
HTMLCollection;
Element;
window;
document;

// Liste 2 Métodos, Propriedades ou Objetos
// presentes no Chrome que não existem no Firefox


//STRING

// Utilizando o foreach na array abaixo,
// some os valores de Taxa e os valores de Recebimento

const transacoes = [
  {
    descricao: "Taxa do Pão",
    valor: "R$ 39",
  },
  {
    descricao: "Taxa do Mercado",
    valor: "R$ 129",
  },
  {
    descricao: "Recebimento de Cliente",
    valor: "R$ 99",
  },
  {
    descricao: "Taxa do Banco",
    valor: "R$ 129",
  },
  {
    descricao: "Recebimento de Cliente",
    valor: "R$ 49",
  },
];

let somaTaxa = 0;
let somaRecebimento = 0;
transacoes.forEach((item) => {
  const numeroLimpo = item.valor.replace("R$ ", "");
  //const num = Number(numeroLimpo);
  if (item.descricao.startsWith("Taxa")) {
    somaTaxa += +numeroLimpo;
  } else if (item.descricao.startsWith("Receb")) {
    somaRecebimento += +numeroLimpo;
  } //else {console.log("no");
});
console.log("Total da soma das taxas é igual a ", somaTaxa);
console.log("Total da soma dos recebimentos é igual a ", somaRecebimento);

// Retorne uma array com a lista abaixo
const transportes = "Carro;Avião;Trem;Ônibus;Bicicleta";

const arrayItem = transportes.split(";");
console.log(arrayItem);

// Substitua todos os span's por a's
const html = `<ul>
                <li><span>Sobre</span></li>
                <li><span>Produtos</span></li>
                <li><span>Contato</span></li>
              </ul>`;

const removeSpan = html.split("span");
const subA = removeSpan.join("a");

console.log(subA);

// Retorne o último caracter da frase
const frase = "Melhor do ano!";

console.log(frase.charAt(frase.length - 1));

// Retorne o total de taxas
const transacoes1 = [
  "Taxa do Banco",
  "   TAXA DO PÃO",
  "  taxa do mercado",
  "depósito Bancário",
  "TARIFA especial",
];
let cont = 0;
transacoes1.forEach(() => {
  if (transacoes1[cont].toLowerCase().trim().startsWith("taxa")) {
    cont += 1;
  }
});
console.log(cont);

//NUMBER E MATH

// Retorne um número aleatório
// entre 1050 e 2000

console.log(Math.random() * (2000 - 1050 + 1) + 1050);

// Retorne o maior número da lista abaixo
const numeros = "4, 5, 20, 8, 9";
const num = numeros.split(", ");
console.log(Math.max(...num));

// Crie uma função para limpar os preços
// e retornar os números com centavos arredondados
// depois retorne a soma total
const listaPrecos = ["R$ 59,99", " R$ 100,222", "R$ 230  ", "r$  200"];
//console.log(listaPrecos);
let somaTotal = 0;
function limpMoney() {
  listaPrecos.forEach((item) => {
    limp = item.trim().toUpperCase().replace("R$ ", "").replace(",", ".");
    console.log(Math.round(parseFloat(limp)));
    somaTotal += parseFloat(limp);
  });
  console.log("A soma total é de R$", somaTotal.toFixed(2));
}

limpMoney();

//ARRAY

const comidas = ["Pizza", "Frango", "Carne", "Macarrão"];
// Remova o primeiro valor de comidas e coloque em uma variável
console.log(comidas);
const valorFirst = comidas.shift();
console.log(valorFirst);

// Remova o último valor de comidas e coloque em uma variável
const valorLast = comidas.pop();
console.log(valorLast);

// Adicione 'Arroz' ao final da array
comidas.push("Arroz");
console.log(comidas);

// Adicione 'Peixe' e 'Batata' ao início da array
comidas.unshift("Peixe", "Batata");
console.log(comidas);

const estudantes = ["Marcio", "Brenda", "Joana", "Kleber", "Julia"];
// Arrume os estudantes em ordem alfabética
console.log(estudantes.sort());
// Inverta a ordem dos estudantes
console.log(estudantes.reverse());
// Verifique se Joana faz parte dos estudantes
console.log(estudantes.includes("Joana"));
// Verifique se Juliana faz parte dos estudantes
console.log(estudantes.includes("Juliana"));

let html = `<section>
              <div>Sobre</div>
              <div>Produtos</div>
              <div>Contato</div>
            </section>`;
// Substitua section por ul e div com li,
// utilizando split e join
console.log(html);
html = html.split("section").join("ul").split("div").join("li");
console.log(html);

const carros = ["Ford", "Fiat", "VW", "Honda"];
// Remova o último carro, mas antes de remover
// salve a array original em outra variável
const cloneCarros = carros.slice();
console.log(carros);
carros.pop();
console.log(cloneCarros);
console.log(carros);


//ARRAY E INTERAÇÃO

// Selecione cada curso e retorne uma array
// com objetos contendo o título, descricao,
// aulas e horas de cada curso

const cursos = document.querySelectorAll(".curso");
const arrayCursos = Array.from(cursos);

const objetoCurso = arrayCursos.map((curso) => {
  return {
    titulo: curso.querySelector("h1").innerText,
    descricao: curso.querySelector("p").innerText,
    aulas: curso.querySelector(".aulas").innerText,
    horas: curso.querySelector(".horas").innerText,
  };
});
console.log(objetoCurso);

// Retorne uma lista com os
// números maiores que 100
const numeros = [3, 44, 333, 23, 122, 322, 33];

const maior = numeros.filter((n) => n > 100);
console.log(maior);

// Verifique se Baixo faz parte
// da lista de instrumentos e retorne true
const instrumentos = ["Guitarra", "Baixo", "Bateria", "Teclado"];
const verify = instrumentos.some((instrumento) => {
  return instrumento === "Baixo";
});
console.log(verify);

// Retorne o valor total das compras
const compras = [
  {
    item: "Banana",
    preco: "R$ 4,99",
  },
  {
    item: "Ovo",
    preco: "R$ 2,99",
  },
  {
    item: "Carne",
    preco: "R$ 25,49",
  },
  {
    item: "Refrigerante",
    preco: "R$ 5,35",
  },
  {
    item: "Quejo",
    preco: "R$ 10,60",
  },
];

console.log(compras);

const valoresComp = compras
  .map((item) => {
    return +item.preco.replace("R$ ", "").replace(",", ".");
  })
  .reduce((acumulador, atual) => {
    return (acumulador += atual);
  }, 0);
console.log("soma dos preços é de:", valoresComp);

//FUNCTION

// Retorne a soma total de caracteres dos
// parágrafos acima utilizando reduce

const paragrafos = document.querySelectorAll(".function p");

const totalCaracter = Array.prototype.reduce.call(
  paragrafos,
  (acumulador, p) => {
    return (acumulador += p.innerText.length);
  },
  0
);
console.log(totalCaracter);

// Crie uma função que retorne novos elementos
// html, com os seguintes parâmetros
// tag, classe e conteudo.

function criarElemento(tag, classe, conteudo) {
  const elemento = document.createElement(tag);
  classe ? elemento.classList.add(classe) : "";
  conteudo ? (elemento.innerHTML = conteudo) : "";
  return elemento;
}

console.log(criarElemento("h1", "titulo", "algo"));

// Crie uma nova função utilizando a anterior como base
// essa nova função deverá sempre criar h1 com a
// classe titulo. Porém o parâmetro conteudo continuará dinâmico

const Titulo = criarElemento.bind(null, "h1", "titulo");
console.log(Titulo("alguma"));


// OBJECT

// Crie uma função que verifique
// corretamente o tipo de dado

function verificar(dado) {
  return Object.prototype.toString.call(dado);
}

console.log(verificar([]));

// Crie um objeto quadrado com
// a propriedade lados e torne
// ela imutável

const quadrado = {
  lado: 4,
};

Object.freeze(quadrado);

//Object.defineProperties(quadrado, {
//lado: {
//value: 4,
//},
//});

// Previna qualquer mudança
// no objeto abaixo
const configuracao = {
  width: 800,
  height: 600,
  background: "#333",
};

Object.freeze(configuracao);

// Liste o nome de todas
// as propriedades do
// protótipo de String e Array

console.log(Object.getOwnPropertyNames(String.prototype));
console.log(Object.getOwnPropertyNames(Array.prototype));


// DATASET

// Adicione um atributo data-anime="show-down" e
// data-anime="show-right" a todos as section's
// com descricão dos animais.

// Utilizando estes atributos, adicione a classe
// show-down ou show-right a sua respectiva section
// assim que a mesma aparecer na tela (animacao tab)

//let atributo = document.querySelectorAll(".animais-descricao section");
//atributo.forEach((section) => {
//section = section.classList.add(section.dataset.anime);
//console.log(section);
//});

// No CSS faça com que show-down anime de cima para baixo
// e show-right continue com a mesma animação da esquerda
// para a direita

// Substitua todas as classes js- por data atributes.

//--- setTimeout e setInterval ---

// Mude a cor da tela para azul e depois para vermelho a cada 2s.
//const mudarCor = setInterval(mudarClasse, 2000);

//let i = 0;
//function mudarClasse() {
//document.body.classList.add("blue");
//document.body.classList.toggle("active");
//}

// Crie um cronometro utilizando o setInterval. Deve ser possível
// iniciar, pausar e resetar (duplo clique no pausar).
const iniciar = document.querySelector(".start");
const pausar = document.querySelector(".pause");
const tempo = document.querySelector(".tempo");
let cronometro;

iniciar.addEventListener("click", comecarContagem);
function comecarContagem() {
  cronometro = setInterval(contar, 1000);
  iniciar.setAttribute("disabled", "");
}
pausar.addEventListener("click", pausarContagem);
function pausarContagem() {
  clearInterval(cronometro);
  iniciar.removeAttribute("disabled");
}
pausar.addEventListener("dblclick", resetarContagem);
function resetarContagem() {
  tempo.innerText = 0;
  i = 0;
}

let i = 1;
function contar() {
  tempo.innerText = i++;
}



// Extraia o backgroundColor, color e margin do btn
const btn = document.querySelector("button");
const btnStyles = getComputedStyle(btn);
//console.log(btnStyles);

const { backgroundColor, color, margin } = btnStyles;

console.log(backgroundColor);
console.log(color);
console.log(margin);

// Troque os valores das variáveis abaixo
let cursoAtivo = "JavaScript";
let cursoInativo = "HTML";
console.log(
  "Curso ativo - ",
  cursoAtivo,
  "/",
  "Curso inativo - ",
  cursoInativo
);

[cursoAtivo, cursoInativo] = [cursoInativo, cursoAtivo];
console.log(
  "Curso ativo - ",
  cursoAtivo,
  "/",
  "Curso inativo - ",
  cursoInativo
);

// Corrija o erro abaixo
const cachorro = {
  nome: "Bob",
  raca: "Labrador",
  cor: "Amarelo",
};

const { cor: bobCor } = cachorro;
console.log(bobCor);

// Reescreva a função utilizando
// valores iniciais de parâmetros com ES6
function createButton(background = "blue", color = "red") {
  const buttonElement = document.createElement("button");
  buttonElement.style.background = background;
  buttonElement.style.color = color;
  return buttonElement;
}

const redButton = createButton();

// Utilize o método push para inserir as frutas ao final de comidas.
const frutas = ["Banana", "Uva", "Morango"];
const comidas = ["Pizza", "Batata"];

comidas.push(...frutas);

console.log(comidas);
*/

// Crie 4 li's na página
// Utilizando o for...of
// adicione uma classe a cada li

const lis = document.querySelectorAll(".item");
console.log(lis);

for (const item of lis) {
  item.classList.add("ativo");
}

// Utilize o for...in para listar
// todos as propriedades e valores
// do objeto window

for (const prop in window) {
  console.log(`${prop}: ${window[prop]}`);
}
