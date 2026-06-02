import Prompt from "prompt-sync";
let ler = Prompt();

console.log('Informe sua temperatura');
let temperatura = ler();

let febre = temperatura >= 37.3;

console.log('Você está com febre? ' + febre);