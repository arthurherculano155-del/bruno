import Prompt from "prompt-sync";
let ler = Prompt();

console.log ('programa da area');

console.log('Informe um número')
let numero1 = Number(ler());

console.log('Informe outro número')
let numero2 = Number(ler());

let area = numero1 * numero2;
console.log('a area de ' + numero1 + " é " + area );
