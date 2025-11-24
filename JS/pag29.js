
let nota= parseInt(prompt("Ingrese una nota: "))

if (nota >= 1 && nota <= 4) {
    console.log(nota + "Insuficiente")
}else if (nota >= 5 && nota <= 6){
    console.log(nota + "Regular")
}else if (nota >= 7 && nota <= 8){
    console.log(nota + "Bueno")
}else if (nota >= 9 && nota <= 10){
    console.log(nota + "Exelente")
}else{
    console.log("Nota invalida")
}
