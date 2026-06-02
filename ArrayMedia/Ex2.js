import Prompt from "prompt-sync";
let ler = Prompt();

console.log("informe a quantidade de nomes")
let quan = Number(ler());
let array = [];

for(let a = 0; a < quan; a++) {
    console.log(`\nInforme o nome ${a + 1}`);
    let nome = ler();
    array.push(nome);
}

console.log(`\nVocê digitou os nomes:\n`);
for(let item of array){
    console.log(item)
}