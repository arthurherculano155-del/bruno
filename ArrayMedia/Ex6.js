import Prompt from "prompt-sync";
let ler = Prompt();

console.log("Digite uma frase")
let quan = ler();
let array = [];


console.log(`\nO texto que você digitou foi:\n`)
for(let o = 0; o < quan.length; o++){
    array[o] = quan[o];
}

for(let items of array){
    console.log(items)
}