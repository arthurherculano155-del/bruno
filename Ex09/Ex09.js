import Prompt from "prompt-sync";
let ler = Prompt();

console.log('Programa do bondinho \n');

console.log('Informe a quantidade de alunos no bondinho');
let A_B = Number(ler());

console.log('Informe a quantidade de monitores no bondinho');
let M_B = Number(ler());

let Total = A_B + M_B

if (Total > 50){
    console.log()
    console.log('N')
} else if (Total <= 50) {
    console.log()
    console.log('S')
} else {
    console.log()
    console.log('Informe valores válidos.')
}