import Prompt from "prompt-sync";
let ler = Prompt();

console.log ('programa do dobro');
let numero1 = Number(ler());

let dobro = numero1 * 2;
console.log('o dobro de ' + numero1 + " é " + dobro );
