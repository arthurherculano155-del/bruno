import Prompt from "prompt-sync";
let ler = Prompt();
console.log('\nDigite um número que seja menor que 67\n')
let i = Number(ler());

if (i > 67){
    console.log('\nMaior que 67')
} else{
    while(i <= 66){
        console.log('\n' + (i+1))
        i++;
    }
}