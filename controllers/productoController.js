const Producto = require('../models/Producto')

// Obtener todos los productos
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find()

        res.status(200).json(productos)
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los productos'
        })
    }
}

// Obtener un producto por su ID
const obtenerProducto = async (req, res) => {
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
}

// Crear un producto
const crearProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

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
}

// Actualizar un producto
const actualizarProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        const productoExistente = await Producto.findById(req.params.id)

        if (!productoExistente) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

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

        res.status(200).json(productoActualizado)
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar el producto',
            error: error.message
        })
    }
}

// Eliminar un producto
const eliminarProducto = async (req, res) => {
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
}

// Exportar las funciones
module.exports = {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}