const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite um número inteiro: ", function(input) {

    let numero = Number(input);

    console.log("Antecessor:", numero - 1);
    console.log("Sucessor:", numero + 1);

    rl.close();
});