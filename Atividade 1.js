const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite o valor de A: ", function(a) {
    rl.question("Digite o valor de B: ", function(b) {
        rl.question("Digite o valor de C: ", function(c) {

            let A = Number(a);
            let B = Number(b);
            let C = Number(c);

            let soma = A + B;

            console.log("A soma entre A e B é:", soma);

            if (soma < C) {
                console.log("A soma é menor que C.");
            } else {
                console.log("A soma NÃO é menor que C.");
            }

            rl.close();
        });
    });
});