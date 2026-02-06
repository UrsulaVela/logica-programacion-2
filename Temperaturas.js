var prompt = require('prompt-sync')();

let celsius = Number(prompt("Ingresa la temperatura en grados Celsius: "));

if (isNaN(celsius)){
    console.log("Los datos ingresados no son inválidos, intente nuevamente");
} else {

let fahrenheit = ((celsius * 1.8) + 32);
console.log(`La temperatura en °F es: ${fahrenheit}`);

let kelvin = celsius + 273.15;
console.log(`La temperatura en Kelvin es: ${kelvin}`);

}