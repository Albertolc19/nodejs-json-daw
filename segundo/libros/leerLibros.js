const fs = require('fs');
fs.readFile('libros.json', 'utf8', (err, data) => {
    if(err) {
        console.error('Error al leer el archivo', err);
        return;
    }
const Libros = JSON.parse(data);
console.log('El titulo del primer libro es: ', Libros[0].titulo);
console.log('El autor del segundo libro es: ', Libros[1].autor);
console.log('El numero total de generos del tercer libro son : ', Libros[2].generos.length);
const onlineMsg = Libros[2].disponible ? 'Esta disponible' : 'No esta disponible';
console.log(`El segundo libro: ${onlineMsg}`);
console.log(`La editorial del tercer libro es : ${Libros[2].editorial.nombre}, ${Libros[2].editorial.ciudad},${Libros[2].editorial.pais}`);
});