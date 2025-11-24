let palabra = prompt("Ingresa una palabra:").toLowerCase();
let conteo = {};

for (let i = 0; i < palabra.length; i++) {
    let letra = palabra[i];

    if (conteo[letra]) {
        conteo[letra]++;      // si ya existe, aumenta
    } else {
        conteo[letra] = 1;    // si no existe, inicia en 1
    }
}

console.log("Cantidad de cada letra:");
for (let letra in conteo) {
    console.log(letra + ": " + conteo[letra]);
}
