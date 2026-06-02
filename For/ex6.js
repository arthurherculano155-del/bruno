import Prompt from "prompt-sync";
let ler = Prompt();

console.log("informe um numero");
let num = Number(ler());
console.log();

let i = 0;
let l = "";

while(i < num){
    l = l + "* ";
    i++;
}
console.log(l);