// colecciones vacias para mongo db
use("Colecciones_proyecto");

db.createCollection("usuarios");

db.escuelas.insertMany([{
    codigo: "002",
    nombre: "escuela de prueba",
    director: "Juan perez"
},
{
    codigo: "003",
    nombre: "Escuela de fundamentos",
    director: "Maria lopez"
}

]);

db.cursos.insertOne({
    codigo: "001",
    nombre: "Proyecto Integrador 1",
    escuela: "escuela de fundamentos",
    tematica: "Programación",
    Modalidad: "virtual",
    nivel_complejidad: "intermedio",
    horas: 9,
    creditos: 15

});

db.carreras.insertMany([
    {
        codigo: "IIN",
        nombre: "Ingeniería Industrial",
        escuela: "IND"
    },
    {
        codigo: "CIB",
        nombre: "Ciberseguridad",
        escuela: "TEC"
    },
    {
        codigo: "DSW",
        nombre: "Desarrollo de Software",
        escuela: "SOF"
    }
]);

db.escuelas.findOne({
    codigo: "002"
});


db.createCollection("areas_sfia");
db.createCollection("tematicas");
db.createCollection("metodologias");
db.createCollection("certificaciones");
db.createCollection("niveles_complejidad");
db.createCollection("estados_curso");
db.createCollection("modalidades");
db.createCollection("monedas");
db.createCollection("cursos");
db.createCollection("Notificaciones");