// Utilizando a API https://viacep.com.br/ws/${CEP}/json/
// crie um formulário onde o usuário pode digitar o cep
// e o endereço completo é retornado ao clicar em buscar
const cep = document.getElementById("cep");
const btn = document.querySelector(".buscarCep");
const resultado = document.querySelector(".resultadoCep");

btn.addEventListener("click", handleClick);

function handleClick(event) {
  event.preventDefault();
  const inputCep = cep.value;
  buscarCep();
}

function buscarCep(cep) {
  fetch("https://viacep.com.br/ws/${cep}/json/")
    .then((response) => {
      response.text();
    })
    .then((body) => {
      resultado.innerText = body;
    });
}

// Utilizando a API https://blockchain.info/ticker
// retorne no DOM o valor de compra da bitcoin and reais.
// atualize este valor a cada 30s

const btc = document.querySelector(".btc");

function fetchBtc() {
  fetch("https://blockchain.info/ticker")
    .then((response) => response.json())
    .then((btcJason) => {
      btc.innerText = ("R$ " + btcJason.BRL.buy).replace(".", ",");
    });
}

//setInterval(fetchBtc, 1000 * 30);
fetchBtc();

// Utilizando a API https://api.chucknorris.io/jokes/random
// retorne uma piada randomica do chucknorris, toda vez que
// clicar em próxima

const mostrar = document.querySelector(".mostarPiada");
const next = document.querySelector(".prox");

next.addEventListener("click", puxarPiada);

function puxarPiada() {
  fetch("https://api.chucknorris.io/jokes/random")
    .then((response) => response.json())
    .then((piada) => {
      console.log(piada.value);
      mostrar.innerText = piada.value;
    });
}
puxarPiada();
