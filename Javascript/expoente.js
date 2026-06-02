import Prompt from "prompt-sync";
let ler = Prompt();

console.log("\nInforme uma opção:\n\n1. Somar\n2. Subtrair\n3. Multiplicar\n4. Dividir\n5. Exponenciação\n0. Sair\n");
let opcao = Number(ler());
console.log();
let n1;
let n2;

if(opcao < 0 || opcao > 5){
console.log("Opção inválida")
} else{
while(opcao != 0){
        if(opcao === 1){
            console.log("Informe um número");
            n1 = Number(ler());
            console.log("Informe um número");
            n2 = Number(ler());
            console.log();
            console.log(`${n1} + ${n2} = ${n1 + n2}`)
        } else if(opcao === 2){
            console.log("Informe um número");
            n1 = Number(ler());
            console.log("Informe um número");
            n2 = Number(ler());
            console.log();
            console.log(`${n1} - ${n2} = ${n1 - n2}`)
        } else if(opcao === 3){
            console.log("Informe um número");
            n1 = Number(ler());
            console.log("Informe um número");
            n2 = Number(ler());
            console.log();
            console.log(`${n1} x ${n2} = ${n1 * n2}`)
        } else if(opcao === 4){
            console.log("Informe um número");
            n1 = Number(ler());
            console.log("Informe um número");
            n2 = Number(ler());
            console.log();
            if(n2 == 0){
                console.log("Impossível dividir por 0")
            } else{
            console.log(`${n1} : ${n2} = ${n1 / n2}`)
            }
        } else if(opcao === 5){
            console.log("Informe um número");
            n1 = Number(ler());
            console.log("Informe um número");
            n2 = Number(ler());
            console.log();
            let r = n1;
            if(n2 === 0){
                console.log(`${r} ^ ${n2} = 1`)
            } else{
            for(let i = 1; i < n2; i++){
                n1 *= r
            }
            console.log(`${r} ^ ${n2} = ${n1}`)
        }
        }
        console.log("\nInforme uma opção:\n\n1. Somar\n2. Subtrair\n3. Multiplicar\n4. Dividir\n5. Exponenciação\n0. Sair\n");
        opcao = Number(ler());
        console.log();
        if(opcao < 0 || opcao > 5){
        console.log("\nOpção inválida")
    }
}
}

console.log("\nPrograma Finalizado");