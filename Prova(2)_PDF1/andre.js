import Prompt from "prompt-sync";
let ler = Prompt();

console.log('informe um numero');
let numero1 = Number(ler());

console.log('informe outro numero');
let numero2 = Number(ler());

let soma = numero1+numero2;
console.log ('a soma de ' + numero1 + ' + ' + numero2 + ' é ' + soma);
