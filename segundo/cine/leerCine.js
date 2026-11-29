// Importamos fs con promesas
const fs = require("fs").promises;

async function leerCine() {
  try {
    // Leemos el archivo JSON de manera asíncrona
    const data = await fs.readFile("./cine.json", "utf8");

    // Parseamos el contenido
    const cine = JSON.parse(data);

    // Información general
    console.log("🎥 Cine:", cine.nombreCine);
    console.log("📍 Ciudad:", cine.ciudad);
    console.log("¿Abierto?:", cine.abierto ? "Sí" : "No");

    // Información de películas
    console.log("\nNúmero total de películas:", cine.peliculas.length);

    // Primera película
    console.log("\nPrimera película:");
    console.log("Título:", cine.peliculas[0].titulo);

    // Listado de títulos
    console.log("\nListado de películas:");
    cine.peliculas.forEach((peli, index) => {
      console.log(`${index + 1}. ${peli.titulo}`);
    });

    // Estado de cartelera
    console.log("\nEstado de cartelera:");
    cine.peliculas.forEach((peli) => {
      console.log(
        `${peli.titulo} → ${
          peli.enCartelera ? "En cartelera 🎬" : "No disponible ❌"
        }`
      );
    });
  } catch (error) {
    console.error("❌ Error al leer el archivo:", error.message);
  }
}

// Ejecutamos la función
leerCine();