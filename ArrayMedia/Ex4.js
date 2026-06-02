import Prompt from "prompt-sync";
let ler = Prompt();

console.log("informe a quantidade de numeros")
let quan = Number(ler());
let array = [];

for(let a = 0; a < quan; a++) {
    console.log(`\nInforme a nota ${a + 1}`);
    let nota = Number(ler());
    array.push(nota);
}

console.log(`\nVocê digitou os números:\n`);
for(let i = 0; i < array.length; i++){
    let o = array.length - (i + 1);
    console.log(array[o]);
}