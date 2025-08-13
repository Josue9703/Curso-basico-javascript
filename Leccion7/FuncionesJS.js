//DECLARACION DE UNA FUNCION DE TIPO EXPRESION

/*
let sumar = function(a, b){
    console.log(arguments[0]);
    console.log(arguments[1]);
    return a + b;
};

resultado = sumar(1, 2);
console.log(resultado);
*/


/*
let resultado = sumarTodo(5, 4, 13, 10, 9);
console.log(resultado);

function sumarTodo(){
    let suma = 0;
    for(let i = 0; i < arguments.length; i++){
        suma += arguments[i]; //suma = suma + arguments[i]
    }
     return suma;
}
*/

let x = 10;

function cambiarValor(a){
    a = 20;
}

cambiarValor(x);
console.log(x);


const persona = {
    nombre: 'Juan',
    apellido: 'Perez'
}

function cambiarValorObjeto(p1){
    p1.nombre = 'Carlos';
    p1.apellido = 'Lara';
}

cambiarValorObjeto(persona);
console.log(persona);