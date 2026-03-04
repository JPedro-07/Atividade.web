const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite um valor: ", function(input) {

    let valor = Number(input);
    let reajuste = valor * 1.05;

    console.log("Valor com reajuste de 5%:", reajuste.toFixed(2));

    rl.close();
});