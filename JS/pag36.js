let suma = 0;
let seguir;

do {
    let num = Number(prompt("Ingresa un número:"));
    suma += num;

    seguir = prompt("¿Deseas ingresar otro número? (si/no)").toLowerCase();
} while (seguir == "si");

console.log("La suma total es:", suma);

//contraseña
let contraseña;
do {
    contraseña = prompt("Ingresa una contraseña (mínimo 6 caracteres):");

    if (contraseña.length < 6) {
        console.log("Contraseña demasiado corta.");
    }

} while (contraseña.length < 6);

console.log("Contraseña aceptada.");