const fs = require('fs');

let texto = "El informe debe contener, como mínimo, la siguiente información: \n\n";

fs.readFile('mitologia_asturiana.json', 'utf8', (err, data) => {
    if (err) {
        console.error('Error al leer el archivo', err);
        return;
    }

    const datos = JSON.parse(data);

    texto += "\n========== EJERCICIO 1: TÍTULO ==========\n";
    texto += datos.titulo + "\n";

    texto += "\n========== EJERCICIO 2: REGIÓN ==========\n";
    texto += datos.region + "\n";

    texto += "\n========== EJERCICIO 3: CANTIDAD DE SERES ==========\n";
    texto += datos.seres.length + "\n";

    texto += "\n========== EJERCICIO 4: NOMBRES DE TODOS LOS SERES ==========\n";
    for (const ser of datos.seres) {
        texto += ser.nombre + "\n";
    }

    texto += "\n========== EJERCICIO 5 y 6: DESCRIPCIÓN Y LUGARES y cantidad de lugares asociados ==========\n";
    for (const ser of datos.seres) {
        texto += "\nSer: " + ser.nombre + "\n";
        texto += "Descripción: " + ser.descripcion + "\n";
        texto += "Cantidad de lugares: " + ser.lugares.length + "\n";
    }

    texto += "\n========== EJERCICIO 7: CARACTERÍSTICAS DEL CUÉLEBRE ==========\n";
    for (const ser of datos.seres) {
        if (ser.nombre === "Cuélebre") {
            texto += ser.caracteristicas.join(", ") + "\n";
        }
    }

    texto += "\n========== EJERCICIO 8: SERES QUE HABITAN EN BOSQUES ==========\n";
    for (const ser of datos.seres) {
        if (ser.lugares.includes("Bosques")) {
            texto += ser.nombre + "\n";
        }
    }

    texto += "\n========== EJERCICIO 9: SERES QUE HABITAN EN CUEVAS Y ELEMENTOS DE SU LEYENDA ==========\n";
    for (const ser of datos.seres) {
        if (ser.lugares.includes("Cuevas")) {
            texto += "\nSer: " + ser.nombre + "\n";
            texto += "Elementos de la leyenda:\n";

            for (const dato of ser.leyenda.elementos) {
                texto += dato + "\n";
            }
        }
    }

    texto += "\n========== EJERCICIO 10: ¿Cuál es el ser con mayor nivel de peligrosidad? Muestra su nombre y nivel. ==========\n";

    let nivPeligrosidadMax = 0;
    for (const ser of datos.seres) {
        if (nivPeligrosidadMax < ser.peligrosidad) {
            nivPeligrosidadMax = ser.peligrosidad;
        }
    }

    texto += "El nivel de peligrosidad máximo es de: " + nivPeligrosidadMax + ". Los seres mitológicos con esta peligrosidad son los siguientes:\n";

    for (const ser of datos.seres) {
        if (ser.peligrosidad == nivPeligrosidadMax) {
            texto += ser.nombre + "\n";
        }
    }

    texto += "\n========== EJERCICIO 11: ¿Cuál es el ser con menor nivel de peligrosidad? Muestra su nombre y nivel. ==========\n";

    let nivPeligrosidadMin = 10;
    for (const ser of datos.seres) {
        if (nivPeligrosidadMin > ser.peligrosidad) {
            nivPeligrosidadMin = ser.peligrosidad;
        }
    }

    texto += "El nivel de peligrosidad minimo es de: " + nivPeligrosidadMin + ". Los seres mitológicos con esta peligrosidad son los siguientes:\n";

    for (const ser of datos.seres) {
        if (ser.peligrosidad == nivPeligrosidadMin) {
            texto += ser.nombre + "\n";
        }
    }

    texto += "\n========== EJERCICIO 12: Peligrosidad media de todos los seres. ==========\n";

    let peligrosidadMedia = 0;
    let cantidadSeres = 0;
    for (const ser of datos.seres) {
        peligrosidadMedia += ser.peligrosidad;
        cantidadSeres += 1;
    }

    texto += peligrosidadMedia / cantidadSeres + "\n";

    texto += "\n========== EJERCICIO 13: SERES CON PELIGROSIDAD >= 4 ==========\n";

    let cantidadMostruosPeligrosos = 0;
    for (const ser of datos.seres) {
        if (ser.peligrosidad >= 4) {
            cantidadMostruosPeligrosos++;
        }
    }

    texto += "Cantidad: " + cantidadMostruosPeligrosos + "\n";

    texto += "\n========== EJERCICIO 14: Comprueba si existe algún ser que tenga 'Tesoro' entre sus características. ==========\n";

    for (const ser of datos.seres) {
        if (ser.caracteristicas.includes("Tesoro")) {
            texto += "Tiene tesoro este ser: " + ser.nombre + "\n";
        }
    }

    texto += "\n========== EJERCICIO 15: Comprueba si existe algún ser cuya leyenda tenga como elemento 'Rayos' ==========\n";

    for (const ser of datos.seres) {
        if (ser.leyenda.elementos.includes("Rayos")) {
            texto += "Tiene Rayos este ser: " + ser.nombre + "\n";
        }
    }

    texto += "\n========== EJERCICIO 16: Mostrar cada ser con un formato especifico ==========\n";

    for (const ser of datos.seres) {
        texto += "\nNombre: " + ser.nombre;
        texto += "\nLeyenda: " + ser.leyenda.titulo;
        texto += "\nÉpoca: " + ser.leyenda.epoca;
        texto += "\n";
    }

    texto += "\n========== EJERCICIO 17: Indica qué seres tienen una leyenda relacionada con la Noche de San Xuan ==========\n";

    texto += "\nEn la epoca Noche de San Xuan estos eres son los que estan:\n";

    for (const ser of datos.seres) {
        if (ser.leyenda.epoca.includes("Noche de San Xuan")) {
            texto += ser.nombre + "\n";
        }
    }

    texto += "\n========== EJERCICIO 18: Muestra todos los elementos de las leyendas que aparecen en el JSON, evitando repetir un elemento si aparece varias veces. ==========\n";

    let elemento = "";
    texto += "Todos los elementos de leyendas sin repetir son:\n";

    for (const ser of datos.seres) {
        for (const ele of ser.leyenda.elementos) {
            if (!elemento.includes(ele)) {
                texto += ele + "\n";
                elemento += ele;
            }
        }
    }

    texto += "\n========== FIN DE LOS EJERCICIOS ==========\n";

    fs.writeFile("informe_mitologia.txt", texto, "utf8", (err) => {
        if (err) {
            console.error("Error al escribir el informe:", err);
            return;
        }

        console.log("Informe generado correctamente.");
    });
});