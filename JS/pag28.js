
let edad = 70;

if (edad < 18) {
    console.log("Eres menor de edad.")
} else {
    if (edad < 65) {
        console.log("Eres un adulto.")
    } else {
        console.log("Eres un adulto mayor.")
    }
}

let edad2 = parseInt(prompt("Ingrese su edad: "))

if (edad2 < 18) {
    console.log("Eres menor de edad.")
} else {
    if (edad2 < 65) {
        console.log("Eres un adulto.")
    } else {
        console.log("Eres un adulto mayor.")
    }
}