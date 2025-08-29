//array é uma lista de valores, como se fosse uma caixa que guarda coisas em ordem
//cada item da lista tem um índice, que começa do 0
//for é usado quando você sabe quantas vezes vai repetir
//while quando quer repetir enquanto a condiçao for verdadeira
//for...of usado para percorrer arrays

// Escreva um algoritmo, que leia 2 números inteiros via teclado 
//o primeiro número deve ser menor do que o segundo número
// caso contrário, deve ser exibida uma mensagem na tela informando que o intervalo é inválido e sair do programa. 
// no intervalo informado, mostre na tela todos os números que são múltiplos de 3 e 5

//primeira etapa: escrever um algoritmo que leia 2 numeros inteiros via teclado
const leia = require('readline-sync');

let primNum = parseInt(leia.question("Digite o primeiro número do intervalo: "));
let ultNum  = parseInt(leia.question("Digite o último número do intervalo: "));

// validação de entrada
if (isNaN(primNum) || isNaN(ultNum)) {
  console.log("Entrada inválida!");
  process.exit(0);
}

// validação do intervalo (primeiro deve ser menor que último)
if (primNum >= ultNum) {
  console.log("Intervalo inválido!");
  process.exit(0);
}

console.log("\nNo Intervalo entre " + primNum + " e " + ultNum + ":\n");

// percorre do primeiro ao último (inclusive)
for (let i = primNum; i <= ultNum; i++) {
  // testa se é múltiplo de 3 e de 5 ao mesmo tempo
  if (i % 3 === 0 && i % 5 === 0) {
    console.log(i + " é múltiplo de 3 e 5");
  }
}
// reestudadar todo esse código e focar no for 




