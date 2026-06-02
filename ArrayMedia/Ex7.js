import prompt from "prompt-sync";
let ler = prompt();

console.log("Digite a quantidade de ingressos");
let quanIng = Number(ler());

console.log("Digite o nome do ingresso");
let nome = ler();

let array = [];

for(let o = 0; o < quanIng; o++){
    array.push[nome]
}

console.log(`\nOs ingressos são:\n`)
for(let items of array){
    console.log(items);
}