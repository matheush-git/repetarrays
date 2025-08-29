const leia = require('readline-sync');

//Escreva um algoritmo, que leia a idade de várias pessoas (números inteiros), via teclado 
//mostre na tela o total de pessoas cuja idade seja menor que 21 anos
//o total de pessoas cuja idade, seja maior que 50 anos
//A leitura dos dados deve ser finalizada ao digitar uma idade negativa

let idade;
let totalMenor21 = 0;
let totalMaior50 = 0;

do {
    idade = parseInt(leia.question("Digite uma idade: "));
    if (idade >= 0)

    if (idade < 21) {
        totalMenor21++;
    } else if (idade > 50) 
        totalMaior50++; 
} while (idade >= 0); 
console.log("\n Total de pessoas com menos de 21 anos: " + totalMenor21);
console.log("Total de pessoas com mais de 50 anos: " + totalMaior50);


