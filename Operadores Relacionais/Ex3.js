import Prompt from "prompt-sync";
let ler = Prompt();

console.log('Verificador de áreas iguais');

console.log('Retângulo 1');
console.log();

console.log('Informe o comprimento');
let Com1 = Number(ler());
console.log('Informe a altura');
let Alt1 = Number(ler());

console.log('Retângulo 2');
console.log();

console.log('Informe o comprimento');
let Com2 = Number(ler());
console.log('Informe a altura');
let Alt2 = Number(ler());

let area1 = Com1 * Alt1;
let area2 = Com2 * Alt2;
let iguais = area1 == area2;

console.log('O primeiro retângulo possui a área de ' + area1);
console.log('O segundo retângulo possui a área de ' + area2);
console.log('São iguais? ' + iguais);