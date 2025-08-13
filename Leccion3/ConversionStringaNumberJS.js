let miNumero = "18";

let edad = Number(miNumero);

if(isNaN(edad)){
    console.log("no es un numero")
}
else{
    if(edad >= 18){
        console.log("Puede votar");
    }
    else{
        console.log("Muy joven para votar");
    }
}

