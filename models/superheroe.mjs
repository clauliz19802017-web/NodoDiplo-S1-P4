import fs from "fs";

// Lee el archivo superheroes.txt
fs.readFile("./superheroes.txt", "utf-8", (error, data) => {

    if (error) {
        console.log("Error al leer el archivo:", error);
        return;
    }

    // Convierte JSON del archivo txt en objeto JavaScript
    const superheroes = JSON.parse(data);

    // Muestra los datos
    console.log(superheroes);

});