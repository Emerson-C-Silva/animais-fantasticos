export default function initFuncionamento() {
  const funcionamento = document.querySelector("[data-semana]");
  const diasSemana = funcionamento.dataset.semana.split(",").map(Number);
  const horarioSemana = funcionamento.dataset.horario.split(",").map(Number);

  //console.log(diasSemana);
  //console.log(horarioSemana);

  const dataAgora = new Date();
  const diaAgora = dataAgora.getDay();
  const horarioAgora = dataAgora.getHours();

  //const teste = [1, 2, 3, 4, 5].indexOf(5);
  const semanaAberto = diasSemana.indexOf(diaAgora) !== -1;

  const horarioAberto =
    horarioAgora >= horarioSemana[0] && horarioAgora < horarioSemana[1];
  //console.log(horarioAberto);

  if (semanaAberto && horarioAberto) {
    funcionamento.classList.add("open");
    console.log("esta aberto");
  }
}

//console.log(semanaAberto);
//console.log(teste);
//console.log(diaAgora);
//console.log(horarioAgora);

/*
const agora = new Date();
const futuro = new Date("Dec 24 2025 23:59");

function transformarDias(tempo) {
  return tempo / (24 * 60 * 60 * 1000);
}

const diasAgora = transformarDias(agora.getTime());
const diasFuturo = transformarDias(futuro.getTime());

console.log(diasFuturo - diasAgora);
console.log(futuro.getTime());
*/

//Date Object
