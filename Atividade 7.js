const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite true ou false: ", function(v1) {
    rl.question("Digite true ou false: ", function(v2) {

        let valor1 = v1 === "true";
        let valor2 = v2 === "true";

        if (valor1 && valor2) {
            console.log("Ambos são VERDADEIROS.");
        } else if (!valor1 && !valor2) {
            console.log("Ambos são FALSOS.");
        } else {
            console.log("Um é verdadeiro e o outro é falso.");
        }

        rl.close();
    });
});