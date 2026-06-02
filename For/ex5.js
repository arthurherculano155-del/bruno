import Prompt from "prompt-sync";
let ler = Prompt();

console.log ("informe o numero começo");
let Num = Number(ler());

console.log ("informe o numero final");
let Num2 = Number(ler());

 while(Num <= Num2) {
    if(Num % 2 == 0) {
        console.log(Num)
    }
    Num++
 }