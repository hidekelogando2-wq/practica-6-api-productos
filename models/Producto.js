const mongoose = require('mongoose')

// Crear el esquema del producto
const productoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },

    descripcion: {
        type: String,
        required: true
    },

    precio: {
        type: Number,
        required: true,
        min: 0
    }
})

// Crear y exportar el modelo
module.exports = mongoose.model('Producto', productoSchema)

