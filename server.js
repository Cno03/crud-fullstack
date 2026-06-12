const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const path = require("path");

app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// CONEXIÓN A MONGODB ATLAS
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB conectado"))
.catch(err => console.log(err));

// MODELO
const datoSchema = new mongoose.Schema({
nombre: String
});

const Dato = mongoose.model("Dato", datoSchema);

// CREATE
app.post("/agregar", async (req, res) => {


const nuevoDato = new Dato({
    nombre: req.body.nombre
});

await nuevoDato.save();

res.send("Dato agregado");


});

// READ
app.get("/datos", async (req, res) => {


const datos = await Dato.find();

res.json(datos);


});

// UPDATE
app.put("/actualizar/:id", async (req, res) => {


await Dato.findByIdAndUpdate(req.params.id, {
    nombre: req.body.nombre
});

res.send("Dato actualizado");


});

// DELETE
app.delete("/eliminar/:id", async (req, res) => {


await Dato.findByIdAndDelete(req.params.id);

res.send("Dato eliminado");


});

// PUERTO
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
console.log("Servidor corriendo en puerto " + PORT);
});
