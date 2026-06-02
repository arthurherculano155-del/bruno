import Prompt from "prompt-sync";
let ler = Prompt();

console.log("Informe a tabuada que você deseja:")
let quan = Number(ler());
let array = [];

console.log(`\nA tabuada do ${quan} é:\n`);
for(let o = 0; o <= 10; o++){
    array.push(quan * o);
}

for(let item of array){
    console.log(item);
}