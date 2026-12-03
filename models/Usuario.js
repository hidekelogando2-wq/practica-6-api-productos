const mongoose = require('mongoose')

// Definir el esquema del usuario
const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        select: false
    }
})

// Crear y exportar el modelo
module.exports = mongoose.model('Usuario', usuarioSchema)