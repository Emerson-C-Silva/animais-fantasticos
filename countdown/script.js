import Countdown from "./countdown.js";

const diasParaSalario = new Countdown("06 August 2025");
const dia = document.getElementById("dia");
const tempo = document.getElementById("tempo");
setInterval(() => {
  tempo.innerText =
    diasParaSalario.days +
    ":" +
    (diasParaSalario.hours % 24) +
    ":" +
    (diasParaSalario.minuts % 60) +
    ":" +
    (diasParaSalario.seconds % 60);
});
dia.innerText = diasParaSalario.futureDate;
//dia.innerText = diasParaSalario.days + ":";
//hora.innerText = (diasParaSalario.hours % 24) + ":";
//min.innerText = (diasParaSalario.minuts % 60) + ":";
//seg.innerText = diasParaSalario.seconds % 60;

//console.log(diasParaSalario);
//console.log(diasParaSalario.days);
//console.log(diasParaSalario.hours);
//console.log(diasParaSalario.minuts);
//console.log(diasParaSalario.seconds);
//console.log(diasParaSalario.total);
//setInterval(() => {
//console.log(diasParaSalario.total);
//}, 1000);
