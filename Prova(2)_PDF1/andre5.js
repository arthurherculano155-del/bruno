import Prompt from "prompt-sync";
let ler = Prompt();

console.log ('programa da area');
let numero1 = Number(ler());

let area = numero1 * numero1;
console.log('a area de ' + numero1 + " é " + area );
