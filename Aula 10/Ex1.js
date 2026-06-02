import Prompt from "prompt-sync";
let ler = Prompt();

console.log('contagem');
console.log ('informe o numero final');
let num = Number(ler())

let contador = 3;

while (contador <= num) {
    console.log (contador)

    contador++
}