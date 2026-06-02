import Prompt from "prompt-sync";
let ler = Prompt();

console.log('Programa das cartas');
console.log();

console.log('Informe a carta de lia (1, 11, 12, 13)');
let lia = Number(ler());

console.log('Informe a segunda carta de lia (1, 11, 12, 13)');
let lia2 = Number(ler());

console.log('Informe a carta de carolina (1, 11, 12, 13)');
let carol = Number(ler());

console.log('Informe a segunda carta de carolina (1, 11, 12, 13)');
let carol2 = Number(ler());

let soma_lia = lia + lia2;
let dobro_lia = soma_lia * 2;
let triplo_lia = soma_lia * 3;
let pontos_lia;

let soma_carol = carol + carol2;
let dobro_carol = soma_carol * 2;
let triplo_carol = soma_carol * 3;
let pontos_carol;



if (lia == lia2){
    pontos_lia = dobro_lia
} else if (lia > 1 && lia < 13 && lia2 == lia + 1 || lia2 == lia - 1){
     pontos_lia = triplo_lia
} else{
     pontos_lia = soma_lia
}

if (carol == carol2){
   pontos_carol = dobro_carol
} else if(carol2 == carol + 1 || carol2 == carol - 1){
    pontos_carol = triplo_carol
} else {
    pontos_carol = soma_carol
}

if (pontos_lia > pontos_carol){
    console.log('\n Ganhadora: Lia')
} else if (pontos_carol > pontos_lia){
    console.log('\n Ganhadora: Carolina')
} else if (pontos_carol == pontos_lia){
    console.log('\n Empate')
}

else if (pontos_lia > pontos_carol){
    console.log('\n Ganhadora: Lia')
} else if (pontos_carol > pontos_lia){
    console.log('\n Ganhadora: Carolina')
} else if (pontos_carol == pontos_lia) {
    console.log('\n Empate')
}

else if (pontos_lia > pontos_carol){
    console.log('\n Ganhadora: Lia')
} else if (pontos_carol > pontos_lia){
    console.log('\n Ganhadora: Carolina')
} else if (pontos_lia == pontos_carol) {
    console.log('\n Empate')
}