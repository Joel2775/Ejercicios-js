for (let i = 1; i <= 10; i++) {
    console.log(i);
}


for (let i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}


let suma = 0;
for (let i = 1; i <= 100; i++) {
    suma += i;
}
console.log("La suma es:", suma);


let total = 0;
for (let i = 1; i <= 5; i++) {
    let num = Number(prompt("Ingresa un número:"));
    total += num;
}
console.log("Promedio:", total / 5);


let n = Number(prompt("¿Qué tabla deseas ver?"));
for (let i = 1; i <= 10; i++) {
    console.log(n + " x " + i + " = " + (n * i));
}


let palabra = prompt("Ingresa una palabra:").toLowerCase();
let vocales = 0;
for (let i = 0; i < palabra.length; i++) {
    let letra = palabra[i];
    if ("aeiou".includes(letra)) {
        vocales++;
    }
}
console.log("Cantidad de vocales:", vocales);


let sumaPositivos = 0;
for (let i = 1; i <= 10; i++) {

    let num;

    do {
        num = Number(prompt("Ingresa un número positivo:"));
    } while (isNaN(num) || num < 0);

    sumaPositivos += num;
}
console.log("Suma total:", sumaPositivos);


let texto = prompt("Ingresa un texto:");
let invertida = "";
for (let i = texto.length - 1; i >= 0; i--) {
    invertida += texto[i];
}
console.log("Texto invertido:", invertida);

