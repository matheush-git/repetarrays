const leia = require ('readline-sync');

//Escreva um algoritmo, que leia números inteiros
//até que o número zero seja digitado
//Ao final, mostre na tela a soma de todos os números digitados, que sejam positivos
let numero = 0;
let somaPositivos = 0;
do {
    numero = parseInt(leia.question("Digite um número: "));
    if (numero > 0) {
        somaPositivos += numero; 

    }
} while (numero !== 0);
console.log("A soma dos número positivos é: " + somaPositivos);
