var valor1 = null;
var valor2 = null;

function obtenerValores() {
    
    valor1 = document.getElementsByName("num1")[0].value;
    valor2 = document.getElementsByName("num2")[0].value;
}

function sumar() {
    obtenerValores();
    
    let resultado = parseInt(valor1) + parseInt(valor2);
    alert("El resultado de la suma es: " + resultado);
}

function restar() {
    obtenerValores();
    
    let resultado = parseInt(valor1) - parseInt(valor2);
    alert("El resultado de la resta es: " + resultado);
}

function multiplicar() {
    obtenerValores();
    
    let resultado = parseInt(valor1) * parseInt(valor2);
    alert("El resultado de la multiplicación es: " + resultado);
}

function dividir() {
    obtenerValores();
    
    let num2 = parseInt(valor2);
    
    if (num2 === 0) {
        alert("Error: No se puede dividir por cero.");
    } else {
        let resultado = parseInt(valor1) / num2;
        alert("El resultado de la división es: " + resultado.toFixed(2)); 
    }
}