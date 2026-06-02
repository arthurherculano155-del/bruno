import prompt from "prompt-sync";
let ler = prompt();

console.log("Informe a quantidade de notas");
let notas = Number(ler());
let todas = [];

for(let i = 0; i < notas; i++){
    console.log(`\nInforme a nota ${i + 1}`);
    let nota = Number(ler());
    todas.push(nota);
}

let maior = 0;
for(let item of todas){
    if(item > maior){
        maior = item
    }
}

let menor = todas[0];
for(let item of todas){
    if(item < menor){
        menor = item
    }
}

let soma = 0;
for(let item of todas){
    soma += item;
}

let media = soma / todas.length;

console.log(`\nA média é: ${media.toFixed(1)}`);
console.log(`A menor nota é: ${menor.toFixed(1)}`);
console.log(`A maior nota é: ${maior.toFixed(1)}`);