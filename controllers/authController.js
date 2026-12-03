const Usuario = require('../models/Usuario')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Registrar un usuario
const registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Comprobar que todos los campos estén completos
        if (!nombre || !email || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        // Comprobar si el correo ya está registrado
        const usuarioExistente = await Usuario.findOne({
            email: email.toLowerCase().trim()
        })

        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'El correo ya está registrado'
            })
        }

        // Encriptar la contraseña
        const passwordEncriptada = await bcrypt.hash(password, 10)

        // Crear el usuario
        const nuevoUsuario = await Usuario.create({
            nombre,
            email,
            password: passwordEncriptada
        })

        // Responder sin incluir la contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email
            }
        })
    } catch (error) {
        // Manejar también duplicados detectados por MongoDB
        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'El correo ya está registrado'
            })
        }

        res.status(400).json({
            mensaje: 'Error al registrar el usuario'
        })
    }
}

// Iniciar sesión
const iniciarSesion = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                mensaje: 'El email y la contraseña son obligatorios'
            })
        }

        // Buscar el usuario incluyendo su contraseña
        const usuario = await Usuario.findOne({
            email: email.toLowerCase().trim()
        }).select('+password')

        // Comprobar si el usuario existe
        if (!usuario) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        // Comparar la contraseña recibida con la encriptada
        const passwordCorrecta = await bcrypt.compare(
            password,
            usuario.password
        )

        if (!passwordCorrecta) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        // Crear el token JWT
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        // Responder sin incluir la contraseña
        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al iniciar sesión'
        })
    }
}

// Exportar las funciones
module.exports = {
    registrarUsuario,
    iniciarSesion
}

