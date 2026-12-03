// Importar las librerías
const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config()

// Crear la aplicación
const app = express()

// Permitir recibir datos JSON
app.use(express.json())

// Obtener el puerto
const PORT = process.env.PORT || 3000

// Rutas de la API
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

// Conectar con MongoDB e iniciar el servidor
const iniciarServidor = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)

        console.log('Conectado correctamente a MongoDB')

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error('Error al conectar con MongoDB:', error.message)
    }
}

// Ejecutar el servidor
iniciarServidor()