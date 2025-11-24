
let numeroUno = parseFloat(prompt("Ingrese un numero"))
let operacion= prompt("Ingrese una operacion (+, -, +, /, %, **): ")
let numeroDos = parseFloat(prompt("Ingrese otro numero"))

switch (operacion) {
    case "+":
        console.log("SUMA");
        let suma = numeroUno + numeroDos;
        console.log(numeroUno + "+" + numeroDos + "=" + suma);
        break;
    case "-":
        console.log("RESTA");
        let resta = numeroUno - numeroDos;
        console.log(numeroUno + "-" + numeroDos + "=" + resta);
        break;
    case "*":
        console.log("MULTIPLICACION");
        let multi = numeroUno * numeroDos;
        console.log(numeroUno + "*" + numeroDos + "=" + multi);
        break;
    case "/":
        console.log("DIVISION");
        if (numeroDos === 0) {
            console.log("ERROR: No se puede dividir por cero.");
        } else {
            let division = numeroUno / numeroDos;
            console.log(numeroUno + " / " + numeroDos + " = " + division);
        }
        break;
    case "%":
        console.log("MODULO");
        let modulo = numeroUno % numeroDos;
        console.log(numeroUno + "%" + numeroDos + "=" + modulo);
        break;
    case "**":
        console.log("POTENCIA");
        let potencia = numeroUno ** numeroDos;
        console.log(numeroUno + "**" + numeroDos + "=" + potencia);
        break;
    default:
        console.log("Disculpa, operador invalido" + operacion);
        break;
}