const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite o valor de A: ", function(a) {
    rl.question("Digite o valor de B: ", function(b) {

        let A = Number(a);
        let B = Number(b);
        let C;

        if (A === B) {
            C = A + B;
        } else {
            C = A * B;
        }

        console.log("O valor de C é:", C);

        rl.close();
    });
});