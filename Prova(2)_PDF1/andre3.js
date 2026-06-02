import Prompt from "prompt-sync";
let ler = Prompt();

console.log ('programa do triplo');
let numero1 = Number(ler());

let triplo = numero1 * 3;
console.log('o triplo de ' + numero1 + " é " + triplo );
