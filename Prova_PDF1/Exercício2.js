import prompt from "prompt-sync";
let ler = prompt();

console.log('PROGRAMA DO DOBRO');

console.log('Informe um número');

let numero1 = Number(ler());

let dobro = numero1 * 2;

console.log();
console.log('O dobro de ' + numero1 + ' é ' + dobro);