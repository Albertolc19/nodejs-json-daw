const fs = require("fs").promises;

async function datosBiblioteca() {
    try {
        const data = await fs.readFile("./biblioteca.json", "utf8");

        const biblioteca = JSON.parse(data);

        console.log("El nombre de la biblioteca es: ", biblioteca.nombre, "\nLa ubicacion de la biblioteca es:", biblioteca.ubicacion);
        console.log(biblioteca.abierta ? "La bibilioteca esta abierta" : "La biblioteca esta cerrada");
        console.log("Los libros de la biblioteca son:", biblioteca.libros.length);
        console.log("Los datos del tercer libro son:\n", "Titulo:", biblioteca.libros[2].titulo, "\nEl autor es:", biblioteca.libros[2].autor);
        console.log("Los titulos de los 3 libros son:")
        for (let i = 0; i < biblioteca.libros.length; i++) {
            console.log(biblioteca.libros[i].titulo);
        }
        console.log("Datos de los libros:")
        for (let i = 0; i < biblioteca.libros.length; i++) {
            console.log(`El libro ${i} cuyo titulo es: ${biblioteca.libros[i].titulo} ${biblioteca.libros[i].prestamo.disponible ? "esta disponible" : "no esta disponible"} y sus dias maximos permitidos son: ${biblioteca.libros[i].prestamo.diasMaximos}`);
        }
    } catch (error) {
        console.error("❌ Error al leer el archivo:", error.message);
    }
}

datosBiblioteca();