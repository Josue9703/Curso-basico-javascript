/*
Ejemplos de tipos de datos en JavaScript
*/

//Tipo de dato String
var nombre = "Josue";

console.log(typeof nombre);

nombre = 10;

console.log(typeof nombre);

//Tipo de dato numerico
var numero = 1000;

console.log(numero);

//Tipo de dato object
var objeto = {
    nombre : "Josue",
    apellido : "Hernandez",
    telefono : "55443322"
}

console.log(typeof objeto);

//Tipo de dato boolean
var bandera = true;

console.log(typeof bandera);

//Tipo de dato function
function miFuncion(){}

console.log(typeof miFuncion);

//Tipo de dato Symbol
var simbolo = Symbol("mi simbolo");

console.log(typeof simbolo);

//Tipo clase es una function
class Persona{
    constructor(nombre, apellido){
        this.nombre = nombre;
        this.apellido = apellido;
    }
}

console.log(typeof Persona);

//Tipo indefined
var x;

console.log(typeof x);

x = undefined;

console.log(typeof x);

//null = ausencia de valor
var y = null;

console.log(typeof y);


//Arreglos
var autos = ['BMW','Audi','Volvo'];

console.log(autos);
console.log(typeof autos);

//cadena vacia
var z = '';
console.log(z);
console.log(typeof z);


