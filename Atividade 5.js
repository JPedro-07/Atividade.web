const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite o valor do seu salário: ", function(input) {

    let salarioMinimo = 1525;
    let salarioUsuario = Number(input);

    let quantidade = salarioUsuario / salarioMinimo;

    console.log("Você ganha", quantidade.toFixed(2), "salários mínimos.");

    rl.close();
});