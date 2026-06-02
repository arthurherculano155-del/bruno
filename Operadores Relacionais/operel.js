import prompt from "prompt-sync";
let ler = prompt ();

console.log('programa da media \n');

console.log('informe a primeira nota:');
let nota = Number(ler());

console.log('n\ informe a segunda nota:');
let nota2 = Number(ler());

console.log('n\informe a terceira nota');
let nota3 = Number(ler());

let media = (nota + nota2 + nota3) / 3;
let aprovado = media >= 6;

console.log ('A media do aulo é: ' + media);
console.log ('O aluno passou? ' + aprovado);