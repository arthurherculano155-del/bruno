import prompt from 'prompt-sync';
let ler = prompt();

console.log('Informe um número');
let n1 = Number(ler());

console.log('Informe outro número');
let n2 = Number(ler());

while(n1 <= n2){
    console.log(n1);
    n1++
}
