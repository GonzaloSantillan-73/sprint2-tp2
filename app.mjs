import mongoose from "mongoose"

mongoose.connect("mongodb+srv://Grupo-09:grupo09@cursadanodejs.ls9ii.mongodb.net/Node-js")
.then(()=>{ console.log("Conexion exitosa a MongoDB!!!")})
.catch(error=>{ console.error(error)})

const superheroeSchema = new mongoose.Schema({
  nombreSuperHeroe: {type: String, required: true},
  nombreReal: {type: String, required: true},
  edad: {type: Number, min: 0},
  planetaOrigen: {type: String, default: "Desconocido"},
  debilidad: {type: String},
  poderes: {type: [String]},
  aliados: {type: [String]},
  enemigos: {type: [String]},
  createAt: {type: Date, default: Date.now},
  creador: {type: String}
}, {collection: "Grupo-09"});

const superheroe = mongoose.model("SuperHero",superheroeSchema)

async function insertarSuperheroe(){
  const heroe = new superheroe({
    nombreSuperHeroe: "Spiderman",
    nombreReal: "Peter Parker",
    edad: 22,
    planetaOrigen: "Tierra",
    debilidad: "Radioactiva",
    poderes: ["Trepar paredes", "Sentido aracnido", "Super fuerza", "Agilidad"],
    aliados: ["Ironman"],
    enemigos: ["Duende Verde"],
    creador: "Gonzalo"
  })
  await heroe.save()
  console.log("Superheroe insertado!",heroe)
}

async function actualizarSuperheroe(nombreSuperHeroe){
  const resultado = await superheroe.updateOne(
    {nombreSuperHeroe: nombreSuperHeroe},
    {$set: {edad: 26}}
  )
  console.log("Resultado de la actualizacion: ",resultado)
}

async function eliminarSuperheroe(nombreSuperHeroe){
  const resultado = await superheroe.deleteOne({nombreSuperHeroe:nombreSuperHeroe})
  console.log("El superheroe "+nombreSuperHeroe+" fue eliminado: ",resultado)
}

async function buscarSuperHeroes(planetaOrigen){
  const heroes = await superheroe.find({planetaOrigen:planetaOrigen})
  console.log("Superheroes encontrados: ",heroes)
}

async function main() {
  await insertarSuperheroe()
  await actualizarSuperheroe("Spiderman")
  await eliminarSuperheroe("Spiderman")
  await buscarSuperHeroes("Tierra")

}

main()