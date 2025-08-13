'use strict'
/*
try{
    let x = 10;
    //miFuncion();
    throw 'mi error';
}
catch(error){
    console.log(error);
}
finally{
    console.log("termina la revision de errores");
}

console.log("continuamos...");
*/
'use stirct'
let resultado = '';

try {
    if(isNaN(resultado)) throw 'no es un numero';
    else if(resultado === '') throw 'Es cadena vacia';
    else if(resultado >= 0) throw 'Valor positivo';
    else if(resultado < 0) throw 'Valor negativo';
} 
catch (error) {
    console.log(error);
    //console.log(error.name);
    //console.log(error.message);
}