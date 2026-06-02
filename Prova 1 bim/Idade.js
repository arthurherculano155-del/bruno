import Prompt from "prompt-sync";
let ler = Prompt();

console.log('Informe a idade da primeira irmã');
let I_1 = Number(ler());

console.log('Informe a idade da segunda irmã');
let I_2 = Number(ler());

console.log('Informe a idade da terceira irmã');
let I_3 = Number(ler());

if(I_1 < I_2 && I_1 > I_3 || I_1 > I_2 && I_1 < I_3){

    console.log('A idade de Camila é: ' + I_1)

} else if(I_2 < I_1 && I_2 > I_3 || I_2 > I_1 && I_2 < I_3){

    console.log('A idade de Camila é: ' + I_2)

} else{
    console.log('A idade de Camila é: ' + I_3)
}