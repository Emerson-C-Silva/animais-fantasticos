import initTabNav from "./modules/navtab.js";
import initAccordion from "./modules/accordion.js";
import initScroll from "./modules/scroll-interno.js";
import initAnimacaoScroll from "./modules/fade-scroll.js";
import initModal from "./modules/modal.js";
import initTooltip from "./modules/tooltip.js";
import initDropdownMenu from "./modules/dropdown-menu.js";
import initMenuMobile from "./modules/menu-mobile.js";
import initFuncionamento from "./modules/funcionamento.js";
import initFetchAnimais from "./modules/fetch-animais.js";
import initFetchBitcoin from "./modules/fetch-bitcoin.js";

initTabNav();
initAccordion();
initScroll();
initAnimacaoScroll();
initModal();
initTooltip();
initDropdownMenu();
initMenuMobile();
initFuncionamento();
initFetchAnimais();
initFetchBitcoin();

//Explicação sobre script externo
/*
import $ from "jquery";
import _ from "lodash";

$("nav").hide();
const diferenca = _.difference(["banana", "uva"], ["banana", "morango"]);
console.log(diferenca);
*/
