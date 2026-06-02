import prompt from "prompt-sync";
let ler = prompt();

//Exercício 1

console.log('Informe um número');
let numero1 = Number(ler());

console.log('Informe outro número');
let numero2 = Number(ler());

let soma = numero1+numero2;

console.log('A soma de ' + numero1 + ' + ' + numero2 + ' é ' + soma);




