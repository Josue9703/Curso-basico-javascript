/*

let persona = {
    nombre: 'Josue',
    apellido: 'Hernandez',
    email: 'jhernandes@mail.com',
    edad: 27,
    nombreCompleto: function(){
        return this.nombre + ' ' + this.apellido;
    }
}

console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.apellido);

console.log(persona);

console.log(persona.nombreCompleto());


let persona2 = new Object();
persona2.nombre = 'Jeffry';
persona2.direccion = 'Final 5ta calle Oriente';
persona2.tel = '44778899';

console.log(persona2.tel);

*/

/*
persona.tel = '55443322';

console.log(persona);

delete persona.tel;

console.log(persona);

//concatenar cada valor de cada propiedad
console.log(persona.nombre + ' ' + persona.apellido);

//for in
for(nombrePropiedad in persona){
    console.log(persona[nombrePropiedad]);
}

let personaArray = Object.values(persona);
console.log(personaArray);

let personaString = JSON.stringify(persona);
console.log(personaString);
*/


//funcion constructor de objetos de tipo Persona
/*
function Persona(nombre, apellido, email){
    this.nombre = nombre;
    this.apellido = apellido;
    this.email = email;
    this.nombreCompleto = function(){
        return this.nombre + ' ' + this.apellido;
    }
}

Persona.prototype.tel = '44332211'

let padre = new Persona('Josue', 'Hernandez', 'jhernandez@mail.com');
console.log(padre.tel);

let madre = new Persona('Patricia', 'Nieto', 'pnieto@mail.com');
console.log(madre.tel);
*/


let persona1 = {
    nombre: 'Juan',
    apellido: 'Perez',
    nombreCompleto: function(titulo, tel){
        return titulo + ': ' + this.nombre + ' ' + this.apellido + ', ' + tel;
    }
}

let persona2 = {
    nombre: 'Carlos',
    apellido: 'Lara'
    
}

//Uso de call para usar el metodo persona1.nombreCompleto con los datos de persona2
console.log(persona1.nombreCompleto('Lic','44556699'));

let arreglo = ['Ing','33225566']
console.log(persona1.nombreCompleto.apply(persona2, arreglo));