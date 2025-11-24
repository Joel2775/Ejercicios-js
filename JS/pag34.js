let opcion;

while (opcion !== 8) {
    opcion = parseInt(prompt(
        "MENÚ\n" +
        "1. Sumar\n" +
        "2. Restar\n" +
        "3. Multiplicar\n" +
        "4. Dividir\n" +
        "5. Potencia\n" +
        "6. Modulo\n" +
        "7. Salir\n" +
        "Elige una opción:"
    ));

    switch (opcion) {

        case 1:
            let a1 = Number(prompt("Numero 1:"));
            let b1 = Number(prompt("Numero 2:"));
            alert("Resultado: " + (a1 + b1));
            break;

        case 2:
            let a2 = Number(prompt("Numero 1:"));
            let b2 = Number(prompt("Numero 2:"));
            alert("Resultado: " + (a2 - b2));
            break;

        case 3:
            let a3 = Number(prompt("Numero 1:"));
            let b3 = Number(prompt("Numero 2:"));
            alert("Resultado: " + (a3 * b3));
            break;

        case 4:
            let num = Number(prompt("Numero:"));
            let div = Number(prompt("Divisor:"));
            if (div === 0) {
                alert("ERROR: No se puede dividir para 0.");
            } else {
                alert("Resultado: " + (num / div));
            }
            break;

        case 5:
            let x = Number(prompt("Base:"));
            let y = Number(prompt("Exponente:"));
            alert("Resultado: " + Math.pow(x, y));
            break;

        case 6:
            let m1 = Number(prompt("Numero 1:"));
            let m2 = Number(prompt("Numero 2:"));
            alert("Resultado: " + (m1 % m2));
            break;

        case 7:
            alert("Saliendo del programa...");
            break;

        default:
            alert("Opción no válida");
    }
}
