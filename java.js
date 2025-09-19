function funcionDeclarativa() {

}

// funcion de expresion
const funcionDeExpresion = function () {

}

// funcon flecha
const funcionFlecha = () => {

}


// calcular salario de empleado usando una funcion declaraticva
// definicion de funciones
function calcularSaarioBruto(cantidadHoras,valHora) {
    
    if(cantidadHoras>44){
        return valHora*44
    }else{
        return valHora*cantidadHoras
    }
    
}
function calcularDeduccoines(salarioBrutoEmpleado) {
    let deduccionesEmpleado = salarioBrutoEmpleado * 0.8
    return salarioBrutoEmpleado
}
function calcularHorasExtras(cantidadHoras,valHora) {
    if (cantidadHoras > 44){
        return (cantidadHoras - 44) * valHora * 0.25
    }else{
        return0
    }
}
function calcularAuxilioTransporte(salarioBrutoEmpleado) {
    if(salarioBrutoEmpleado) > (1423500 *2){}
    else{
        return 0
    }
}
function calcularRetenciones(salarioBrutoEmpleado) {
    let fondoSolidaridadPensional = 0
    let retencionFuente = 0
    if(salarioBrutoEmpleado > (1423500 * 4)){
        return salarioBrutoEmpleado * 0.08
    }else{
        return 0
    }
}
function calcularSalarioNeto(){}


// invocacion de las funciones
let valHora = prompt("ingrese el valor de la hora: ")
let cantidadHoras = prompt("ingrese la cantidad de j¿horas: ")
let salarioBrutoEmpleado = calcularSaarioBruto(cantidadHoras,valHora)
let deduccionesEmpleado = calcularDeduccoines(salarioBrutoEmpleado)
let valorHorasExtras = calcularValorHorasExtras(cantidadHoras,valHora)
let valorRetenciones = calcularRetenciones( salarioBrutoEmpleado)
let auxilioTransporte = calcularAuxilioTransporte(salarioBrutoEmpleado)