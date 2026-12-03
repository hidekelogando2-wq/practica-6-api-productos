const jwt = require('jsonwebtoken')

// Verificar el token de autenticación
const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    // Comprobar que exista el encabezado Bearer
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Token no proporcionado'
        })
    }

    // Extraer el token
    const token = encabezado.split(' ')[1]

    try {
        // Verificar el token
        const datosUsuario = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        // Guardar los datos del usuario
        req.usuario = datosUsuario

        // Continuar con la petición
        next()
    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token invalido o expirado'
        })
    }
}

module.exports = verificarToken


