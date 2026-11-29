const fs = require('fs');
fs.readFile('videojuegos.json', 'utf8', (err, data) => {
    if(err) {
        console.error('Error al leer el archivo', err);
        return;
    }
const videojuegos = JSON.parse(data);
console.log('El nombre del segundo videojuego es: ', videojuegos[1].nombre);
console.log('El año del primer videojuego es: ', videojuegos[0].anyo);
console.log('El numero total de plataformas del primer juego son: ', videojuegos[0].plataformas.lenght);
const onlineMsg = videojuegos[2].online ? 'Se puede jugar online' : 'No se puede jugar online';
console.log(`Tercer videojuego: ${onlineMsg}`);
console.log(`Distribuidora del segundo videojuego: ${videojuegos[1].distribuidora.nombre}, ${videojuegos[1].distribuidora.pais}`);
});