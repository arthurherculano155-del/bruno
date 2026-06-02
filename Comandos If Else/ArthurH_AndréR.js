import Prompt from "prompt-sync";
let ler = Prompt();


console.log('Que tipo de ingresso você irá comprar? (Meio, Inteiro)');
let tipo = ler();


if (tipo == 'Meio'){
    console.log('Informe a quantidade de meios ingressos');
    let meio = Number(ler());
    let valor_meia = meio * 14.25;
    console.log('O total a pagar é: R$ ' + valor_meia)
}
else if(tipo == 'Inteiro'){
    console.log('Informe a quantidade de ingressos inteiros');
    let int = Number(ler());
    let valor_int = int * 28.5;
    console.log('O total a pagar é: R$ ' + valor_int)
}
else{
    console.log('Informe uma opção válida.')
}

