import prompt from 'prompt-sync';
let ler = prompt();

console.log('Informe um número');
let n1 = Number(ler());

for(let ini = 1; ini <= n1; ini++){
    console.log(ini);
}
