import Prompt from "prompt-sync";
let ler = Prompt();

console.log("Informe a altura do retângulo");
let n1 = Number(ler());
console.log();

for(let j = 0; j < n1; j++){
    let l= "";
    for(let k = 0; k < n1; k++){
        l += "* "
    }
    console.log(l)
}