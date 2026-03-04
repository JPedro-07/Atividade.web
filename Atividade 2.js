const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite um número: ", function(input) {

    let numero = Number(input);

    if (numero % 2 === 0) {
        console.log("O número é PAR.");
    } else {
        console.log("O número é ÍMPAR.");
    }

    if (numero > 0) {
        console.log("O número é POSITIVO.");
    } else if (numero < 0) {
        console.log("O número é NEGATIVO.");
    } else {
        console.log("O número é ZERO.");
    }

    rl.close();
});