// Importar Express, Mongoose y dotenv
const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config()

// Importar el modelo Producto
const Producto = require('./models/Producto')

// Crear la aplicación
const app = express()

// Permitir recibir datos JSON
app.use(express.json())

// Obtener el puerto desde .env
const PORT = process.env.PORT || 3000

// Conectar con MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado correctamente a MongoDB')

        // Iniciar el servidor
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        console.error('Error al conectar con MongoDB:', error.message)
    })


// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()

        res.status(200).json(productos)

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los productos'
        })
    }
})


// GET - Obtener un producto por ID
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json(producto)

    } catch (error) {
        res.status(400).json({
            mensaje: 'Id no valido'
        })
    }
})


// POST - Crear un nuevo producto
app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Validar los campos obligatorios
        if (
            !nombre ||
            !descripcion ||
            precio === undefined ||
            precio === null ||
            precio === ''
        ) {
            return res.status(400).json({
                mensaje: 'El nombre, la descripcion y el precio son obligatorios'
            })
        }

        // Crear el producto en MongoDB
        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio
        })

        res.status(201).json(nuevoProducto)

    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al crear el producto',
            error: error.message
        })
    }
})


// PUT - Actualizar un producto
app.put('/productos/:id', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Validar los campos obligatorios
        if (
            !nombre ||
            !descripcion ||
            precio === undefined ||
            precio === null ||
            precio === ''
        ) {
            return res.status(400).json({
                mensaje: 'El nombre, la descripcion y el precio son obligatorios'
            })
        }

        // Actualizar el producto en MongoDB
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            {
                nombre,
                descripcion,
                precio
            },
            {
                new: true,
                runValidators: true
            }
        )

        if (!productoActualizado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json(productoActualizado)

    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar el producto',
            error: error.message
        })
    }
})


// DELETE - Eliminar un producto
app.delete('/productos/:id', async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(
            req.params.id
        )

        if (!productoEliminado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })

    } catch (error) {
        res.status(400).json({
            mensaje: 'Id no valido'
        })
    }
})

