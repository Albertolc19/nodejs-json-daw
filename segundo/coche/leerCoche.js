const fs = require('fs');
fs.readFile('coche.json', 'utf8', (err, data) => {
    if(err) {
        console.error('Error al leer el archivo', err);
        return;
    }
    const coche = JSON.parse(data);
    console.log("Vehículo:",coche.marca,coche.modelo,"("+coche.anio+")");
    console.log("Kilometraje:", coche.kilometraje,"km");
    const electrico= coche.electrico ? "Eléctrico: Sí.":"Eléctrico: No.";
    console.log(electrico);
    console.log("Mantenimiento:","\n- Ultima revisión:",coche.mantenimiento.ultimaRevision,"\n- Próxima revisión:",coche.mantenimiento.proximaRevision, "\n- Taller:", coche.mantenimiento.taller);
    console.log("Resumen:", coche.marca, coche.modelo,"("+coche.anio+")","-", coche.kilometraje,"km -", electrico, "Próxima revisión en",coche.mantenimiento.taller,"el", coche.mantenimiento.proximaRevision,".");
});