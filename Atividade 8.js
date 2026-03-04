const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite o primeiro número: ", function(n1) {
    rl.question("Digite o segundo número: ", function(n2) {
        rl.question("Digite o terceiro número: ", function(n3) {

            let numeros = [Number(n1), Number(n2), Number(n3)];

            numeros.sort(function(a, b) {
                return b - a;
            });

            console.log("Valores em ordem decrescente:", numeros);

            rl.close();
        });
    });
});